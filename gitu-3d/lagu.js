// Episode "Kok lagu bisa nyangkut di kepala?".
import * as THREE from 'three';
import { mesh, toon } from './gitu.js';
import { box, board, text } from './toko.js';
import { smin, smax, ellipsoidD, coneD, polygonize } from './sdf.js';
import { kamar, jamDinding, orang } from './sarana.js';
import { INK, RED, ORANGE, TEAL, GREEN, W, stamp, note, show } from './alat.js';
import { direct, label, P, V, ball, rod, lathe, place, every, rand, floating, buildPanggung, mix, pop, smooth, clamp } from './episode.js';
export { canvas, W, H, FPS, sampleRate } from './episode.js';

const LINES = [
  ['nana', 'gitu', 0.35, 'Na na na...|Aduh, *nggak mau berhenti!*', { baca: 'Bersenandung, lalu panik. Nadanya bebas, jangan pakai lagu yang sudah ada', blok: 1 }],
  ['jam', 'tara', 0.5, 'Udah *tiga jam.*', { baca: 'Datar, capek' }],
  ['kaget', 'gitu', 0.4, '', { tag: 'gasp' }], ['kokgitu', 'gitu', 0.05, '*Bentar, bongkar dulu!*', { baca: 'Frasa khas, paling ekspresif' }],
  ['nama', 'gitu', 0.9, 'Namanya *earworm,*|alias cacing telinga.', { say: 'Namanya irworm, alias cacing telinga.', baca: '"Earworm" dibaca "ir-worm"', blok: 2 }],
  ['bukan', 'gitu', 0.6, 'Tenang, *bukan cacing* beneran!', { baca: 'Menenangkan, geli' }],
  ['mudah', 'gitu', 0.6, 'Biasanya lagunya gampang diingat|dan *baru kita dengar.*', { baca: 'Mulai jelas' }],
  ['ulang', 'gitu', 0.6, 'Potongannya nyangkut,|terus *diulang-ulang* sama otak.', { baca: 'Seperti kaset rusak' }],
  ['survei', 'gitu', 0.7, 'Di satu survei, lebih dari 9 dari 10|orang ngalamin *tiap minggu!*', { say: 'Di satu survei, lebih dari sembilan dari sepuluh orang ngalamin tiap minggu!', tag: 'surprised', baca: 'Takjub' }],
  ['tahu', 'gitu', 1.0, 'Tapi, *tahu nggak?*', { tag: 'whispers', baca: 'Berbisik', blok: 3 }],
  ['karet', 'gitu', 0.5, 'Ngunyah *permen karet*|bisa bantu ngusir!', { baca: 'Membuka rahasia' }],
  ['sibuk', 'gitu', 0.7, 'Mulutnya sibuk, jadi otak|susah *nyanyi diam-diam.*', { baca: 'Menjelaskan, sambil geli' }],
  ['hilang', 'gitu', 1.9, 'Wah, *hilang!*', { baca: 'Lega banget', blok: 4 }],
  ['nular', 'tara', 0.7, '*Na na na...*', { baca: 'Datar, tanpa sadar bersenandung' }],
  ['tawa', 'gitu', 0.8, '', { tag: 'laugh' }], ['hal', 'gitu', 0.15, 'Oke, *kebongkar!*', { baca: 'Hangat, penutup' }],
];
// potongan tiap kalimat dalam rekaman, [dari, sampai] detik
const CUT = {
  nana: [0.00, 3.07], jam: [34.13, 35.24], kaget: [3.20, 3.41], kokgitu: [36.82, 38.18], nama: [5.38, 8.65],
  bukan: [8.81, 10.87], mudah: [10.94, 14.08], ulang: [14.26, 16.78], survei: [17.24, 21.51], tahu: [21.69, 23.23],
  karet: [23.86, 25.80], sibuk: [26.42, 28.59], hilang: [29.79, 30.92], nular: [35.47, 36.62], tawa: [31.24, 31.40],
  hal: [38.58, 40.14],
};
const WARNA = [RED, '#F7C65B', '#4DA3D9', '#C96FB5', GREEN, ORANGE];
/** Not balok: satu atau dua kepala dengan tiang. */
function not(c, dua) { const o = new THREE.Group(), k = (x) => { const b = ball(o, c, x, 0, 0, 0.24, 0.18, 0.12); b.rotation.z = 0.35; rod(o, c, [x + 0.2, 0.05, 0], [x + 0.2, 0.95, 0], 0.045); }; k(dua ? -0.35 : 0); if (dua) { k(0.35); const b = box(o, c, 0.2, 0.95, 0, 0.8, 0.17, 0.1, 0.02); b.rotation.z = 0; } else { const s = new THREE.CatmullRomCurve3([V(0.2, 0.95, 0), V(0.36, 0.72, 0), V(0.46, 0.5, 0)]); mesh(new THREE.TubeGeometry(s, 12, 0.055, 8), toon(c), o); } return o; }
function buildRuang() { const s = kamar({ wall: '#FBE0C8', floor: '#C98F5A', jendela: [-2.8, 7.6] }), j = jamDinding(0.95); j.position.set(1.0, 8.5, -4.1); s.add(j); const r = new THREE.Group(); r.position.set(4.3, 0, -3.0); s.add(r); box(r, '#8F5A2E', 0, 1.5, 0, 2.6, 3.0, 1.5, 0.08); for (const y of [0.85, 2.1]) box(r, '#A9703C', 0, y, 0.77, 2.2, 1.0, 0.05, 0.05); box(r, TEAL, 0, 3.75, 0, 2.1, 1.45, 0.8, 0.18); for (const x of [-0.55, 0.55]) { mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.08, 32).rotateX(Math.PI / 2), toon('#2D292E'), r, V(x, 3.65, 0.42)); ball(r, '#8A8496', x, 3.65, 0.46, 0.16, undefined, 0.06); } s.userData = { j }; return s; }
/** Telinga besar dari SDF: daun telinga dengan lipatan luar, lipatan dalam, cekungan, dan cuping; plus cacing kecil memakai headphone. */
function telinga() {
  const o = new THREE.Group(), rantai = (p0, r0) => { const kv = new THREE.CatmullRomCurve3(p0.map((q) => V(...q))), n = (p0.length - 1) * 3, p = Array.from({ length: n + 1 }, (_, i) => kv.getPoint(i / n).toArray()), r = p.map((_, i) => { const u = i / 3, j = Math.min(r0.length - 2, Math.floor(u)); return mix(r0[j], r0[j + 1], u - j); }); return (x, y, z) => { let d = 9; for (let i = 0; i + 1 < p.length; i++) d = Math.min(d, coneD(x, y, z, p[i], p[i + 1], r[i], r[i + 1])); return d; }; };
  const luar = rantai([[0.02, 0.12, 0.08], [0.5, 0.36, 0.16], [0.84, 0.85, 0.2], [0.66, 1.4, 0.22], [0.08, 1.66, 0.22], [-0.6, 1.46, 0.22], [-1.03, 0.88, 0.22], [-1.1, 0.15, 0.2], [-0.84, -0.55, 0.16], [-0.42, -1.05, 0.08]], [0.08, 0.13, 0.17, 0.19, 0.2, 0.2, 0.19, 0.17, 0.14, 0.08]);
  const dalam = rantai([[0.22, 1.08, 0.06], [-0.3, 0.86, 0.14], [-0.56, 0.3, 0.17], [-0.46, -0.32, 0.17], [-0.08, -0.72, 0.17], [0.22, -0.74, 0.12]], [0.09, 0.15, 0.17, 0.16, 0.16, 0.11]);
  mesh(polygonize((x, y, z) => {
    let d = smin(ellipsoidD(x + 0.06, y - 0.4, z, 1.12, 1.36, 0.3), ellipsoidD(x - 0.18, y + 1.02, z, 0.6, 0.66, 0.27), 0.45);
    d = smax(d, -ellipsoidD(x + 0.1, y - 0.42, z - 0.34, 0.95, 1.12, 0.26), 0.1); d = smin(d, luar(x, y, z), 0.09); d = smin(d, dalam(x, y, z), 0.1);
    d = smax(d, -ellipsoidD(x - 0.16, y + 0.2, z - 0.3, 0.46, 0.5, 0.42), 0.08); return smin(d, ellipsoidD(x - 0.74, y + 0.22, z - 0.12, 0.22, 0.34, 0.2), 0.1) * 0.85;
  }, [-1.5, -1.95, -0.5], [1.3, 2.05, 0.62], 0.055), toon('#F7BE92'), o); const alur = new THREE.CatmullRomCurve3([V(0.52, 0.98, 0.13), V(0.32, 1.27, 0.17), V(-0.1, 1.33, 0.19), V(-0.55, 1.1, 0.19), V(-0.83, 0.62, 0.19), V(-0.84, 0.05, 0.18), V(-0.66, -0.42, 0.14)]); mesh(new THREE.TubeGeometry(alur, 60, 0.115, 12), toon('#E08F66', 0), o); ball(o, '#E9A078', -0.12, 0.42, 0.0, 0.96, 1.18, 0.135, 0); ball(o, '#CF8258', 0.16, -0.2, 0.02, 0.43, 0.47, 0.17, 0); ball(o, '#6B3524', 0.36, -0.2, 0.1, 0.2, 0.26, 0.13, 0); return floating(o);
}
function cacing() { const o = new THREE.Group(), ruas = Array.from({ length: 9 }, (_, i) => ball(o, i === 2 ? '#E8765F' : '#F2939C', 0, 0, 0, 0.27 - 0.012 * i)), kep = new THREE.Group(); o.add(kep); ball(kep, '#F2939C', 0, 0, 0, 0.36); for (const q of [-1, 1]) { ball(kep, '#FFFFFF', q * 0.13, 0.08, 0.28, 0.1, 0.12, 0.06, 0.002); ball(kep, INK, q * 0.13, 0.08, 0.34, 0.045, 0.06, 0.02, 0); const e = mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.12, 24).rotateZ(Math.PI / 2), toon(TEAL), kep, V(q * 0.38, 0.02, 0)); } mesh(new THREE.TorusGeometry(0.39, 0.045, 10, 32, Math.PI), toon('#2D292E'), kep, V(0, 0.04, 0)); const m = mesh(new THREE.TorusGeometry(0.09, 0.022, 8, 16, Math.PI).rotateZ(Math.PI), toon(INK, 0), kep, V(0, -0.08, 0.33)); o.userData = { ruas, kep }; return floating(o); }
/** Pemutar piringan hitam; jarumnya meloncat balik di goresan yang sama. */
function piringan() { const o = new THREE.Group(); box(o, '#A9703C', 0, 0, -0.25, 5.2, 3.7, 0.4, 0.15); const p = new THREE.Group(); p.position.set(-0.6, 0, 0.05); o.add(p); mesh(new THREE.CylinderGeometry(1.6, 1.6, 0.1, 64).rotateX(Math.PI / 2), toon('#2D292E'), p); for (const r of [0.85, 1.1, 1.35]) mesh(new THREE.TorusGeometry(r, 0.012, 6, 64), toon('#6B6570', 0), p, V(0, 0, 0.06)); mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.12, 40).rotateX(Math.PI / 2), toon(ORANGE), p); ball(p, '#FFFFFF', 0.3, 0, 0.07, 0.09, undefined, 0.03, 0); ball(p, '#C9D3D2', 0, 0, 0.1, 0.07); const gores = box(p, '#FF6B5A', 1.1, 0, 0.07, 0.75, 0.05, 0.02, 0.01, 0); const l = new THREE.Group(); l.position.set(2.05, 1.35, 0.25); o.add(l); mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.3, 28).rotateX(Math.PI / 2), toon('#8A8496'), l); rod(l, '#E4ECEC', [0, 0, 0.12], [-0.25, -1.7, 0.12], 0.07); box(l, RED, -0.3, -1.85, 0.08, 0.26, 0.42, 0.16, 0.04); o.userData = { p, l }; return floating(o); }

export const { voice, renderAt, DURATION, CUES, LINES: SCRIPT } = await direct({
  lines: LINES, vo: 'audio/lagu.wav', cut: CUT,
  beeps: (S, E) => [...[0, 0.22, 0.44, 0.88, 1.1].map((d, i) => [0.1 + d, [523, 587, 659, 587, 523][i], 0.16]), [S.nama + 1.6, 700, 0.2, 1000], [S.bukan + 0.9, 220, 0.25, 160], ...every(S.ulang + 0.4, 0.62, 4).flatMap((t) => [[t, 523, 0.13], [t + 0.16, 587, 0.13], [t + 0.32, 659, 0.13], [t + 0.5, 1600, 0.05, 500]]), ...every(S.survei + 0.4, 0.15, 9).map((t, i) => [t, 440 + 60 * i, 0.07]), [S.sibuk + 1.7, 240, 0.5, 520], [E.sibuk + 0.05, 1500, 0.09, 300], ...[0, 0.24, 0.48].map((d, i) => [S.nular + d, [523, 587, 659][i], 0.18])],
  build({ S, E, DURATION, actor, add, muka, models }) {
    const TO_STUDIO = S.nama - 0.4, TO_MUDAH = S.mudah - 0.35, TO_SURVEI = S.survei - 0.35, TO_KARET = S.karet - 0.35, TO_END = S.hilang - 0.95, LETUS = E.sibuk + 0.05;
    const rumah = add(buildRuang()), studio = add(buildPanggung('#E9CFE0')), kuping = telinga(), cc = cacing(), pr = piringan(); studio.add(kuping, cc, pr);
    const nada = Array.from({ length: 7 }, (_, i) => { const n = add(not(WARNA[i % 6], i % 2)); return floating(n); }), kartu = ['GAMPANG DIINGAT', 'BARU DIDENGAR'].map((n, i) => { const l = floating(label(new THREE.Group(), n, 3.9, i ? TEAL : ORANGE, '#FFFFFF', 1.3)); studio.add(l); return l; }), sepuluh = Array.from({ length: 10 }, (_, i) => { const g = new THREE.Group(), a = orang(WARNA[i % 6]), b = orang('#C9C3CE', '#8A8496'), n = not(WARNA[(i + 2) % 6], 0); n.scale.setScalar(0.5); n.position.set(0.25, 1.15, 0); a.add(n); g.add(a, b); studio.add(floating(g)); g.userData = { a, b, n }; return g; }), gelembung = add(ball(new THREE.Group(), '#F7A8C4', 0, 0, 0, 1).parent), serpih = Array.from({ length: 8 }, (_, i) => floating(add(ball(new THREE.Group(), '#F7A8C4', 0, 0, 0, 0.12).parent))); floating(gelembung);
    const PEGANG_KEPALA = { hands: { left: [1.0, 5.35, 0.5], right: [-1.0, 5.35, 0.5] }, poles: { left: [1, 0, 0], right: [-1, 0, 0] }, head: [0.05, 0, 0] }, GOYANG = (q) => ({ hands: { left: [1.35, 3.2 + 0.4 * q, 0.8], right: [-1.35, 3.2 - 0.4 * q, 0.8] }, poles: { left: [0.6, -1, -0.3], right: [-0.6, -1, -0.3] }, head: [0, 0, 0.13 * q] });
    const intro = {
      gitu: actor('gitu', { at: [-1.6, 1.4, 0.15], start: GOYANG(1), moves: [...every(0.2, 0.44, 3).map((t, i) => [t, GOYANG(i % 2 ? 1 : -1), 9, 0.75]), [S.nana + 1.25, PEGANG_KEPALA, 13, 0.7], [S.jam + 0.2, 'diam', 10, 0.8], [S.kaget, 'kaget', 15, 0.6, 0.1]], turns: [[S.kaget - 0.05, 0.05, 13]], exprs: [[0, 'happy'], [S.nana + 1.2, 'panic'], [S.jam + 0.5, 'surprised']], blinks: [0.8] }),
      tara: actor('tara', { at: [2.0, 1.1, -0.3], phase: 0.8, looks: [[S.jam - 0.2, [0, -0.2, 0]]], blinks: every(1.1, 2.4, 5) }),
    };
    const jelas = actor('gitu', { at: [0, 1.6, 0], scale: 0.72, moves: [[S.nama, P.atas, 12, 0.7], [S.bukan, P.angkat, 12, 0.7], [S.mudah, P.kiri, 12, 0.7], [S.mudah + 1.4, P.atas, 12, 0.7], [S.ulang, P.angkat, 12, 0.7], [S.ulang + 1.4, PEGANG_KEPALA, 12, 0.7], [S.survei, P.sorak, 13, 0.65], [S.survei + 1.9, P.angkat, 12, 0.7], [S.tahu - 0.1, P.bisik, 10, 0.8]], exprs: [[0, 'curious'], [S.nama + 1.5, 'surprised'], [S.bukan + 0.4, 'laughing'], [S.mudah, 'happy'], [S.ulang + 1.3, 'panic'], [S.survei, 'surprised'], [S.tahu - 0.1, 'curious']], blinks: every(S.nama + 0.9, 2.6, 10) });
    const kunyah = actor('gitu', { at: [0, 1.6, 0], scale: 0.72, moves: [[S.karet, P.atas, 12, 0.7], [S.sibuk, P.angkat, 12, 0.7], [LETUS, 'kaget', 15, 0.62]], exprs: [[0, 'happy'], [S.sibuk + 1.5, 'curious'], [LETUS, 'surprised']], blinks: every(S.karet + 0.9, 2.3, 4) });
    const outro = {
      gitu: actor('gitu', { at: [-1.6, 1.4, 0.15], moves: [[S.hilang - 0.1, P.sorak, 13, 0.65], [S.nular + 0.4, 'diam', 10, 0.8], [S.nular + 0.8, 'kaget', 14, 0.62], [S.tawa, P.angkat, 12, 0.66]], looks: [[S.nular + 0.3, [0, 0.35, 0]], [S.tawa, [0, 0, 0]]], exprs: [[0, 'happy'], [S.hilang, 'laughing'], [S.hilang + 0.8, 'happy'], [S.nular + 0.6, 'surprised'], [S.tawa, 'laughing'], [S.hal - 0.05, 'happy'], [E.hal + 0.15, 'laughing']], blinks: every(TO_END + 0.5, 2.1, 6) }),
      tara: actor('tara', { at: [2.0, 1.1, -0.3], phase: 0.8, moves: [[S.nular - 0.1, { head: [0, 0, 0.12] }, 9, 0.75], [S.nular + 0.35, { head: [0, 0, -0.12] }, 9, 0.75], [S.nular + 0.8, { head: [0, 0, 0.12] }, 9, 0.75], [S.tawa, 'diam', 9, 0.8]], exprs: [[0, 'happy'], [S.nular + 1.1, 'surprised'], [S.tawa + 0.4, 'happy']], blinks: every(TO_END + 0.8, 2.4, 7) }),
    };
    const WALL = new THREE.Color('#FBE0C8'), PINK = new THREE.Color('#F9E6F0'), hide = () => { [kuping, cc, pr, gelembung, ...nada, ...kartu, ...sepuluh, ...serpih].forEach((o) => { o.visible = false; }); };
    const melayang = (t, dari, sampai, p, k = 1) => nada.forEach((n, i) => { const u = ((t - dari) * 0.62 - i / 7), v = u - Math.floor(u), hidup = u > 0 && dari + (Math.floor(u) + i / 7) / 0.62 < sampai; n.visible = hidup; n.position.set(p.x + (0.5 + 1.5 * v) * (i % 2 ? 1 : -1) * k + 0.2 * Math.sin(v * 9), p.y + 0.4 + 2.4 * v * k, p.z + 0.5); n.rotation.z = 0.25 * Math.sin(t * 4 + i); n.scale.setScalar(Math.max(0.01, 1.05 * k * Math.sin(Math.PI * Math.min(1, v * 1.02)) ** 0.6)); });
    return {
      cues: { TO_STUDIO, TO_MUDAH, TO_SURVEI, TO_KARET, TO_END, LETUS },
      scenes: [
        { from: 0, set: rumah, bg: WALL, cast: intro, update(t) { hide(); rumah.userData.j.userData.jam(mix(12.05, 15, smooth(0.1, S.jam + 0.3, t))); }, after(t) { melayang(t + 0.8, 0, S.kaget + 0.8, muka('gitu', 0, 0.4, 0)); } },
        { from: TO_STUDIO, set: studio, bg: PINK, cast: { gitu: jelas }, update(t) { hide(); place(kuping, 1.25 * pop(TO_STUDIO + 0.05, t)); kuping.position.set(-1.6, 8.2, 0); const s = pop(S.nama + 1.4, t), u = smooth(S.nama + 1.4, S.nama + 2.3, t); cc.visible = s > 0.01; cc.scale.setScalar(Math.max(0.01, 1.15 * s)); cc.position.set(0, 7.9, 0.6); const { ruas, kep } = cc.userData, goyang = 0.16 * Math.sin(t * 8); ruas.forEach((r, i) => { const x = mix(-1.0, 1.55 - i * 0.32, u); r.position.set(Math.max(-1.0, x), 0.2 * Math.sin(t * 8 - i * 0.8) * u + (x < 0 ? 0 : -0.1), 0.1); r.visible = x > -0.98; }); kep.position.set(mix(-0.9, 1.75, u), 0.35 * u + goyang * 0.4, 0.2); kep.rotation.z = goyang; } },
        { from: TO_MUDAH, set: studio, wipe: false, bg: PINK, cast: { gitu: jelas }, update(t) { hide(); const g = 1 - smooth(S.ulang - 0.35, S.ulang - 0.1, t); kartu.forEach((k, i) => { place(k, g * pop(i ? S.mudah + 1.5 : S.mudah + 0.2, t)); k.position.set(i ? 0.5 : -0.5, i ? 7.2 : 9.0, 0); k.rotation.z = i ? 0.04 : -0.04; }); if (t > S.ulang - 0.15) { place(pr, 1.0 * pop(S.ulang - 0.1, t)); pr.position.set(0, 8.1, 0); const { p, l } = pr.userData, u = Math.max(0, t - S.ulang - 0.4), k = u % 0.62, a = k < 0.5 ? k * 2.0 : mix(1.0, 0, (k - 0.5) / 0.12); p.rotation.z = -a; l.rotation.z = -0.18 - 0.05 * (k / 0.5) * (k < 0.5 ? 1 : 0); l.position.z = 0.25 + (k > 0.5 ? 0.22 * Math.sin(Math.PI * (k - 0.5) / 0.12) : 0); } } },
        { from: TO_SURVEI, set: studio, wipe: false, bg: PINK, cast: { gitu: jelas }, update(t) { hide(); const up = 9 * smooth(S.tahu - 0.2, S.tahu + 0.25, t); sepuluh.forEach((g, i) => { const on = i < 9 && t > S.survei + 0.4 + i * 0.15, u = t - S.survei - 0.4 - i * 0.15; g.scale.setScalar(Math.max(0.01, 1.5 * pop(TO_SURVEI + 0.03 * i, t))); g.visible = true; g.position.set(-3.2 + (i % 5) * 1.6, (i < 5 ? 8.7 : 6.3) + up + (on ? 0.16 * Math.abs(Math.sin(u * 6)) : 0), i < 5 ? -0.3 : 0.3); g.rotation.z = on ? 0.1 * Math.sin(u * 6) : 0; g.userData.a.visible = on; g.userData.b.visible = !on; }); } },
        { from: TO_KARET, set: studio, wipe: false, bg: PINK, cast: { gitu: kunyah }, mulut: (n, t) => (n === 'gitu' && t > E.karet - 0.05 && t < S.sibuk ? ['half', 'small', 'half', 'small'][Math.floor(t * 7) % 4] : n === 'gitu' && t > E.sibuk - 0.35 && t < LETUS + 0.1 ? 'small' : undefined), update(t) { hide(); }, after(t) { const a = E.sibuk - 0.35, u = smooth(a, LETUS - 0.02, t), p = muka('gitu', 0, -0.86, 0.95); gelembung.visible = t > a && t < LETUS; const r = 0.12 + 0.42 * u; gelembung.scale.setScalar(r); gelembung.position.copy(p).add(V(0, -0.05 * u, r * 0.85)); const v = t - LETUS; serpih.forEach((s, i) => { const b = i / 8 * Math.PI * 2; s.visible = v > 0 && v < 0.45; s.position.copy(p).add(V((0.4 + 3 * v) * Math.cos(b), (0.4 + 3 * v) * Math.sin(b) - 5 * v * v, 0.6)); s.scale.setScalar(Math.max(0.01, 1 - v * 2)); }); if (t < S.sibuk + 1.3) { melayang(t, TO_KARET - 1, S.sibuk + 0.2, muka('gitu', 0, 1.6, 0), 0.85); } } },
        { from: TO_END, set: rumah, bg: WALL, cast: outro, update(t) { hide(); rumah.userData.j.userData.jam(15.1); }, after(t) { if (t > S.nular - 0.1) melayang(t + 0.4, S.nular, S.tawa + 0.3, muka('tara', 0, 0.4, 0)); } },
      ],
      shots: [['potong', 0], [0, -1.2, 5.9, 11.6], [S.nana + 1.3, -0.8, 6.0, 12.6], [E.nana, 0, 6.2, 16.2], [E.jam, 0, 6.2, 15.8], [S.kaget + 0.35, -1.6, 5.5, 8.8], [TO_STUDIO, -1.6, 5.6, 8.0],
        ['potong', TO_STUDIO], [TO_STUDIO, 0, 6.5, 18.6], [TO_MUDAH, 0, 6.5, 17.6], ['potong', TO_MUDAH], [TO_MUDAH, 0, 6.5, 18.6], [TO_SURVEI, 0, 6.5, 17.6], ['potong', TO_SURVEI], [TO_SURVEI, 0, 6.5, 18.6], [S.tahu - 0.15, 0, 6.5, 17.8], [S.tahu + 0.25, 0, 4.0, 8.4], [TO_KARET, 0, 4.0, 8.0], ['potong', TO_KARET], [TO_KARET, 0, 5.6, 14], [S.sibuk, 0, 5.4, 13], [TO_END, 0, 5.3, 12.4],
        ['potong', TO_END], [TO_END, -0.8, 5.8, 13], [E.hilang, 0, 6.0, 15.8], [S.nular + 0.4, 0.7, 6.0, 13.6], [S.tawa, 0, 6.0, 15.8], [S.hal + 0.1, 0, 7.6, 19.5], [DURATION, 0, 7.7, 19.9]],
      overlay(t) {
        stamp('EARWORM', W / 2, 1610, 140, show(S.nama + 0.8, S.bukan, t), '#C96FB5'); stamp('BUKAN INI!', W / 2, 1610, 130, show(S.bukan + 0.7, TO_MUDAH, t), RED); stamp('NYANGKUT!', W / 2, 1610, 130, show(S.ulang + 0.9, TO_SURVEI, t), RED); stamp('> 9 DARI 10', W / 2, 1610, 130, show(S.survei + 1.8, S.tahu - 0.2, t), ORANGE); stamp('SIBUK NGUNYAH', W / 2, 1610, 108, show(S.sibuk + 0.5, E.sibuk - 0.35, t), '#E0709A'); stamp('PLOP!', 760, 1130, 120, show(LETUS, TO_END - 0.1, t), '#E0709A', 0.1);
        if (t >= TO_STUDIO && t < TO_END) note([t < TO_SURVEI ? 'Sumber: Scientific American' : t < TO_KARET ? 'Survei yang dikutip Scientific American' : 'Beaman dkk., Univ. of Reading 2015'], W / 2, t < TO_KARET ? 1765 : 1855, t > S.tahu - 0.1 && t < S.karet - 0.3 ? 0 : 1);
      },
    };
  },
});
