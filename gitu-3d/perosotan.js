// Episode "Ada orang yang kerjanya main perosotan?".
import * as THREE from 'three';
import { mesh, toon } from './gitu.js';
import { box, board, text } from './toko.js';
import { orang } from './sarana.js';
import { INK, RED, ORANGE, TEAL, GREEN, W, stamp, note, show } from './alat.js';
import { direct, label, P, V, ball, rod, lathe, place, every, rand, floating, buildPanggung, mix, pop, smooth, clamp, LINE } from './episode.js';
export { canvas, W, H, FPS, sampleRate } from './episode.js';

const LINES = [
  ['kerja', 'gitu', 1.5, 'Kerjanya *main perosotan?!*', { tag: 'surprised', baca: 'Iri banget', blok: 1 }],
  ['takut', 'tara', 0.5, 'Kamu *takut tinggi.*', { baca: 'Datar' }],
  ['kaget', 'gitu', 0.4, '', { tag: 'gasp' }], ['kokgitu', 'gitu', 0.05, '*Bentar, bongkar dulu!*', { baca: 'Frasa khas, paling ekspresif' }],
  ['ada', 'gitu', 0.9, 'Beneran ada!|Namanya *slide tester.*', { say: 'Beneran ada! Namanya slaid tester.', baca: 'Mulai menjelaskan, takjub. "Slide" dibaca "slaid"', blok: 2 }],
  ['cek', 'gitu', 0.6, 'Dia ngecek ketinggian,|*kecepatan,* sama keamanannya.', { baca: 'Berurutan, jelas' }],
  ['pas', 'gitu', 0.6, 'Airnya juga *harus pas.*', { baca: 'Penting' }],
  ['seret', 'gitu', 0.5, 'Kurang air, *seret.*', { baca: 'Melas' }],
  ['cepat', 'gitu', 0.5, 'Kebanyakan, *kecepetan!*', { tag: 'surprised', baca: 'Heboh' }],
  ['tahu', 'gitu', 1.0, 'Tapi, *tahu nggak?*', { tag: 'whispers', baca: 'Berbisik', blok: 3 }],
  ['ribu', 'gitu', 0.5, 'Ada satu penguji yang|meluncur sekitar *5.000 kali!*', { say: 'Ada satu penguji yang meluncur sekitar lima ribu kali!', tag: 'surprised', baca: 'Takjub' }],
  ['berani', 'gitu', 1.3, 'Aku berani! ...|*Tinggi banget, ya?*', { baca: 'Sok berani, lalu ciut', blok: 4, lama: 2.9 }],
  ['nunggu', 'tara', 0.6, 'Semua *nunggu kamu.*', { baca: 'Datar' }],
  ['tawa', 'gitu', 0.8, '', { tag: 'laugh' }], ['hal', 'gitu', 0.15, 'Oke, *kebongkar!*', { baca: 'Hangat, penutup' }],
];
// potongan tiap kalimat dalam rekaman, [dari, sampai] detik
const CUT = {
  kerja: [0.48, 1.79], takut: [29.15, 30.44], kaget: [2.09, 2.53], kokgitu: [32.31, 33.67], ada: [4.05, 7.07],
  cek: [7.42, 10.91], pas: [11.65, 12.86], seret: [13.26, 14.34], cepat: [14.99, 16.94], tahu: [17.54, 18.13],
  ribu: [18.48, 21.61], berani: [22.04, 24.63], nunggu: [31.12, 32.06], tawa: [25.12, 25.59], hal: [34.07, 35.63],
};
/** Talang perosotan: penampang setengah lingkaran disapu sepanjang kurva, tetap tegak. titik(u) = dasar talang. */
function talang(parent, pts, r, c, { air = '#8FD3F2', tebal = 0.09, lebar = 0.72 } = {}) {
  const kurva = new THREE.CatmullRomCurve3(pts.map((p) => V(...p)), false, 'centripetal'), N = 90, bingkai = (u) => { const p = kurva.getPointAt(u), t = kurva.getTangentAt(u), s = V(-t.z, 0, t.x).normalize(), n = s.clone().cross(t).normalize(); if (n.y < 0) n.negate(); return { p, t, s, n }; };
  const sapu = (prof, warna, garis) => { const pos = [], idx = [], M = prof.length; for (let i = 0; i <= N; i++) { const { p, s, n } = bingkai(i / N); for (const [a, b] of prof) pos.push(p.x + s.x * a + n.x * b, p.y + s.y * a + n.y * b, p.z + s.z * a + n.z * b); } for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const a = i * M + j, b = i * M + (j + 1) % M; idx.push(a, b, a + M, b, b + M, a + M); } for (const e of [0, N]) for (let j = 1; j < M - 1; j++) idx.push(...(e ? [e * M, e * M + j, e * M + j + 1] : [0, j + 1, j])); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); const m = mesh(g, toon(warna, garis), parent); m.traverse?.((o) => { if (o.material && garis === 0) o.material.side = THREE.DoubleSide; }); return m; };
  const luar = [], dalam = [], K = 14; for (let i = 0; i <= K; i++) { const a = Math.PI * (1 + i / K); luar.push([(r + tebal) * Math.cos(a), r + (r + tebal) * Math.sin(a)]); dalam.unshift([r * Math.cos(a), r + r * Math.sin(a)]); } const badan = sapu([...luar, ...dalam].reverse(), c, LINE), q = []; for (let i = 0; i <= 8; i++) { const a = Math.PI * (1.5 - lebar / 2 + lebar * i / 8); q.push([(r - 0.03) * Math.cos(a), r + (r - 0.03) * Math.sin(a)]); } const arus = sapu([...q, [q[8][0] * 0.98, q[8][1] + 0.02], [q[0][0] * 0.98, q[0][1] + 0.02]].reverse(), air, 0); const buih = Array.from({ length: 16 }, (_, i) => ball(parent, '#FFFFFF', 0, 0, 0, 0.13 * r, 0.05 * r, 0.05 * r, 0)); return { bingkai, badan, arus, buih, alir: (t, v = 0.5) => buih.forEach((b, i) => { const u = (t * v + i / 16) % 1, { p, s, n, t: T } = bingkai(u); b.position.copy(p).addScaledVector(s, r * 0.45 * (rand(i) - 0.5)).addScaledVector(n, 0.09 * r); b.quaternion.setFromUnitVectors(V(1, 0, 0), T); }) };
}
/** Orang kecil duduk meluncur: tangan ke atas, kaki lurus ke depan (+x). */
function peluncur(c) { const o = new THREE.Group(), b = orang(c); b.rotation.z = 0.35; b.position.set(0, 0.06, 0); o.add(b); for (const q of [-0.1, 0.1]) { rod(o, '#F7BE92', [0.05, 0.12, q], [0.55, 0.13, q], 0.075); ball(o, '#F7BE92', 0.58, 0.2, q, 0.07, 0.11, 0.07); rod(o, '#F7BE92', [-0.17, 0.48, q * 1.6], [-0.05, 0.98, q * 3.2], 0.05); } return o; }
const taruh = (o, tl, u, k = 1) => { const { p, t, n } = tl.bingkai(clamp(u, 0.001, 0.999)); o.position.copy(p).addScaledVector(n, 0.05); o.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(t, n, t.clone().cross(n))); o.scale.setScalar(k); };
/** Taman air: menara di kanan belakang, perosotan berkelok turun ke kolam. */
function buildTaman() {
  const s = buildPanggung('#E8D3A8'); box(s, '#8FCB7A', 0, -0.35, -9, 60, 0.8, 8, 0.02, 0); box(s, '#FFFFFF', 0, 0.04, -4.0, 13, 0.3, 4.4, 0.12); box(s, '#6CC5EE', 0, 0.16, -4.0, 12.3, 0.2, 3.8, 0.05, 0); const mn = new THREE.Group(); mn.position.set(4.6, 0, -6.6); s.add(mn); for (const x of [-1.1, 1.1]) for (const z of [-0.9, 0.9]) rod(mn, '#F2A93B', [x, 0, z], [x, 11.4, z], 0.14); for (const y of [2.8, 5.8, 8.8]) { box(mn, '#FFFFFF', 0, y, 0, 2.5, 0.18, 2.1, 0.03); for (const q of [-1, 1]) rod(mn, '#F2A93B', [-1.1 * q, y - 2.8, 0.9], [1.1 * q, y, 0.9], 0.07); } const at = mesh(new THREE.ConeGeometry(2.1, 1.3, 4).rotateY(Math.PI / 4), toon(RED), mn, V(0, 12.0, 0)); const tl = talang(s, [[3.9, 9.1, -5.6], [2.4, 8.5, -5.4], [-0.6, 7.6, -6.2], [-3.4, 6.6, -6.4], [-4.6, 5.6, -5.6], [-3.4, 4.6, -4.9], [-0.4, 3.4, -5.0], [1.8, 2.0, -4.6], [2.9, 0.75, -3.9], [3.6, 0.5, -3.6]], 0.72, TEAL); for (const [x, y, z] of [[-3.6, 6.5, -6.4], [-0.6, 7.4, -6.2], [-0.4, 3.2, -5.0]]) rod(s, '#F2A93B', [x, 0, z], [x, y, z], 0.13);
  for (let i = 0; i < 4; i++) { const g = new THREE.Group(); g.position.set(-7 + i * 4.2, 0, -9.5); s.add(g); rod(g, '#A9703C', [0, 0, 0], [0.3, 6 + i % 2, 0], 0.22, 0.15); for (let k = 0; k < 6; k++) { const a = k * 1.05, c = new THREE.CatmullRomCurve3([V(0.3, 6 + i % 2, 0), V(0.3 + 1.1 * Math.cos(a), 6.5 + i % 2, 0.6 * Math.sin(a)), V(0.3 + 2.0 * Math.cos(a), 5.6 + i % 2, 1.1 * Math.sin(a))]); mesh(new THREE.TubeGeometry(c, 14, 0.13, 8), toon('#5FAE66'), g); } } for (const [x, y] of [[-3.4, 12.6], [2.0, 13.6]]) for (const [a, r] of [[0, 0.9], [0.95, 0.65], [-0.9, 0.6]]) ball(s, '#FFFFFF', x + a, y, -11, r * 1.2, r * 0.7, 0.4, 0); const cip = Array.from({ length: 10 }, () => ball(s, '#BDE7F7', 0, 0, 0, 0.14)); s.userData = { tl, cip }; return s;
}
/** Puncak menara: lantai papan, pagar, dan mulut perosotan yang turun ke depan. */
function buildPuncak() {
  const s = new THREE.Group(); for (let i = 0; i < 9; i++) box(s, i % 2 ? '#C98F5A' : '#D6A06B', 0, -0.15, -4.4 + i * 0.75, 9.6, 0.3, 0.73, 0.03); box(s, '#8F5A2E', 0, -0.6, 1.95, 9.6, 0.7, 0.2, 0.05); for (const x of [-4.6, 4.6]) { rod(s, '#F2A93B', [x, -8, 1.7], [x, 4.6, 1.7], 0.16); rod(s, '#F2A93B', [x, 0, -4.6], [x, 12, -4.6], 0.16); for (const y of [1.6, 3.1]) rod(s, '#FFFFFF', [x, y, 1.7], [x, y, -4.6], 0.09); } for (const y of [1.6, 3.1]) rod(s, '#FFFFFF', [-4.6, y, -4.6], [4.6, y, -4.6], 0.09); for (const x of [-2.3, 0, 2.3]) rod(s, '#FFFFFF', [x, 0, -4.6], [x, 3.1, -4.6], 0.07);
  const tl = talang(s, [[-2.0, 0.05, 0.6], [-2.0, 0.0, 1.8], [-2.0, -0.6, 3.1], [-1.9, -2.4, 4.6], [-1.6, -5.2, 6.0]], 1.05, TEAL); for (const x of [-3.2, -0.8]) rod(s, RED, [x, 0, 0.9], [x, 3.4, 0.9], 0.12); rod(s, RED, [-3.25, 3.4, 0.9], [-0.75, 3.4, 0.9], 0.12); for (let i = 0; i < 6; i++) ball(s, '#FFFFFF', -7 + 14 * rand(i, 3), 1 + 11 * rand(i, 4), -12, 1.5, 0.6, 0.4, 0); s.userData = { tl }; return s;
}
const speedo = () => floating(board(new THREE.Group(), 2.9, 2.2, 700, (c, w, h, { k = 0 }) => { c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, w, h); const x = w / 2, y = h * 0.74, r = 270; for (const [a, b, col] of [[0, 0.4, '#5BD08A'], [0.4, 0.72, '#FFC857'], [0.72, 1, '#FF6B5A']]) { c.strokeStyle = col; c.lineWidth = 62; c.beginPath(); c.arc(x, y, r, Math.PI * (1 + a), Math.PI * (1 + b)); c.stroke(); } const a = Math.PI * (1 + k); c.strokeStyle = INK; c.lineWidth = 20; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 235 * Math.cos(a), y + 235 * Math.sin(a)); c.stroke(); c.fillStyle = INK; c.beginPath(); c.arc(x, y, 34, 0, 7); c.fill(); text(c, 'KECEPATAN', x, h - 48, 62); }));
const hitungan = () => floating(board(new THREE.Group(), 5.0, 1.9, 1100, (c, w, h, { n = 0 }) => { c.fillStyle = '#16302E'; c.fillRect(0, 0, w, h); text(c, `${n.toLocaleString('id-ID')} x`, w / 2, h * 0.54, 260, '#FFD35C'); }, { frame: '#2D292E' }));

export const { voice, renderAt, DURATION, CUES, LINES: SCRIPT } = await direct({
  lines: LINES, vo: 'audio/perosotan.wav', cut: CUT,
  beeps: (S, E) => [[0.05, 900, 1.05, 260], [1.12, 180, 0.25, 700], [1.18, 1400, 0.2, 500], [S.cek + 0.3, 700, 0.09], [S.cek + 1.1, 850, 0.09], [S.cek + 2.0, 1000, 0.12], [S.seret + 0.3, 300, 0.12, 200], [S.seret + 0.6, 280, 0.12, 180], [S.cepat + 0.35, 400, 0.7, 1500], [S.cepat + 1.05, 1300, 0.25, 300], ...every(S.ribu + 0.4, 0.14, 12).map((t, i) => [t, 600 + 50 * i, 0.05]), [S.berani + 1.35, 500, 0.7, 160]],
  build({ S, E, DURATION, actor, add, models }) {
    const TO_STUDIO = S.ada - 0.4, TO_AIR = S.pas - 0.35, TO_RIBU = S.ribu - 0.35, TO_END = S.berani - 1.0, SPLASH = 1.15;
    const taman = add(buildTaman()), puncak = add(buildPuncak()), studio = add(buildPanggung('#CFE3EC')), uji = add(peluncur(ORANGE)); taman.add(uji);
    const bukit = (x, z) => { const g = new THREE.Group(); studio.add(g); g.position.set(x, 0, z); return g; };
    // satu perosotan besar untuk penjelasan
    const A = bukit(0, 0), tA = talang(A, [[-3.6, 3.3, 0], [-2.7, 3.2, 0], [-1.2, 2.0, 0], [0.6, 0.75, 0], [2.2, 0.25, 0], [3.3, 0.2, 0]], 0.55, TEAL); rod(A, '#F2A93B', [-3.3, 0, -0.2], [-3.3, 3.2, -0.2], 0.1); rod(A, '#F2A93B', [-1.0, 0, -0.2], [-1.0, 1.8, -0.2], 0.1); box(A, '#6CC5EE', 3.5, 0.02, 0, 1.3, 0.3, 1.5, 0.05); const pA = peluncur(ORANGE); A.add(pA); floating(A); const meter = new THREE.Group(); A.add(meter); box(meter, '#F7C65B', -4.05, 1.65, 0.3, 0.32, 3.3, 0.1, 0.03); for (let i = 0; i <= 8; i++) box(meter, INK, -3.98, i * 0.4 + 0.05, 0.37, 0.18, 0.04, 0.02, 0.01, 0); floating(meter); const sp = speedo(), aman = floating(label(new THREE.Group(), 'AMAN', 2.3, GREEN, '#FFFFFF', 0.95)), nama = floating(label(new THREE.Group(), 'SLIDE TESTER', 4.2, ORANGE, '#FFFFFF', 1.0)), hit = hitungan(); studio.add(sp, aman, nama, hit);
    // dua perosotan kembar: kurang air dan kebanyakan air
    const kembar = [0, 1].map((i) => { const g = bukit(i ? 2.25 : -2.25, 0), tl = talang(g, [[-1.75, 2.9, 0], [-1.25, 2.8, 0], [-0.45, 1.8, 0], [0.45, 0.8, 0], [1.15, 0.5, 0], [1.7, 0.62, 0]], 0.42, i ? '#C96FB5' : '#8A8496', { air: '#6CC5EE', lebar: i ? 0.95 : 0.2 }); rod(g, '#F2A93B', [-1.5, 0, -0.15], [-1.5, 2.8, -0.15], 0.08); rod(g, '#F2A93B', [0.4, 0, -0.15], [0.4, 0.8, -0.15], 0.08); const p = peluncur(i ? RED : '#4DA3D9'); g.add(p); const l = label(g, i ? 'KEBANYAKAN' : 'KURANG AIR', 2.7, i ? '#C96FB5' : '#8A8496', '#FFFFFF', 0.62); l.position.set(0, -0.5, 0.5); floating(g); return { g, tl, p }; });
    const intro = {
      gitu: actor('gitu', { at: [-1.7, 1.6, 0.2], start: { head: [-0.1, 0.35, 0] }, moves: [[SPLASH, P.sorak, 14, 0.62], [S.kerja + 0.5, P.tunjukL, 12, 0.7], [S.takut, 'diam', 10, 0.8], [S.kaget, 'kaget', 15, 0.6, 0.1]], hops: [SPLASH + 0.05], turns: [[S.kaget - 0.05, 0.05, 13]], exprs: [[0, 'curious'], [SPLASH, 'surprised'], [S.kerja, 'happy'], [S.takut + 0.5, 'surprised']], blinks: [2.6] }),
      tara: actor('tara', { at: [2.0, 1.4, -0.3], phase: 0.8, looks: [[S.takut - 0.2, [0, -0.2, 0]]], blinks: every(1.1, 2.4, 5) }),
    };
    const jelas = actor('gitu', { at: [0, 1.6, 0], scale: 0.72, moves: [[S.ada, P.sorak, 13, 0.65], [S.cek, P.kiri, 12, 0.7], [S.cek + 1.1, P.atas, 12, 0.7], [S.cek + 2.0, P.angkat, 12, 0.7], [S.pas, P.atas, 12, 0.7], [S.seret, P.tunjukR, 12, 0.7], [S.cepat, P.tunjukL, 12, 0.7], [S.cepat + 0.9, 'kaget', 14, 0.62], [S.tahu - 0.1, P.bisik, 10, 0.8], [S.ribu, P.atas, 12, 0.7], [E.ribu - 0.6, 'kaget', 14, 0.62]], exprs: [[0, 'happy'], [S.cek, 'curious'], [S.cek + 1.9, 'happy'], [S.pas, 'curious'], [S.seret, 'confused'], [S.cepat + 0.7, 'panic'], [S.tahu - 0.1, 'curious'], [S.ribu, 'happy'], [E.ribu - 0.6, 'surprised']], blinks: every(S.ada + 0.9, 2.6, 10) });
    const CIUT = { hands: { left: [0.4, 3.6, 1.0], right: [-0.4, 3.5, 1.05] }, poles: { left: [1, -0.3, 0], right: [-1, -0.3, 0] }, head: [0.35, 0, 0], lean: 0.06 };
    const outro = {
      gitu: actor('gitu', { at: [-2.0, 0.15, 0.1], start: P.angkat, moves: [[S.berani, P.sorak, 13, 0.62], [S.berani + 1.2, CIUT, 11, 0.8], [S.nunggu + 0.4, { ...CIUT, head: [0.05, 0.4, 0] }, 11, 0.8], [S.tawa, P.angkat, 12, 0.66]], exprs: [[0, 'happy'], [S.berani, 'laughing'], [S.berani + 1.2, 'panic'], [S.nunggu + 0.5, 'surprised'], [S.tawa, 'laughing'], [S.hal - 0.05, 'happy'], [E.hal + 0.15, 'laughing']], blinks: every(TO_END + 0.5, 2.1, 6) }),
      tara: actor('tara', { at: [1.05, -0.5, -0.35], phase: 0.8, looks: [[S.nunggu - 0.3, [0, -0.2, 0]], [S.tawa, [0, 0, 0]]], blinks: every(TO_END + 0.8, 2.4, 7) }),
      mas: actor('mas', { at: [2.9, -1.9, -0.45], phase: 1.7, looks: [[S.berani + 1.6, [0, -0.2, 0.1]]], exprs: [[0, 'happy'], [S.berani + 1.6, 'confused']], blinks: every(TO_END + 1.2, 2.7, 6) }),
      kakak: actor('kakak', { at: [4.3, -3.2, -0.5], phase: 2.6, exprs: [[0, 'happy'], [S.berani + 1.8, 'confused']], blinks: every(TO_END + 1.5, 2.5, 6) }),
    };
    const SKY = new THREE.Color('#BDE7F0'), BIRU = new THREE.Color('#E3F1F7'), hide = () => { uji.visible = false; [A, sp, aman, nama, hit, ...kembar.map((k) => k.g)].forEach((o) => { o.visible = false; }); };
    return {
      cues: { TO_STUDIO, TO_AIR, TO_RIBU, TO_END, SPLASH },
      scenes: [
        { from: 0, set: taman, bg: SKY, cast: intro, update(t) { hide(); const { tl, cip } = taman.userData; tl.alir(t, 0.35); uji.visible = t < SPLASH + 0.12; const u = clamp(t / SPLASH); taruh(uji, tl, mix(0.04, 1, 0.6 * u + 0.4 * u * u), 1.75); cip.forEach((c, i) => { const v = t - SPLASH, a = i / 10 * Math.PI * 2; c.visible = v > 0 && v < 0.8; c.position.set(3.9 + (0.4 + 1.9 * v) * Math.cos(a), 0.4 + (4.2 + 1.8 * rand(i)) * v - 7.5 * v * v, -3.3 + (0.4 + 1.2 * v) * Math.sin(a)); c.visible = c.visible && c.position.y > 0.1; }); } },
        { from: TO_STUDIO, set: studio, bg: BIRU, cast: { gitu: jelas }, update(t) { hide(); const c = t > S.cek - 0.1, s = pop(TO_STUDIO + 0.05, t); place(A, 0.98 * s); A.position.set(0.25, c ? mix(6.1, 6.0, smooth(S.cek - 0.1, S.cek + 0.2, t)) : 6.1, 0); tA.alir(t, 0.5); const T = 1.5, u = ((t - TO_STUDIO) % T) / T; taruh(pA, tA, 0.06 + 0.93 * (0.35 * u + 0.65 * u * u), 1.15 * (u < 0.06 ? u / 0.06 : 1)); place(nama, c ? 1 - smooth(S.cek - 0.35, S.cek - 0.1, t) : pop(S.ada + 0.9, t)); nama.position.set(1.7, 9.4, 0.4); meter.visible = c; meter.scale.y = Math.max(0.01, smooth(S.cek + 0.1, S.cek + 0.5, t)); if (c) { place(sp, pop(S.cek + 0.9, t)); sp.position.set(2.35, 9.35, 0.3); sp.userData.draw({ k: Math.round(40 * (0.12 + 0.6 * u * (u < 0.92 ? 1 : (1 - u) / 0.08) + 0.03 * Math.sin(t * 30))) / 40 }); place(aman, pop(S.cek + 2.0, t)); aman.position.set(-0.9, 9.7, 0.4); aman.rotation.z = -0.06; } } },
        { from: TO_AIR, set: studio, wipe: false, bg: BIRU, cast: { gitu: jelas }, update(t) { hide(); const up = 9 * smooth(S.tahu - 0.2, S.tahu + 0.25, t); kembar.forEach(({ g, tl, p }, i) => { place(g, 1.08 * pop(TO_AIR + 0.05 + 0.15 * i, t)); g.position.y = 6.75 + up; tl.alir(t, i ? 1.1 : 0.12); const at = i ? S.cepat + 0.3 : S.seret - 0.1, v = t - at; if (i) { const u = clamp(v / 0.62); if (v < 0.62) taruh(p, tl, 0.05 + 0.94 * u * u, 1); else { const w = v - 0.62; p.position.set(1.7 + 2.4 * w, 0.7 + 3.4 * w - 4.2 * w * w, 0); p.rotation.set(0, 0, -2.4 * w); p.scale.setScalar(1); } p.visible = v < 1.45; } else taruh(p, tl, 0.05 + 0.13 * smooth(0.05, 0.3, v) + 0.1 * smooth(0.4, 0.62, v) + 0.06 * smooth(0.75, 0.95, v), 1); }); } },
        { from: TO_RIBU, set: studio, wipe: false, bg: BIRU, cast: { gitu: jelas }, update(t) { hide(); place(A, 0.86 * pop(TO_RIBU + 0.05, t)); A.position.set(0.25, 5.9, 0); meter.visible = false; tA.alir(t, 0.9); const u = ((t - TO_RIBU) % 0.6) / 0.6; taruh(pA, tA, 0.06 + 0.93 * u, 1.15); place(hit, 0.92 * pop(TO_RIBU + 0.2, t)); hit.position.set(1.0, 9.75, 0); const k = clamp((t - S.ribu - 0.4) / 1.9); hit.userData.draw({ n: Math.round(5000 * k * k / 25) * 25 }); } },
        { from: TO_END, set: puncak, bg: SKY, cast: outro, update(t) { hide(); puncak.userData.tl.alir(t, 0.5); } , after(t) { if (t > S.berani + 1.3 && t < S.tawa) models.gitu.position.x += 0.025 * Math.sin(t * 42); } },
      ],
      shots: [['potong', 0], [0, 0.3, 6.2, 17.4], [SPLASH + 0.2, 0.2, 6.0, 16.6], [E.kerja, 0, 6.0, 15.8], [E.takut, 0, 5.9, 15.4], [S.kaget + 0.35, -1.7, 5.5, 8.8], [TO_STUDIO, -1.7, 5.6, 8.0],
        ['potong', TO_STUDIO], [TO_STUDIO, 0, 6.5, 18.8], [TO_AIR, 0, 6.5, 17.8], ['potong', TO_AIR], [TO_AIR, 0, 6.5, 18.8], [S.tahu - 0.15, 0, 6.5, 18], [S.tahu + 0.25, 0, 4.0, 8.4], [TO_RIBU, 0, 4.0, 8.0], ['potong', TO_RIBU], [TO_RIBU, 0, 6.5, 18.8], [TO_END, 0, 6.5, 17.6],
        ['potong', TO_END], [TO_END, -0.8, 5.4, 13.6], [S.berani + 1.1, -0.8, 5.4, 13], [S.berani + 1.7, -0.3, 4.6, 16], [S.nunggu, 0.2, 5.0, 17], [S.tawa, 0.2, 5.4, 17], [S.hal + 0.1, 0, 7.6, 19.5], [DURATION, 0, 7.7, 19.9]],
      overlay(t) {
        stamp('BYUUUR!', 760, 1240, 130, show(SPLASH, S.kerja + 0.3, t), '#4DA3D9', -0.08); stamp('BENERAN ADA', W / 2, 1610, 120, show(S.ada + 0.5, S.cek - 0.1, t), GREEN); stamp('SERET...', W / 2, 1610, 140, show(S.seret + 0.4, S.cepat, t), '#8A8496'); stamp('WUUUS!', W / 2, 1610, 160, show(S.cepat + 0.6, S.tahu - 0.2, t), RED); stamp('± 5.000 KALI', W / 2, 1610, 126, show(E.ribu - 0.5, TO_END - 0.1, t), ORANGE);
        if (t >= TO_STUDIO && t < TO_END) note([t < TO_RIBU ? 'Sumber: NHPR, Travelers Today' : 'Sumber: Dnevnik.hr'], W / 2, 1765, t > S.tahu - 0.1 && t < S.ribu - 0.3 ? 0 : 1);
      },
    };
  },
});
