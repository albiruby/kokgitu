// Teaser channel: kenalan sama Gitu. Montasenya memutar adegan asli dari episode lain, langsung dari kodenya.
import * as THREE from 'three';
import { mesh, toon } from './gitu.js';
import { box, board, text } from './toko.js';
import { buildWarung } from './warung.js';
import { touch } from './pegang.js';
import { W, H, ORANGE, TEAL, RED, g, mode, stamp, show } from './alat.js';
import { direct, P, V, ball, rod, place, every, floating, jatuh, rand, buildPanggung, clamp, mix, pop, smooth } from './episode.js';
import * as keripik from './keripik.js';
import * as menguap from './menguap.js';
import * as gravitasi from './gravitasi.js';
import * as ketiak from './ketiak.js';
export { canvas, W, H, FPS, sampleRate } from './episode.js';

const LINES = [
  ['eh', 'gitu', 0.75, 'Eh? Kamu *berhenti scroll?*', { tag: 'surprised', baca: 'Ke penonton, curiga sambil ngintip', blok: 1 }],
  ['pencet', 'tara', 0.5, 'Kepencet, *kali.*', { baca: 'Datar' }],
  ['kaget', 'gitu', 0.4, '', { tag: 'gasp' }], ['kokgitu', 'gitu', 0.05, '*Bentar, bongkar dulu!*', { baca: 'Frasa khas, paling ekspresif' }],
  ['kenal', 'gitu', 0.9, 'Kenalin, *aku Max!*', { tag: 'excited', baca: 'Ceria, bangga', blok: 2 }],
  ['tanya', 'gitu', 0.95, 'Aku gampang *penasaran.*', { baca: 'Santai, ngaku' }],
  ['panik', 'gitu', 1.0, 'Gampang *panik* juga!', { baca: 'Panik beneran' }],
  ['biasa', 'gitu', 0.6, 'Soalnya, hal biasa itu *aneh!*', { baca: 'Semangat, kayak buka rahasia' }],
  ['angin', 'gitu', 0.45, 'Kok keripik *banyak anginnya?*', { baca: 'Heran, cepat', blok: 3 }],
  ['nular', 'gitu', 0.4, 'Kok nguap *bisa nular?*', { baca: 'Heran, cepat' }],
  ['terbang', 'gitu', 0.4, 'Andai *gravitasi hilang?*', { baca: 'Berkhayal' }],
  ['cium', 'gitu', 0.4, 'Ada yang kerjanya|*nyium ketiak?!*', { tag: 'surprised', baca: 'Nggak percaya' }],
  ['tara', 'gitu', 0.75, 'Ini *Nova,* temanku.', { baca: 'Bangga ngenalin', blok: 4 }],
  ['heran', 'gitu', 0.85, 'Dia *nggak pernah heran.*', { baca: 'Setengah berbisik' }],
  ['emang', 'tara', 0.5, '*Biasa aja.*', { baca: 'Frasa khas Tara, sangat datar' }],
  ['geng', 'gitu', 0.75, 'Suka pengen *bongkar hal sepele* juga?|Berarti kita *satu geng!*', { baca: 'Hangat, ngajak' }],
  ['ikut', 'gitu', 0.5, 'Ikutin, ya!|Kita *cari tahu bareng.*', { tag: 'excited', baca: 'Semangat' }],
  ['henti', 'tara', 0.5, 'Dia nggak bakal *berhenti nanya.*', { baca: 'Datar, pasrah' }],
  ['tawa', 'gitu', 0.6, '', { tag: 'laugh' }], ['hal', 'gitu', 0.15, 'Oke, *kebongkar!*', { baca: 'Hangat, penutup' }],
];
// potongan tiap kalimat dalam rekaman, [dari, sampai] detik
const CUT = {
  eh: [0.00, 1.54], pencet: [35.81, 36.93], kaget: [1.80, 2.06], kokgitu: [41.38, 42.74], kenal: [47.02, 48.62],
  tanya: [8.00, 9.20], panik: [9.62, 10.52], biasa: [11.04, 12.84], angin: [13.58, 14.99], nular: [15.62, 17.09],
  terbang: [17.50, 18.64], cium: [19.22, 21.11], tara: [49.02, 50.78], heran: [23.89, 25.01], emang: [43.14, 44.14],
  geng: [51.18, 54.45], ikut: [29.54, 31.26], henti: [39.85, 41.18], tawa: [31.58, 32.05], hal: [44.54, 46.1],
};

const R = 0.8; // jari-jari lensa
/** Kaca pembesar bergagang tegak; lensa berpusat di titik nol. Isi lensa dibesarkan di `lensa()`. */
function kacaTangan() {
  const o = new THREE.Group(); mesh(new THREE.TorusGeometry(R, 0.12, 20, 72), toon('#4A4750'), o);
  rod(o, '#C9D3D2', [0, -R - 0.05, 0], [0, -R - 0.24, 0], 0.1); rod(o, '#B9783F', [0, -R - 0.2, 0], [0, -R - 1.15, 0], 0.115, 0.135); ball(o, '#8F5A2E', 0, -R - 1.17, 0, 0.15, 0.1, 0.15);
  return o;
}
/** Tanda tanya tebal, titik nol di tengah, tinggi sekitar 2. */
function tandaTanya(color) {
  const o = new THREE.Group(), p = [[-0.5, 0.5], [-0.4, 0.86], [0, 1.03], [0.42, 0.84], [0.5, 0.45], [0.24, 0.12], [0.02, -0.1], [0, -0.36]].map(([x, y]) => V(x, y));
  mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p), 60, 0.17, 16), toon(color), o); for (const q of [p[0], p[p.length - 1]]) mesh(new THREE.SphereGeometry(0.17, 20, 14), toon(color), o, q); ball(o, color, 0, -0.82, 0, 0.21); return o;
}
/** Balok huruf: mainan kayu, muka berhuruf menghadap depan, titik nol di tengah kubus. */
function balok(huruf, color, s) {
  const o = new THREE.Group(), l = board(o, s * 0.84, s * 0.84, 380, (c, w, h) => { c.fillStyle = '#FFF6E8'; c.fillRect(0, 0, w, h); text(c, huruf, w / 2, h * 0.54, h * 0.86, color); }, { frame: color, depth: s * 0.94, edge: s * 0.13 }); l.position.z = s * 0.47; o.userData.s = s; return o;
}
/** Balok jatuh di detik `at` ke [x, z], memantul, lalu goyangnya reda. */
function jatuhkan(o, at, x, z, i, t) {
  const u = t - at, s = o.userData.s, kena = Math.sqrt(2 * 11 / 42), sisa = Math.max(0, kena - u), e = Math.exp(-5 * Math.max(0, u - kena));
  o.visible = u > 0; o.position.set(x, s / 2 + jatuh(11, u, 0.24), z); const g0 = (rand(i, 5) - 0.5) * 2;
  o.rotation.set(1.6 * sisa * g0, 0.12 * g0, sisa * 2.2 * (rand(i, 8) - 0.5) + 0.07 * e * Math.sin(20 * Math.max(0, u - kena)) * (i % 2 ? 1 : -1));
}
const KENA = Math.sqrt(2 * 11 / 42);

export const { voice, renderAt, DURATION, CUES, LINES: SCRIPT } = await direct({
  lines: LINES,
  vo: 'audio/teaser.wav', cut: CUT,
  beeps: (S, E) => [[0.12, 700, 0.12, 1100], [S.eh + 1.1, 1320, 0.07], ...[0, 1, 2, 3].flatMap((i) => [[S.kenal + 0.12 + i * 0.16 + KENA, 150 - i * 6, 0.1], [S.kenal + 0.12 + i * 0.16 + KENA, 420 + 90 * i, 0.07]]),
    ...[0, 1, 2, 3, 4].map((i) => [S.tanya + 0.15 + i * 0.2, 780 + 130 * i, 0.07]), [E.tanya + 0.62, 170, 0.12], [E.tanya + 0.63, 900, 0.12, 500], ...[0, 1, 2, 3].map((i) => [E.tanya + 0.95 + 0.06 * i, 220 - 12 * i, 0.06]),
    ...['angin', 'nular', 'terbang', 'cium'].map((k) => [S[k] - 0.16, 500, 0.13, 1500]), [S.terbang + 0.2, 300, 1.1, 900], [S.nular + 0.3, 500, 0.9, 900],
    ...[0, 1, 2, 3].map((i) => [S.tara + 0.35 + i * 0.13 + KENA, 160 - i * 6, 0.09]), ...every(S.geng + 0.4, 0.17, 12).map((t, i) => [t, i % 2 ? 190 : 160, 0.03]), [E.geng - 0.5, 880, 0.1], [E.geng - 0.38, 1175, 0.1], [E.geng - 0.26, 1568, 0.18]],
  build({ S, E, DURATION, models, actor, add, camera, grab }) {
    const TO_GITU = S.kenal - 0.4, POTONG = ['angin', 'nular', 'terbang', 'cium'].map((k) => S[k] - 0.1), TO_TARA = S.tara - 0.45, TO_GENG = S.geng - 0.3, BLOK = S.kenal + 0.12, LEPAS = E.tanya + 0.3, BONK = E.tanya + 0.62, TARA = S.tara + 0.35;
    const warung = add(buildWarung()), studio = add(buildPanggung('#F79A4B')), kaca = add(kacaTangan()), undak = new THREE.Group(), tanda = [ORANGE, TEAL, '#FFFFFF', '#F7C65B', '#FFFFFF'].map((c) => add(tandaTanya(c)));
    box(undak, '#FFF1DC', 0, 1.25, -3.6, 15, 2.5, 3.2, 0.12); box(undak, TEAL, 0, 2.58, -3.6, 15.2, 0.18, 3.4, 0.08); studio.add(undak); 
    const W4 = [ORANGE, TEAL, RED, '#F0A81E'], T4 = ['#C96FB5', '#4A6FA5', '#F0A81E', '#3E9B4F'], besar = [...'MAX'].map((h, i) => add(balok(h, W4[i], 1.72))), kecil = [...'MAX'].map((h, i) => add(balok(h, W4[i], 0.86))), nama = [...'NOVA'].map((h, i) => add(balok(h, T4[i], 0.86)));
    const benda = [kaca, ...tanda, ...besar, ...kecil, ...nama], hide = () => { benda.forEach((o) => { o.visible = false; }); undak.visible = false; };
    const TITIK = [[-2.9, 6.6, 0.3], [2.9, 7.0, 0.3], [-1.85, 8.9, 0], [0.05, 10.1, 0.4], [2.0, 9.2, 0]]; // tempat tanda tanya melayang; yang keempat tepat di atas kepala
    const S_KAGET = S.kaget, lensa = (jam) => { // isi lensa = gambar di belakangnya, diperbesar
      if (!kaca.visible || jam > S_KAGET + 0.02) return; const c = kaca.getWorldPosition(V(0, 0)), q = c.clone().add(V(R * 0.93, 0, 0).applyQuaternion(camera.quaternion)), px = (v) => { const p = v.project(camera); return [(p.x + 1) / 2 * W, (1 - p.y) / 2 * H]; }, [x, y] = px(c), r = Math.abs(px(q)[0] - x), m = 1.75;
      g.save(); g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.clip(); g.drawImage(g.canvas, x - r / m, y - r / m, 2 * r / m, 2 * r / m, x - r, y - r, 2 * r, 2 * r); g.fillStyle = 'rgba(190,232,245,0.14)'; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineCap = 'round'; g.lineWidth = r * 0.07; g.beginPath(); g.arc(x, y, r * 0.82, -2.75, -2.1); g.stroke(); g.beginPath(); g.arc(x, y, r * 0.82, -1.95, -1.85); g.stroke(); g.restore();
    };
    const NGINTIP = { hands: { left: [1.05, 2.45, 0.1], right: [-0.72, 3.98, 1.95] }, poles: { left: [1, 0, -0.6], right: [-1, -0.7, 0] }, head: [0.06, 0, 0.05], lean: 0.12 }, TURUN = { hands: { left: [1.5, 3.6, 0.8], right: [-1.75, 3.2, 1.0] }, poles: { left: [0.6, -1, -0.3], right: [-0.6, -1, -0.3] }, head: [-0.08, 0, 0], lean: -0.05 };
    const intro = {
      gitu: actor('gitu', { at: [-0.55, 1.6, 0.0], start: NGINTIP, moves: [[S.kaget, TURUN, 15, 0.6, 0.1]], looks: [[0.35, [0, -0.1, 0.04]], [S.eh + 0.5, [0.03, 0.08, -0.05]], [S.pencet, [0, 0.12, 0]], [S.kaget, [0, 0, 0]]], exprs: [[0, 'curious'], [S.eh, 'curious'], [S.pencet + 0.55, 'confused'], [S.kaget, 'surprised']], blinks: [0.45, 1.9] }),
      tara: actor('tara', { at: [2.35, -0.6, -0.3], phase: 0.8, looks: [[S.pencet - 0.2, [0, -0.2, 0]]], blinks: every(0.9, 2.3, 5) }),
    };
    const HALO = { hands: { left: [1.75, 4.75, 0.7], right: [-1.05, 2.45, 0.1] }, poles: { left: [0.8, -1, 0], right: [-1, 0, -0.6] }, head: [-0.06, 0, -0.08] };
    const kenal = actor('gitu', { at: [0, 0, 0], hops: [BLOK + KENA + 0.02], moves: [[S.kenal - 0.2, HALO, 13, 0.66], [E.kenal + 0.25, P.sorak, 13, 0.62], [S.tanya - 0.1, 'mikir', 11, 0.8], [BONK, 'kaget', 18, 0.5], [S.panik + 0.1, { hands: { left: [1.25, 4.75, 0.75], right: [-1.25, 4.75, 0.75] }, poles: { left: [1, -0.5, 0], right: [-1, -0.5, 0] }, head: [0.04, 0, 0] }, 14, 0.6], [S.biasa - 0.05, P.angkat, 12, 0.7], [S.biasa + 0.75, P.bisik, 12, 0.75]],
      looks: [[S.tanya + 0.3, [-0.12, 0.15, 0]], [S.tanya + 1.0, [-0.12, -0.15, 0]], [BONK, [0.14, 0, 0], 20, 0.4], [S.panik, [0, 0.16, 0], 14, 0.5], [S.panik + 0.4, [0, -0.16, 0], 14, 0.5], [S.panik + 0.8, [0, 0.1, 0], 14, 0.5], [S.biasa - 0.1, [0, 0, 0]]], exprs: [[0, 'happy'], [E.kenal + 0.2, 'eureka'], [S.tanya - 0.1, 'curious'], [BONK, 'panic'], [S.biasa - 0.1, 'happy'], [S.biasa + 0.7, 'eureka']], blinks: [S.kenal + 0.7, S.tanya + 0.7, S.biasa + 0.6] });
    /** Melambai: telapak terbuka menghadap kamera, pergelangan bergoyang kiri-kanan dari `a` sampai `b`. */
    const lambai = (n, side, a, b, t) => { const k = smooth(a, a + 0.25, t) * (1 - smooth(b - 0.2, b, t)), s = side === 'L' ? 1 : -1; if (k > 0.5) touch(models[n], side, undefined, { bentuk: 'buka', telapak: [0, -0.1, 1], jari: [0.2 * s + 0.38 * Math.sin((t - a) * 11), 1, 0.05], k }); };
    const berdua = {
      gitu: actor('gitu', { at: [-2.05, 0, 0.12], scale: 0.92, hops: [TARA + KENA + 0.02], moves: [[S.tara - 0.15, P.tunjukL, 12, 0.7], [TARA + KENA, 'kaget', 16, 0.55], [S.heran - 0.05, P.bisik, 11, 0.75], [S.emang + 0.3, P.angkat, 11, 0.75]], exprs: [[0, 'happy'], [TARA + KENA, 'surprised'], [S.heran - 0.1, 'curious'], [S.emang + 0.5, 'confused']], looks: [[S.tara, [0, 0.2, 0]], [S.heran, [0, -0.05, 0]], [S.emang, [0, 0.3, 0]]], blinks: every(S.tara + 0.6, 2.2, 5) }),
      tara: actor('tara', { at: [2.05, 0, -0.1], scale: 0.92, phase: 0.8, blinks: [TARA + KENA + 0.55, ...every(TARA + 2.4, 2.1, 4)] }),
    };
    const DAH = (s) => ({ hands: { left: s > 0 ? [1.6, 4.85, 0.6] : [1.05, 2.45, 0.1], right: s > 0 ? [-1.05, 2.45, 0.1] : [-1.6, 4.85, 0.6] }, poles: { left: [0.8, -1, 0], right: [-0.8, -1, 0] }, head: [-0.05, 0, 0.05 * s] });
    const geng = {
      gitu: actor('gitu', { at: [-1.95, 1.2, 0.05], scale: 0.92, hops: [E.geng - 0.25], moves: [[S.geng, P.tunjukR, 12, 0.7], [E.geng - 0.75, P.sorak, 13, 0.62], [S.ikut + 0.2, HALO, 12, 0.68], [S.henti + 0.7, P.angkat, 12, 0.66]], exprs: [[0, 'happy'], [E.geng - 0.75, 'eureka'], [S.ikut, 'happy'], [S.henti + 0.6, 'confused'], [S.tawa, 'laughing'], [S.hal - 0.05, 'happy'], [E.hal + 0.15, 'laughing']], looks: [[S.henti + 0.1, [0, 0.3, 0]], [S.tawa, [0, 0, 0]]], blinks: every(S.geng + 0.9, 2.3, 7) }),
      tara: actor('tara', { at: [1.95, 1.2, -0.05], scale: 0.92, phase: 0.8, looks: [[S.henti - 0.2, [0, -0.18, 0]], [S.tawa, [0, 0, 0]]], blinks: every(S.geng + 0.5, 2.5, 7) }),
    };
    [['bapak', -3.75, 0], ['ibu', -1.2, 0.3], ['mas', 1.2, 0.15], ['kakak', 3.75, 0.45]].forEach(([n, x, d], i) => { const s = Math.sign(x), a = S.geng + 0.1 + d; geng[n] = actor(n, { at: [s * 10.5, -3.3, -s * 1.2], scale: 0.86, phase: i * 0.7, walks: [[a, a + 1.75, x, -3.3, -s * 0.08]], moves: [[S.ikut - 0.1 + 0.13 * i, DAH(s), 12, 0.66], [S.henti, 'diam', 10, 0.8], [S.hal + 0.9, P.sorak, 13, 0.62]], exprs: [[0, 'happy'], [S.hal, 'eureka']], blinks: every(S.geng + 0.7 + 0.4 * i, 2.4, 7) }); });
    const SKY = new THREE.Color('#BDE7F0'), ORG = new THREE.Color('#FFC184');
    const putar = (ep, dari) => (t) => { mode.polos = true; ep.renderAt(dari + t); mode.polos = false; }, K = keripik.CUES.S, N = menguap.CUES.S, G = gravitasi.CUES.S, B = ketiak.CUES.S;
    const film = [putar(keripik, K.isi - S.angin), putar(menguap, N.uapg + 0.35 - S.nular), putar(gravitasi, G.pelan + 0.7 - S.terbang), putar(ketiak, B.orang - 0.25 - S.cium)];
    const deret = (arr, at, x0, z, gap, t, jeda) => arr.forEach((o, i) => jatuhkan(o, at + i * jeda, x0 + i * gap, z, i, t));
    return {
      cues: { TO_GITU, POTONG, TO_TARA, TO_GENG, BLOK, LEPAS, BONK, TARA },
      scenes: [
        { from: 0, set: warung, bg: SKY, cast: intro, update: hide, after() { grab('gitu', 'R', kaca, 'kaca_pembesar', 'wrap_grip'); } },
        { from: TO_GITU, set: studio, bg: ORG, cast: { gitu: kenal }, update(t) {
          hide(); deret(besar, BLOK, -1.92, 3.0, 1.92, t, 0.16);
          tanda.forEach((o, i) => { const [x, y, z] = TITIK[i], s = pop(S.tanya + 0.15 + i * 0.2, t), u = t - LEPAS - (i === 3 ? 0 : 0.08 + 0.05 * i); if (t < S.tanya) return; place(o, 0.78 * s); let py = y + 0.16 * Math.sin(t * 2.3 + i * 1.7), px = x, rz = 0.14 * Math.sin(t * 1.9 + i * 2.1);
            const y0 = y + 0.16 * Math.sin((t - Math.max(0, u)) * 2.3 + i * 1.7), LANTAI = 0.8;
            if (u > 0 && i !== 3) { py = LANTAI + jatuh(y0 - LANTAI, u, 0.3); px = x + Math.sign(x) * 0.55 * Math.min(1, u); rz = -Math.sign(x) * 1.45 * smooth(0.45, 1.05, u); py = mix(py, 0.2, smooth(0.6, 1.05, u)); }
            if (i === 3 && u > 0) { const T = BONK - LEPAS, atas = 8.15; if (u < T) py = mix(y0, atas, (u / T) ** 2); else { const v = u - T, y1 = atas + 6.2 * v - 21 * v * v, kena = 0.80; if (v < kena) { py = y1; px = x + 3.7 * v; rz = -5.2 * v; } else { py = 0.2 + 0.5 * Math.abs(Math.sin(9 * (v - kena))) * Math.exp(-5 * (v - kena)); px = x + 3.7 * kena + 0.35 * (1 - Math.exp(-4 * (v - kena))); rz = -5.2 * kena + (-1.45 - Math.PI + 5.2 * kena) * smooth(0, 0.25, v - kena); } } }
            o.position.set(px, py, z + (u > 0 ? 0.6 * Math.min(1, u) : 0)); o.rotation.set(0, 0, rz); });
        }, mulut: (n, t) => (t > BONK && t < S.panik ? 'panic' : t >= S.panik && t < E.panik + 0.2 ? ['panic', 'o'][Math.floor(t * 8) % 2] : undefined), after(t) { lambai('gitu', 'L', S.kenal - 0.05, E.kenal + 0.25, t); const u = t - BONK; if (u > 0) { const k = 0.1 * Math.exp(-7 * u) * Math.cos(20 * u); models.gitu.scale.set(1 + 0.5 * k, 1 - k, 1 + 0.5 * k); } } },
        ...film.map((f, i) => ({ from: POTONG[i], wipe: false, cast: {}, film: f })),
        { from: TO_TARA, set: studio, bg: ORG, cast: berdua, update(t) { hide(); deret(kecil, -9, -2.9, 2.4, 0.91, t, 0); deret(nama, TARA, 0.63, 2.4, 0.91, t, 0.13); } },
        { from: TO_GENG, set: studio, bg: ORG, cast: geng, update() { hide(); undak.visible = true; }, after(t) { for (const n of ['bapak', 'ibu', 'mas', 'kakak']) { models[n].position.y += 2.67; models[n].updateMatrixWorld(true); } lambai('gitu', 'L', S.ikut + 0.3, S.henti + 0.7, t); lambai('bapak', 'R', S.ikut, S.henti, t); lambai('ibu', 'R', S.ikut + 0.13, S.henti, t); lambai('mas', 'L', S.ikut + 0.26, S.henti, t); lambai('kakak', 'L', S.ikut + 0.39, S.henti, t); } },
      ],
      shots: [['potong', 0], [0, -1.05, 5.5, 4.6], [0.55, -1.0, 5.5, 5.0], [S.eh + 0.45, -0.55, 5.9, 8.8], [E.eh, -0.35, 5.9, 9.4], [S.pencet + 0.1, 0.5, 5.8, 12], [E.pencet, 0.5, 5.8, 11.6], [S.kaget + 0.35, -0.55, 5.9, 8.8], [TO_GITU, -0.55, 6.0, 8.0],
        ['potong', TO_GITU], [TO_GITU, 0, 6.2, 15.4], [E.kenal, 0, 6.0, 16.6], [S.tanya + 0.4, 0, 6.6, 18], [BONK, 0, 6.6, 17.6], [E.panik, 0, 6.5, 17], [S.biasa + 0.7, 0, 6.2, 9.4], [POTONG[0], 0, 6.1, 8.4],
        ['potong', TO_TARA], [TO_TARA, 0, 5.9, 17], [S.heran, 0, 5.8, 16.6], [S.emang - 0.1, 0.1, 5.7, 16], [TO_GENG, 0.15, 5.7, 15.6], ['potong', TO_GENG], [TO_GENG, 0, 6.2, 17.6], [E.geng, 0, 6.4, 18.6], [S.henti, 0, 6.2, 17.6], [S.tawa, 0, 6.3, 18], [S.hal + 0.1, 0, 8.2, 21], [DURATION, 0, 8.3, 21.4]],
      overlay(t) {
        if (t < TO_GITU) lensa(t);
        stamp('BUK!', 330, 1290, 120, show(BLOK + KENA + 0.02, BLOK + KENA + 0.45, t), RED, 0.1); stamp('BONK!', 800, 800, 130, show(BONK, BONK + 0.55, t), RED, 0.1); stamp('SATU GENG!', W / 2, 1610, 130, show(E.geng - 0.6, S.ikut - 0.05, t), ORANGE); stamp('IKUTIN, YA!', W / 2, 1610, 130, show(S.ikut + 0.3, S.henti - 0.1, t), TEAL);
        for (const at of POTONG) { const u = Math.abs(t - at) / 0.1; if (u < 1) { g.fillStyle = `rgba(255,246,232,${0.85 * (1 - u)})`; g.fillRect(0, 0, W, H); } } // kilat pendek saat ganti gambar
      },
    };
  },
});
