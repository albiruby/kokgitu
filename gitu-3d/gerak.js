// Mesin gerak untuk semua pemeran. Semua dihitung dari waktu, jadi hasil render selalu sama.
import { POSES } from './gitu.js';

export const clamp = (x) => Math.min(1, Math.max(0, x));
export const smooth = (a, b, t) => { const k = clamp((t - a) / (b - a)); return k * k * (3 - 2 * k); };
export const mix = (a, b, k) => a + (b - a) * k;
export const pop = (a, t, d = 0.28) => { // muncul dengan sedikit pantulan
  const k = clamp((t - a) / d) - 1;
  return 1 + 2.7 * k * k * k + 1.7 * k * k;
};
export const dip = (a, b, t) => Math.sin(Math.PI * clamp((t - a) / (b - a))) ** 2;
const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k / 4; };

// Jawaban pegas terhadap target yang berubah di t=0: mulai pelan, sedikit lewat, lalu tenang.
function spring(t, w, z) {
  if (t <= 0) return 0;
  const wd = w * Math.sqrt(1 - z * z);
  return 1 - Math.exp(-z * w * t) * (Math.cos(wd * t) + (z * w / wd) * Math.sin(wd * t));
}
// nilai awal + tiap [detik, target, kecepatan, redaman]; perpindahan yang bertumpuk tetap mulus
export function track(first, keys, t, delay = 0) {
  return first.map((v0, i) => {
    let v = v0, last = v0;
    for (const [at, to, w = 11, z = 0.8] of keys) { v += (to[i] - last) * spring(t - at - delay, w, z); last = to[i]; }
    return v;
  });
}

const REST = {
  hands: { left: [1.05, 2.38, 0.02], right: [-1.05, 2.38, 0.02] },
  poles: { left: [1, 0, -0.6], right: [-1, 0, -0.6] },
};
const SHOULDERS = { left: [0.62, 4.12, 0], right: [-0.62, 4.12, 0] };
const SIDES = [['left', 1], ['right', -1]];
const fill = (p) => ({
  hands: { ...REST.hands, ...p.hands }, poles: { ...REST.poles, ...p.poles }, head: p.head || [0, 0, 0], lean: p.lean || 0, point: p.point,
});

const STEP = 0.34, STANCE = 0.44, ANKLE = 0.38, LEG = 2.128, SPLAY = 0.55;

export class Actor {
  /**
   * at: [x, z, arah] posisi awal di dunia. scale: ukuran.
   * moves: [[detik, nama pose atau objek pose, kecepatan, redaman, ancang-ancang]]
   * turns: [[detik, arah]] putaran badan; putaran besar ikut melangkah di tempat.
   * walks: [[mulai, selesai, x, z, arah akhir]]
   * looks: [[detik, [angguk, toleh, miring]]] tambahan gerak kepala.
   * exprs: [[detik, ekspresi]], blinks: [detik], hops: [detik], sinks: [[detik, turun]] jongkok.
   */
  constructor(model, { at, scale = 1, start = 'diam', moves = [], turns = [], walks = [], looks = [], exprs = [[0, 'happy']], blinks = [], hops = [], sinks = [], phase = 0 }) {
    Object.assign(this, { model, scale, looks: looks.map(([t, v, w = 10, z = 0.75]) => [t, v, w, z]), exprs, blinks, hops, phase });
    this.sinks = sinks.map(([t, v, w = 9, z = 0.8]) => [t, [v], w, z]);
    this.home = [at[0] / scale, at[1] / scale];
    this.turn0 = at[2];
    this.falls = { left: [], right: [] };
    this.walks = [];
    this.stand(-99, ...this.home, at[2]);
    const turnKeys = [];
    const events = [...walks.map((w) => ({ t: w[0], walk: w })), ...turns.map((u) => ({ t: u[0], turn: u }))].sort((a, b) => a.t - b.t);
    let [x, z] = this.home, face = at[2];
    for (const { walk, turn } of events) {
      if (walk) {
        const [t0, t1, wx, wz, end] = walk, to = [wx / scale, wz / scale];
        const w = { t0, t1, from: [x, z], to, heading: Math.atan2(to[0] - x, to[1] - z) };
        this.walks.push(w);
        // tidak menghadap penuh ke samping supaya wajah tetap terlihat kamera
        const shown = Math.sign(w.heading) * Math.min(Math.abs(w.heading), 1.2);
        turnKeys.push([t0 - 0.15, [shown], 9, 0.9], [t1 - 0.4, [end], 8, 0.9]);
        this.steps(w, shown, end);
        [x, z] = to; face = end;
      } else {
        turnKeys.push([turn[0], [turn[1]], turn[2] || 9, 0.88]);
        if (Math.abs(turn[1] - face) > 0.35) { this.stand(turn[0] + 0.12, x, z, turn[1], 0.2); face = turn[1]; }
      }
    }
    this.turnKeys = turnKeys;

    // saluran pose: kepala, badan, tangan masing-masing dengan jeda sendiri
    const get = (p) => fill(typeof p === 'string' ? POSES[p] : p);
    const channel = (pick) => {
      const first = pick(get(start)), keys = [];
      let last = first;
      for (const [t, pose, w = 12, d = 0.68, wind = 0.08] of moves) {
        const to = pick(get(pose));
        if (wind) keys.push([t - 0.15, last.map((v, i) => v - (to[i] - v) * wind), 16, 0.95]);
        keys.push([t, to, w, d]);
        last = to;
      }
      return [first, keys];
    };
    this.ch = { head: channel((p) => p.head), lean: channel((p) => [p.lean]) };
    for (const [side] of SIDES) {
      const from = SHOULDERS[side], arm = (p) => p.hands[side].map((v, i) => v - from[i]);
      this.ch[side] = channel(arm);
      this.ch[side + 'Reach'] = channel((p) => [Math.hypot(...arm(p))]);
      this.ch[side + 'Pole'] = channel((p) => p.poles[side]);
    }
    this.points = [[-99, get(start).point], ...moves.map(([t, pose]) => [t + 0.13, get(pose).point])];
  }

  stand(t, x, z, dir, gap = 0) { // kedua kaki berdiri; dipakai di awal dan saat memutar badan
    for (const [side, s] of SIDES) {
      this.falls[side].push([t + (s < 0 ? gap : 0) + (gap ? 0.2 : 0), x + s * 0.585 * Math.cos(dir), z - s * 0.585 * Math.sin(dir), dir]);
    }
  }

  path(w, t) { // percepatan singkat, laju tetap, lalu melambat
    const T = w.t1 - w.t0, a = Math.min(0.35, T / 3), b = Math.min(0.6, T / 3), u = Math.min(T, Math.max(0, t - w.t0));
    const area = (q) => (q < a ? q * q / (2 * a) : q < T - b ? q - a / 2 : T - a / 2 - b / 2 - (T - q) ** 2 / (2 * b));
    const k = area(u) / area(T);
    return [mix(w.from[0], w.to[0], k), mix(w.from[1], w.to[1], k)];
  }

  steps(w, shown, end) {
    const n = Math.max(1, Math.round((w.t1 - w.t0 - 0.3) / STEP)), gap = (w.t1 - w.t0 - 0.3) / n;
    const nx = Math.cos(w.heading), nz = -Math.sin(w.heading);
    for (let i = 1; i <= n; i++) {
      const at = w.t0 + 0.3 + (i - 1) * gap, s = i % 2 ? 1 : -1, [x, z] = this.path(w, at + 0.22);
      this.falls[s > 0 ? 'left' : 'right'].push([at, x + s * 0.3 * nx, z + s * 0.3 * nz, w.heading * 0.8 + shown * 0.2 - s * 0.15]);
    }
    w.cadence = gap;
    const s = n % 2 ? -1 : 1, last = w.t0 + 0.3 + n * gap; // dua langkah penutup ke posisi berdiri
    for (const [at, k] of [[last, s], [last + 0.3, -s]]) {
      this.falls[k > 0 ? 'left' : 'right'].push([at, w.to[0] + k * 0.585 * Math.cos(end), w.to[1] - k * 0.585 * Math.sin(end), end]);
    }
  }

  body(t) {
    let p = this.home, walking = 0, stride = 0;
    for (const w of this.walks) {
      if (t < w.t0) break;
      p = this.path(w, t);
      walking = smooth(w.t0, w.t0 + 0.3, t) * (1 - smooth(w.t1 - 0.5, w.t1, t));
      stride = Math.PI * (t - w.t0 - 0.3) / w.cadence;
    }
    return { x: p[0], z: p[1], walking, stride };
  }

  hop(t) { return this.hops.reduce((v, at) => { const u = clamp((t - at) / 0.38); return v + 4 * u * (1 - u); }, 0); }

  foot(side, s, t) {
    const falls = this.falls[side];
    let i = 0;
    while (i < falls.length - 1 && t >= falls[i + 1][0]) i++;
    const [land, x0, z0, dir0] = falls[i], next = falls[i + 1];
    let x = x0, z = z0, dir = dir0, lift = 0, pitch = 0;
    const big = (a, b) => clamp(Math.hypot(b[1] - a[1], b[2] - a[2]) / 0.9);
    const strike = i ? -0.28 * big(falls[i - 1], falls[i]) : 0;
    pitch = strike * (1 - smooth(land, land + 0.08, t)); // tumit mendarat dulu
    if (next) {
      const size = big(falls[i], next), roll = 0.12 + 0.5 * size;
      const off = Math.max(land + 0.1, next[0] - (2 * STEP - STANCE));
      if (t < off) pitch += roll * smooth(off - 0.14, off, t);
      else {
        const u = clamp((t - off) / (next[0] - off)), k = smooth(0, 1, u);
        x = mix(x0, next[1], k); z = mix(z0, next[2], k); dir = mix(dir0, next[3], k);
        pitch = mix(roll, -0.28 * size, smooth(0, 0.9, u));
        lift = (0.07 + 0.1 * size) * Math.sin(Math.PI * u) ** 2;
      }
    }
    const hop = this.hop(t);
    lift += 0.3 * hop; pitch += 0.45 * hop;
    const pivot = pitch > 0 ? 0.64 : -0.3, yaw = dir + s * SPLAY; // berputar di ujung kaki atau di tumit
    const ahead = pivot - pivot * Math.cos(pitch) + ANKLE * Math.sin(pitch);
    return {
      at: [x + Math.sin(yaw) * ahead, ANKLE * Math.cos(pitch) + pivot * Math.sin(pitch) + lift, z + Math.cos(yaw) * ahead], yaw: dir, pitch,
    };
  }

  /** mouth: bentuk mulut saat bicara (atau undefined). extra: tambahan pose sesaat, misalnya tawa. */
  update(t, { mouth, shake = 0 } = {}) {
    const { x, z, walking, stride } = this.body(t), q = t + this.phase;
    const turnAt = (a) => track([this.turn0], this.turnKeys, a)[0], turn = turnAt(t);
    const step = Math.cos(stride), arms = Math.cos(stride - 0.45);
    const head = track(...this.ch.head, t, -0.05), look = track([0, 0, 0], this.looks, t), lean = track(...this.ch.lean, t, 0.02)[0];
    const pose = {
      hands: {}, poles: {}, feet: {},
      head: [
        head[0] + look[0] - 0.035 * walking + 0.015 * Math.sin(q * 1.9) + 0.03 * shake,
        head[1] + look[1] + 0.55 * (turnAt(t + 0.14) - turn) - 0.09 * step * walking + 0.02 * Math.sin(q * 1.1),
        head[2] + look[2] + 0.015 * Math.sin(q * 1.4),
      ],
      lean: lean + 0.06 * walking, twist: 0.13 * step * walking, bob: 0.015 * Math.sin(q * 3.4) + 0.02 * shake,
    };
    for (const [at, side] of this.points) if (t >= at) pose.point = side;
    for (const [side, s] of SIDES) {
      const delay = s > 0 ? 0.04 : 0.06, arm = track(...this.ch[side], t, delay), reach = track(...this.ch[side + 'Reach'], t, delay)[0];
      const swing = -s * arms * 0.5 * walking, bend = 1 - walking * (0.05 + 0.1 * Math.max(0, swing));
      const a = [arm[0], arm[1] * Math.cos(swing), arm[2] - arm[1] * Math.sin(swing)], k = reach * bend / Math.hypot(...a);
      pose.hands[side] = SHOULDERS[side].map((v, i) => v + a[i] * k + (i === 1 ? 0.012 * Math.sin(q * 3.4 - 0.5) : 0));
      pose.poles[side] = track(...this.ch[side + 'Pole'], t, delay);
    }

    let y = -0.012 - 0.05 * walking - track([0], this.sinks, t)[0];
    for (const at of this.hops) y += -0.15 * dip(at - 0.26, at + 0.03, t) - 0.13 * dip(at + 0.35, at + 0.68, t);
    y += 0.3 * this.hop(t);
    const c = Math.cos(turn), n = Math.sin(turn), feet = {};
    for (const [side, s] of SIDES) {
      const f = this.foot(side, s, t), dx = f.at[0] - x, dz = f.at[2] - z;
      const local = [dx * c - dz * n, f.at[1], dx * n + dz * c];
      feet[side] = { ...f, local };
      y = smin(y, local[1] + Math.sqrt(Math.max(0.5, LEG * LEG - (local[0] - s * 0.38) ** 2 - local[2] ** 2)) - 2.5, 0.03);
    }
    for (const [side] of SIDES) {
      const { local: [lx, ly, lz], yaw, pitch } = feet[side];
      pose.feet[side] = { at: [lx, ly - y, lz], yaw: yaw - turn, pitch };
    }

    const m = this.model;
    m.scale.setScalar(this.scale);
    m.position.set(x * this.scale, y * this.scale, z * this.scale);
    m.rotation.y = turn;
    m.userData.pose(pose);
    let expr = 'happy';
    for (const [at, name] of this.exprs) if (t >= at) expr = name;
    if (this.blinks.some((b) => t >= b && t < b + 0.13)) expr = 'blink';
    if (!mouth && expr === 'happy') mouth = 'smile'; // senyum tertutup saat tidak bicara
    m.userData.setExpression(expr, expr === 'blink' ? (mouth || 'smile') : mouth);
    return { x: x * this.scale, z: z * this.scale };
  }
}
