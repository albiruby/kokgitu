// Mesin bersama untuk episode dua babak (tempat kejadian -> studio penjelasan -> kembali). Dipakai mulai episode Ukuran.
import * as THREE from 'three';
import { buildGitu, CAST, toon, mesh, ellipsoid, tube } from './gitu.js';
import { box, board, text } from './toko.js';
import { pegangProp, touch } from './pegang.js';
import { Actor, clamp, mix, pop, smooth } from './gerak.js';
import { W, H, FPS, RATE, buildStage, shadowed, timeline, mixVoice, mouths, frameCamera, buildCap, capLines, CAP, canvas, g, card, stamp, wipe, ORANGE } from './alat.js';

export const V = (x, y, z = 0) => new THREE.Vector3(x, y, z), LINE = 0.0045;
export const ball = (parent, color, x, y, z, rx, ry = rx, rz = rx, line = LINE) => ellipsoid(parent, toon(color, line), V(x, y, z), rx, ry, rz);
export const rod = (parent, color, a, b, r, r2 = r, line = LINE) => tube(parent, toon(color, line), V(...a), V(...b), r, r2);
export const lathe = (parent, color, pts, line = LINE, seg = 48) => mesh(new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg), toon(color, line), parent);
export const glow = (color, k = 2) => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k) });
export const place = (o, k) => { o.visible = k > 0.01; o.scale.setScalar(Math.max(0.01, k)); };
export const every = (from, gap, n) => Array.from({ length: n }, (_, i) => from + i * gap);
export const rand = (i, k = 1) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
/** Tinggi benda di atas lantai, u detik setelah dilepas dari tinggi h: jatuh bebas, memantul mengecil, lalu diam. */
export function jatuh(h, u, bounce = 0.28, G = 42) {
  if (u <= 0) return h;
  let t = Math.sqrt(2 * h / G), v = G * t; if (u < t) return h - G * u * u / 2;
  for (let i = 0; i < 3; i++) { u -= t; v *= bounce; t = 2 * v / G; if (u < t) return v * u - G * u * u / 2; }
  return 0;
}
/** Benda melayang: tidak menggelapkan lantai atau latar. */
export const floating = (o) => { o.userData.floating = true; o.traverse((m) => { m.castShadow = m.receiveShadow = false; }); return o; };
export function buildPanggung(floor = '#EDC48F') { const s = new THREE.Group(); box(s, floor, 0, -0.4, 0, 60, 0.8, 16, 0.01, 0); return s; }

const OUT = { left: [1, 0, -0.6], right: [-1, 0, -0.6] }, DOWN = { left: [0.6, -1, -0.3], right: [-0.6, -1, -0.3] };
const L0 = [1.05, 2.45, 0.1], R0 = [-1.05, 2.45, 0.1];
export const P = {
  angkat: { hands: { left: [1.6, 3.15, 0.85], right: [-1.6, 3.15, 0.85] }, poles: DOWN, head: [0, 0, 0.1] },
  atas: { hands: { left: [1.55, 4.75, 0.75], right: R0 }, poles: { left: [0.7, -1, 0], right: OUT.right }, head: [-0.12, 0.12, 0], point: 'left' },
  kiri: { hands: { left: L0, right: [-1.6, 4.55, 0.8] }, poles: { left: OUT.left, right: [-0.7, -1, 0] }, head: [-0.1, -0.15, 0], point: 'right' },
  sorak: { hands: { left: [1.5, 4.95, 0.55], right: [-1.5, 4.95, 0.55] }, poles: { left: [0.8, -1, 0], right: [-0.8, -1, 0] }, head: [-0.16, 0, 0] },
  bisik: { hands: { left: L0, right: [-1.05, 4.45, 1.05] }, poles: { left: OUT.left, right: [-1, -0.6, 0] }, head: [0.03, 0.12, -0.12], lean: 0.12 },
  tunjukL: { hands: { left: [1.9, 3.7, 0.9], right: R0 }, poles: { left: [0.7, -1, 0], right: OUT.right }, head: [0, 0.2, 0], point: 'left' },
  tunjukR: { hands: { left: L0, right: [-1.9, 3.7, 0.9] }, poles: { left: OUT.left, right: [-0.7, -1, 0] }, head: [0, -0.2, 0], point: 'right' },
  perut: { hands: { left: [0.35, 3.05, 1.0], right: [-0.35, 3.15, 1.0] }, poles: { left: [1, -0.2, 0], right: [-1, -0.2, 0] }, head: [0.05, 0, 0.08] },
  lihat: { hands: { left: [0.95, 2.6, 0.35], right: [-0.4, 3.5, 1.3] }, poles: { left: OUT.left, right: [-1, -0.6, 0] }, head: [0.12, -0.1, 0.05] },
  pegang: { hands: { left: [0.55, 3.2, 1.25], right: [-0.55, 3.2, 1.25] }, poles: { left: [1, -0.3, 0], right: [-1, -0.3, 0] }, head: [0.06, 0, 0] },
};

/** Menguap di detik `at`: mulut membuka pelan, bertahan, menutup. Untuk `mulut` pada adegan. */
export const nguap = (at, t, d = 1.7) => { const u = (t - at) / d; return u < 0 || u > 1 ? undefined : u < 0.1 || u > 0.93 ? 'small' : u < 0.24 || u > 0.82 ? 'uap' : 'nguap'; };
/** Label kecil di papan 3D; huruf mengecil sendiri supaya muat. */
export const label = (parent, str, w = 2.5, color = '#FFE27A', ink = '#1A1519', h = 0.95) => board(parent, w, h, 300 * w, (c, cw, ch) => {
  c.fillStyle = color; c.fillRect(0, 0, cw, ch); let size = ch * 0.58; text(c, str, -9999, 0, size);
  const wide = c.measureText(str).width; if (wide > cw * 0.88) size *= cw * 0.88 / wide; text(c, str, cw / 2, ch * 0.54, size, ink);
});
/** Baris: [kunci, siapa, jeda sebelum, subtitle, { say, tag }]. Subtitle: | = ganti baris, *...* = oranye.
 *  say = yang diucapkan kalau beda dari subtitle; tag = gaya bicara. Subtitle kosong = napas atau tawa. */
const spoken = ([, , , sub, o = {}]) => o.say || sub.replaceAll('*', '').replaceAll('|', ' ');
const guess = (line) => line[4]?.lama ?? (line[3] ? Math.max(0.35, 0.25 + (spoken(line).match(/[aiueo]/gi) || []).length / 5.7) : 0.45);

/** cut: { kunci: [dari, sampai] } dalam rekaman vo. Tanpa vo, lama bicara diperkirakan dari jumlah suku kata. */
export async function direct({ lines, vo = null, cut = {}, beeps = () => [], build }) {
  const PHRASES = lines.map((l) => [l[0], l[1], ...(vo ? cut[l[0]] : [0, guess(l)]), l[2]]);
  const time = timeline(PHRASES), { S, E, DURATION } = time, SILENT = new Set(lines.filter((l) => !l[3]).map((l) => l[0]));
  const voice = await mixVoice(vo, PHRASES, time, SILENT, [...beeps(S, E), [S.hal + CAP, 150, 0.16]]);
  const mouthAt = vo ? mouths(voice, PHRASES, time, SILENT) : (t, who, rest) => {
    if (!PHRASES.some(([key, name]) => name === who && !SILENT.has(key) && t >= S[key] && t < E[key])) return undefined;
    return ['open', 'half', 'open', rest, 'half', 'open', 'half'][Math.floor(t * 8) % 7];
  };
  const { scene, camera, renderer, draw } = buildStage(), models = {}; let jam = 0;
  const actor = (name, options) => { // satu model per nama, dipakai bersama semua babak
    if (!models[name]) { models[name] = shadowed(buildGitu(name === 'gitu' ? {} : { look: CAST[name] }), false); scene.add(models[name]); }
    return new Actor(models[name], options);
  };
  const palm = (name, side, z = 0.05) => models[name].userData.bones[`elbow${side}`].children[0].localToWorld(V(side === 'L' ? 1.05 : -1.05, 2.3, z));
  const muka = (name, x = 0, y = -0.86, z = 0.8) => models[name].userData.bones.neck.children[0].localToWorld(V(x, 5.75 + y, z)); // titik di wajah; bawaannya mulut
  const grab = (name, side, obj, propId, grip, o) => pegangProp(models[name], side, obj, propId, grip, jam, o), press = (name, side, at, o) => touch(models[name], side, at, o);
  const { scenes, shots, overlay = () => {}, cues = {} } = await build({ S, E, DURATION, renderer, scene, camera, models, actor, palm, muka, grab, press, add: (o, receive) => { shadowed(o, receive); o.traverse((m) => { if (m.userData.floating) floating(m); }); scene.add(o); return o; } });
  const cap = await buildCap(scene, camera);
  const SUBS = lines.filter((l) => l[3]).map((l) => [l[0], l[3].split('|')]);

  function renderAt(t) {
    jam = t;
    let i = 0;
    while (scenes[i + 1] && t >= scenes[i + 1].from) i++;
    const now = scenes[i];
    if (now.film) { now.film(t); return tulis(t); } // adegan dari episode lain, sudah tergambar di kanvas yang sama
    scenes.forEach((s) => { if (s.set) s.set.visible = false; });
    if (now.set) now.set.visible = true;
    scene.background = typeof now.bg === 'function' ? now.bg(t) : now.bg;
    now.update?.(t);
    for (const name of Object.keys(models)) {
      const a = now.cast[name], on = !!a && (!now.hidden || !now.hidden(name, t));
      models[name].visible = on;
      if (!on) continue;
      models[name].rotation.x = models[name].rotation.z = 0; // `after` boleh memiringkan badan; mulai dari tegak tiap frame
      const rest = name === 'tara' ? 'flat' : 'smile', mouth = now.mulut?.(name, t) || mouthAt(t, name, rest) || (name === 'tara' ? 'flat' : undefined);
      const laugh = name === 'gitu' && ((t > S.tawa && t < E.tawa) || t > E.hal + 0.15) ? Math.sin(t * 25) : 0;
      a.update(t, { mouth, shake: laugh });
    }
    frameCamera(camera, shots, t);
    const hit = t - S.hal - CAP; // layar ikut bergetar saat dicap
    if (hit > 0) camera.position.y += 0.22 * Math.exp(-10 * hit) * Math.sin(42 * hit);
    cap(t, S.hal);
    scene.updateMatrixWorld();
    if (now.after) { now.after(t); scene.updateMatrixWorld(); }
    draw();
    g.drawImage(renderer.domElement, 0, 0);
    tulis(t);
  }
  function tulis(t) {
    overlay(t);
    SUBS.forEach(([key, rows], n) => {
      const next = SUBS[n + 1], end = Math.min(E[key] + 0.3, next ? S[next[0]] : Infinity);
      if (t >= S[key] && t < end && key !== 'hal' && key !== 'kokgitu') card(rows, 330, 0.85 + 0.15 * pop(S[key], t, 0.2), 50);
    });
    const studio = scenes[1].from;
    if (t >= S.kokgitu - 0.03 && t < studio + 0.02) stamp('BONGKAR DULU!', W / 2, 1400, 170, pop(S.kokgitu - 0.03, t, 0.32), ORANGE);
    capLines(t, S.hal, W / 2, 440, 345);
    for (const s of scenes.slice(1)) if (s.wipe !== false) wipe(s.from, t);
  }
  return { voice, renderAt, DURATION, CUES: { S, E, PHRASES, ...cues }, LINES: lines.map((l) => ({ key: l[0], who: l[1], say: spoken(l), tag: l[4]?.tag, baca: l[4]?.baca, blok: l[4]?.blok })) };
}
export const sampleRate = RATE;
export { canvas, W, H, FPS, clamp, mix, pop, smooth };
