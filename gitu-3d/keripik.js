// Episode "Kok bungkus keripik isinya banyak angin?".
import * as THREE from 'three';
import { mesh, toon, hull } from './gitu.js';
import { box, board, text } from './toko.js';
import { buildWarung } from './warung.js';
import { INK, RED, ORANGE, TEAL, GREEN, W, stamp, note, show } from './alat.js';
import { direct, label, P, V, ball, rod, lathe, place, every, rand, floating, jatuh, buildPanggung, mix, pop, smooth, clamp } from './episode.js';
export { canvas, W, H, FPS, sampleRate } from './episode.js';

const LINES = [
  ['asyik', 'gitu', 0.6, 'Asyik, *keripik jumbo!*', { baca: 'Girang', blok: 1 }],
  ['isi', 'gitu', 1.1, 'Lho... *isinya cuma segini?*', { baca: 'Kecewa, bingung' }],
  ['angin', 'tara', 0.5, 'Kamu beli *angin.*', { baca: 'Datar' }],
  ['kaget', 'gitu', 0.4, '', { tag: 'gasp' }], ['kokgitu', 'gitu', 0.05, '*Kok gitu?!*', { baca: 'Frasa khas, paling ekspresif' }],
  ['bukan', 'gitu', 0.9, 'Itu bukan *angin biasa.*', { baca: 'Sok misterius', blok: 2 }],
  ['nitro', 'gitu', 0.4, 'Isinya umumnya *gas nitrogen.*', { baca: 'Istilah penting, jelas' }],
  ['tengik', 'gitu', 0.6, 'Soalnya, *oksigen* bikin minyak|di keripik cepat *tengik.*', { baca: 'Menjelaskan. "Tengik" agak jijik' }],
  ['usir', 'gitu', 0.5, 'Jadi, oksigennya *diusir,*|diganti nitrogen.', { baca: 'Tegas' }],
  ['bantal', 'gitu', 0.7, 'Gasnya juga jadi *bantal,*|biar keripiknya nggak remuk.', { baca: 'Semangat' }],
  ['tahu', 'gitu', 1.1, 'Tapi, *tahu nggak?*', { tag: 'whispers', baca: 'Berbisik', blok: 3 }],
  ['pesawat', 'gitu', 0.5, 'Di *pesawat,* bungkusnya|bisa makin *menggembung!*', { tag: 'surprised', baca: 'Heran' }],
  ['tekanan', 'gitu', 0.5, 'Soalnya, tekanan udara di kabin|*lebih rendah* daripada di darat.', { baca: 'Menjelaskan, pelan' }],
  ['makan', 'gitu', 1.0, 'Berarti makan keripiknya *di pesawat,*|biar makin banyak!', { baca: 'Yakin, merasa pintar', blok: 4 }],
  ['nambah', 'tara', 0.5, 'Yang nambah *anginnya.*', { baca: 'Datar' }],
  ['tawa', 'gitu', 0.8, '', { tag: 'laugh' }], ['hal', 'gitu', 0.15, 'Hal biasa, *ternyata luar biasa.*', { baca: 'Hangat, penutup' }],
];
const PW = 1.5, PH = 2.1; // setengah lebar dan setengah tinggi bungkus
/** Kerutan dan tebal bungkus di titik (u, v) -1..1; tepi atas dan bawah pipih seperti disegel. */
function tebal(u, v) { const e = Math.max(0, 1 - Math.abs(v) ** 5), s = Math.sqrt(Math.max(0, 1 - Math.abs(u) ** 3.2)); return 0.75 * Math.pow(e, 0.6) * s * (1 + 0.035 * Math.sin(u * 21) * Math.abs(v) ** 3); }
const kulit = (u, v, side, up = 0) => { const seal = clamp((Math.abs(v) - 0.88) / 0.12), pinch = 1 - 0.09 * (1 - Math.abs(v) ** 6); return [u * PW * pinch, v * PH + (seal > 0.9 ? 0.05 * Math.sign(v) * (Math.round(u * 13) % 2) : 0), side * (tebal(u, v) + 0.03 + up)]; };
function lembar(side, from = -1, to = 1, up = 0, uw = 1) {
  const N = 44, M = 56, pos = [], uv = [], idx = []; for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) { const u = (i / N * 2 - 1) * uw, v = from + (to - from) * j / M; pos.push(...kulit(u, v, side, up)); uv.push(side > 0 ? i / N : 1 - i / N, j / M); if (i && j) { const a = (j - 1) * (N + 1) + i - 1, b = a + 1, c = a + N + 1, d = c + 1; idx.push(...(side > 0 ? [a, b, d, a, d, c] : [a, d, b, a, c, d])); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
function merek() { const cv = document.createElement('canvas'); cv.width = 900; cv.height = 1000; const c = cv.getContext('2d'); c.fillStyle = '#FFE27A'; c.beginPath(); c.ellipse(450, 330, 400, 215, 0, 0, 7); c.fill(); c.lineWidth = 16; c.strokeStyle = INK; c.stroke(); text(c, 'KRIUK!', 450, 340, 165, RED); text(c, 'KERIPIK KENTANG', 450, 655, 80, '#FFFFFF'); text(c, 'rasa penasaran', 450, 765, 76, '#FFE27A', 'center', 700); const map = new THREE.CanvasTexture(cv); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8; return map; }
const CETAK = merek();
/** Bungkus bantal. belah = hanya sisi belakang, supaya isinya terlihat. userData.kembung(k): 0 kempis, 1 biasa, >1 menggembung. */
function bungkus({ belah = false, color = RED, buka = false } = {}) {
  const o = new THREE.Group(), kantong = new THREE.Group(); o.add(kantong); mesh(lembar(-1), belah ? toon('#E3E8EA', LINE_) : toon(color, LINE_), kantong);
  if (belah) { const back = kantong.children[0]; back.material = back.material.clone(); back.material.side = THREE.DoubleSide; for (const s of [-1, 1]) { const pts = Array.from({ length: 40 }, (_, i) => V(...kulit(s, -1 + i / 19.5, 1))); mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.07, 8), toon(color, 0.003), kantong); } for (const s of [-1, 1]) box(kantong, color, 0, s * PH * 0.97, 0, PW * 2.02, 0.26, 0.12, 0.04); }
  else { mesh(lembar(1), toon(color, LINE_), kantong); const face = new THREE.Mesh(lembar(1, -0.55, 0.62, 0.012, 0.86), new THREE.MeshToonMaterial({ map: CETAK, transparent: true, gradientMap: toon(color, LINE_).gradientMap })); kantong.add(face); for (const s of [-1, 1]) mesh(lembar(1, s > 0 ? 0.9 : -1, s > 0 ? 1 : -0.9, 0.012), toon('#FFE27A', 0), kantong); }
  if (buka) { const lubang = new THREE.Mesh(new THREE.TorusGeometry(1, 0.05, 8, 48).rotateX(Math.PI / 2), toon('#FFE27A', 0)); lubang.scale.set(PW * 0.93, 1, 0.55); lubang.position.y = PH * 0.8; kantong.add(lubang); }
  o.userData.kembung = (k) => kantong.scale.set(1.05 - 0.05 * Math.min(k, 1.6), 1.03 - 0.03 * Math.min(k, 1.6), mix(0.22, 1, k)); return o;
}
const LINE_ = 0.0045;
const CHIP = (() => { const g = new THREE.SphereGeometry(1, 28, 12), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)]; p.setXYZ(i, x * 0.44, y * 0.035 + 0.1 * (x * x - z * z), z * 0.36); } g.computeVertexNormals(); return g; })();
function keripik(parent, x, y, z, i, color = '#F9C54E') { const c = new THREE.Group(), m = mesh(CHIP, toon(color, 0.0035).clone(), c); m.material.userData = { line: 0 }; ball(c, '#E59A2C', 0.12, 0.05, 0.1, 0.05, 0.02, 0.05, 0); ball(c, '#E59A2C', -0.15, 0.06, -0.08, 0.04, 0.02, 0.04, 0); c.position.set(x, y, z); c.rotation.set(1.1 + 0.7 * (rand(i) - 0.5), 1.2 * (rand(i, 2) - 0.5), 1.4 * (rand(i, 3) - 0.5)); c.userData.m = m; parent.add(c); return c; }
function molekul(parent, kind) { const o = new THREE.Group(), n = kind === 'N'; for (const s of [-1, 1]) ball(o, n ? '#4DA3D9' : RED, s * 0.13, 0, 0, 0.19, undefined, undefined, 0.003); parent.add(o); return floating(o); }

/** Kabin pesawat: dinding melengkung, dua jendela dengan awan lewat, dan meja lipat. */
function buildKabin() {
  const s = buildPanggung('#7C8AA6'); mesh(new THREE.CylinderGeometry(9, 9, 60, 48, 1, true, Math.PI * 0.75, Math.PI * 0.5).rotateZ(Math.PI / 2), new THREE.MeshBasicMaterial({ visible: false }), s);
  const wall = new THREE.Shape(); wall.moveTo(-14, -1); wall.lineTo(14, -1); wall.lineTo(14, 20); wall.lineTo(-14, 20); const rr = (p, x, y, w, h, r) => { p.moveTo(x - w + r, y - h); p.lineTo(x + w - r, y - h); p.quadraticCurveTo(x + w, y - h, x + w, y - h + r); p.lineTo(x + w, y + h - r); p.quadraticCurveTo(x + w, y + h, x + w - r, y + h); p.lineTo(x - w + r, y + h); p.quadraticCurveTo(x - w, y + h, x - w, y + h - r); p.lineTo(x - w, y - h + r); p.quadraticCurveTo(x - w, y - h, x - w + r, y - h); };
  const XS = [-5.4, 0, 5.4]; for (const x of XS) { const hole = new THREE.Path(); rr(hole, x, 8.8, 1.7, 2.3, 1.25); wall.holes.push(hole); } mesh(new THREE.ExtrudeGeometry(wall, { depth: 0.5, bevelEnabled: true, bevelSize: 0.12, bevelThickness: 0.12, curveSegments: 24 }), toon('#F1F4F7', LINE_), s, V(0, 0, -5));
  for (const x of XS) { const ring = new THREE.Shape(); rr(ring, x, 8.8, 2.0, 2.6, 1.5); const h = new THREE.Path(); rr(h, x, 8.8, 1.72, 2.32, 1.25); ring.holes.push(h); mesh(new THREE.ExtrudeGeometry(ring, { depth: 0.12, bevelEnabled: false, curveSegments: 24 }), toon('#C9D3DE', LINE_), s, V(0, 0, -4.4)); }
  mesh(new THREE.PlaneGeometry(60, 40), new THREE.MeshBasicMaterial({ color: '#8CCBEC' }), s, V(0, 8, -9)); const clouds = Array.from({ length: 7 }, (_, i) => { const c = new THREE.Group(); for (const [x, r] of [[0, 0.9], [0.9, 0.65], [-0.9, 0.6]]) ball(c, '#FFFFFF', x, 0, 0, r, r * 0.65, 0.3, 0); c.position.set(0, 7.2 + 3.2 * rand(i), -7.5); s.add(c); return floating(c); });
  box(s, '#DDE3EA', 0, 5.05, -3.4, 28, 0.35, 2.0, 0.1); s.userData = { clouds }; return s;
}
const meteran = () => floating(board(new THREE.Group(), 3.7, 2.1, 1100, (c, w, h, { m = 0 }) => { c.fillStyle = '#16302E'; c.fillRect(0, 0, w, h); text(c, 'SETARA KETINGGIAN', w / 2, 120, 82, '#7CF0C0'); text(c, m ? `± ${m.toLocaleString('id-ID')} m` : 'DARAT', w / 2, 375, 210, '#FFFFFF'); }, { frame: '#2D292E' }));

export const { voice, renderAt, DURATION, CUES, LINES: SCRIPT } = await direct({
  lines: LINES,
  beeps: (S, E) => [[S.isi - 0.75, 1800, 0.35, 4200], ...every(S.isi - 0.3, 0.12, 3).map((t) => [t, 3000, 0.05, 2200]), [S.tengik + 2.2, 300, 0.2], [S.usir + 0.35, 700, 1.0, 1600], [E.bantal - 0.55, 120, 0.16], [E.bantal - 0.52, 2400, 0.22, 1500], [E.bantal - 0.55 + 0.34, 180, 0.1], ...every(S.pesawat + 1.2, 0.3, 4).map((t, i) => [t, 340 + i * 60, 0.09]), [E.makan + 0.05, 2900, 0.12, 2000]],
  build({ S, E, DURATION, actor, add, muka, grab, press }) {
    const TO_STUDIO = S.bukan - 0.4, TO_JATUH = S.bantal - 0.35, TO_KABIN = S.pesawat - 0.35, TO_END = S.makan - 0.85, TEAR = S.isi - 0.75, HIT = E.bantal - 0.55;
    const warung = add(buildWarung()), studio = add(buildPanggung()), kabin = add(buildKabin()), pak = add(bungkus()), terbuka = add(bungkus({ buka: true })), sobek = add(new THREE.Group()), satu = add(new THREE.Group()), meter = meteran(); kabin.add(meter); keripik(satu, 0, 0, 0, 1).rotation.set(1.35, 0, 0);
    mesh(lembar(1, 0.8, 1), toon('#FFE27A', LINE_), sobek); mesh(lembar(-1, 0.8, 1), toon('#FFE27A', LINE_), sobek); for (const m of sobek.children) m.position.y = -PH * 0.9; pak.scale.setScalar(0.62); terbuka.scale.setScalar(0.62); sobek.scale.setScalar(0.62);
    const belah = floating(bungkus({ belah: true })), utuh = floating(bungkus()); studio.add(belah, utuh); const chips = Array.from({ length: 16 }, (_, i) => keripik(belah, -0.95 + (i % 5) * 0.47 + 0.1 * rand(i), -1.5 + Math.floor(i / 5) * 0.42, 0.1 + 0.25 * rand(i, 4), i)); floating(belah);
    const N = Array.from({ length: 15 }, () => molekul(belah, 'N')), O = Array.from({ length: 9 }, () => molekul(belah, 'O')), pipa = new THREE.Group(); rod(pipa, '#B9C2C6', [0, 0, 0], [0, 4, 0], 0.24); lathe(pipa, ORANGE, [[0.16, -0.5], [0.24, -0.45], [0.36, 0], [0, 0.02]]); studio.add(floating(pipa));
    // uji jatuh: kiri tanpa gas, kanan penuh gas; bungkus dibelah supaya keripiknya terlihat
    const uji = [0, 1].map((n) => { const g = new THREE.Group(), b = bungkus({ belah: true, color: n ? TEAL : '#A9B5B3' }), beban = new THREE.Group(); g.position.set(n ? 2.45 : -2.45, 0, 0); studio.add(g); b.rotation.x = -0.16; g.add(b); box(beban, '#6B6570', 0, 0.55, 0, 2.7, 1.1, 1.4, 0.12); const l = label(beban, 'BERAT', 1.8, '#FFE27A', INK, 0.7); l.position.set(0, 0.55, 0.78); g.add(beban); const isi = Array.from({ length: 9 }, (_, i) => keripik(b, -0.85 + (i % 4) * 0.56, -1.45 + Math.floor(i / 4) * 0.46, 0.12 + 0.2 * rand(i, 4), i + 20)), remah = Array.from({ length: 16 }, (_, i) => { const r = mesh(new THREE.TetrahedronGeometry(0.17), toon('#F9C54E', 0.003), b, V(-1.1 + 2.2 * rand(i, 5), -1.75 + 0.35 * rand(i, 6), 0.15 + 0.3 * rand(i, 7))); r.rotation.set(i, i * 2, i * 3); r.scale.set(1, 0.4, 0.8); return r; }); const papan = box(g, '#8F5A2E', 0, -PH * 1.03 - 0.12, 0, 3.7, 0.24, 1.8, 0.08); const tag = label(g, n ? 'PENUH GAS' : 'TANPA GAS', 2.8, n ? TEAL : '#A9B5B3', '#FFFFFF', 0.7); tag.position.set(0, -PH - 0.62, 0.95); floating(g); return { g, b, beban, isi, remah, papan }; });
    const pegang = { hands: { left: [0.85, 3.15, 1.35], right: [-0.85, 3.15, 1.35] }, poles: { left: [1, -0.3, 0], right: [-1, -0.3, 0] }, head: [0.12, 0, 0] };
    const intro = {
      tara: actor('tara', { at: [2.6, 1.0, -0.3], phase: 0.8, looks: [[S.angin - 0.2, [0.05, -0.2, 0]]], blinks: every(1.1, 2.4, 6) }),
      gitu: actor('gitu', { at: [-1.7, 1.3, 0.2], start: pegang, turns: [[S.kaget - 0.05, 0.05, 13]], moves: [[TEAR - 0.3, { ...pegang, hands: { left: [0.55, 3.75, 1.4], right: [-0.55, 3.75, 1.4] }, head: [0.16, 0, 0] }, 11, 0.85], [TEAR, { ...pegang, hands: { left: [0.75, 3.2, 1.35], right: [-1.5, 4.5, 1.0] }, head: [0.05, 0, 0] }, 15, 0.75], [TEAR + 0.55, { ...pegang, hands: { left: [0.7, 3.2, 1.35], right: [-0.75, 3.1, 1.3] }, head: [0.34, 0.03, 0] }, 11, 0.8], [S.isi + 0.45, { ...pegang, hands: { left: [0.7, 3.2, 1.35], right: [-0.35, 4.35, 1.75] }, poles: { left: [1, -0.3, 0], right: [-1, -0.4, 0] }, head: [0.3, 0, 0] }, 13, 0.85], [S.isi + 1.0, { ...pegang, hands: { left: [0.7, 3.2, 1.35], right: [-1.35, 4.75, 1.15] }, poles: { left: [1, -0.3, 0], right: [-0.7, -1, 0] }, head: [0.02, -0.18, 0] }, 11, 0.8], [S.angin + 0.4, { ...pegang, hands: { left: [0.7, 3.1, 1.35], right: [-1.35, 4.6, 1.15] }, poles: { left: [1, -0.3, 0], right: [-0.7, -1, 0] }, head: [0, 0.3, 0] }, 11, 0.8], [S.kaget, { ...pegang, hands: { left: [1.6, 2.6, 0.8], right: [-1.5, 3.7, 0.9] }, head: [-0.06, 0, 0] }, 15, 0.6]], hops: [S.asyik + 0.1], exprs: [[0, 'happy'], [TEAR + 0.6, 'curious'], [S.isi - 0.1, 'confused'], [S.angin + 0.5, 'surprised']], blinks: every(1.6, 2.4, 5) }),
    };
    const jelas = actor('gitu', { at: [0, 1.7, 0], scale: 0.72, moves: [[S.bukan, P.angkat, 12, 0.7], [S.nitro, P.atas, 12, 0.7], [S.tengik, P.kiri, 12, 0.7], [S.tengik + 2, 'kaget', 14, 0.62], [S.usir, P.sorak, 13, 0.65], [S.bantal, P.angkat, 12, 0.7], [HIT, 'kaget', 16, 0.6], [S.tahu - 0.1, P.bisik, 10, 0.8]], hops: [HIT + 0.02], exprs: [[0, 'curious'], [S.nitro, 'happy'], [S.tengik, 'curious'], [S.tengik + 2, 'panic'], [S.usir, 'happy'], [HIT - 0.1, 'surprised'], [S.tahu - 0.1, 'curious']], blinks: every(S.bukan + 0.9, 2.6, 11) });
    const terbang = actor('gitu', { at: [0, 1.7, 0], scale: 0.72, moves: [[S.pesawat, P.atas, 12, 0.7], [S.pesawat + 1.5, 'kaget', 14, 0.62], [S.tekanan, P.angkat, 12, 0.7], [S.tekanan + 1.6, 'eureka', 13, 0.65]], exprs: [[0, 'curious'], [S.pesawat + 1.4, 'surprised'], [S.tekanan, 'curious'], [S.tekanan + 1.6, 'happy']], blinks: every(S.pesawat + 1, 2.5, 5) });
    const gigit = { ...pegang, hands: { left: [0.75, 3.05, 1.3], right: [-0.62, 4.5, 1.5] }, poles: { left: [1, -0.3, 0], right: [-1, -0.8, 0] }, head: [0.02, 0, 0] };
    const outro = {
      tara: actor('tara', { at: [2.4, 1.0, -0.3], phase: 0.8, looks: [[S.nambah - 0.3, [0.05, -0.25, 0]], [S.tawa, [0, 0, 0]]], blinks: every(TO_END + 0.7, 2.4, 7) }),
      gitu: actor('gitu', { at: [-1.7, 1.3, 0.2], start: { ...pegang, hands: { left: [0.75, 3.05, 1.3], right: [-1.3, 4.7, 1.0] }, poles: { left: [1, -0.3, 0], right: [-0.7, -1, 0] }, head: [-0.05, 0, 0] }, moves: [[E.makan - 0.25, gigit, 12, 0.8], [S.nambah + 0.4, { ...gigit, hands: { left: [0.75, 3.05, 1.3], right: [-1.15, 3.6, 1.2] }, head: [0.3, 0.1, 0] }, 11, 0.75], [S.tawa, { ...gigit, hands: { left: [0.95, 3.0, 1.2], right: [-1.25, 3.3, 1.0] }, head: [-0.05, 0, 0] }, 11, 0.7]], exprs: [[0, 'happy'], [S.nambah + 0.3, 'confused'], [S.tawa, 'laughing'], [S.hal - 0.05, 'happy'], [E.hal + 0.15, 'laughing']], blinks: every(TO_END + 0.5, 2.1, 6) }),
    };
    const SKY = new THREE.Color('#BDE7F0'), WALL = new THREE.Color('#F6D9B0'), CABIN = new THREE.Color('#DCE6EE'), hide = () => { for (const o of [pak, terbuka, sobek, satu]) o.visible = false; };
    const melayang = (m, i, t, k, x0 = 1.05, y0 = -0.3, y1 = 1.55) => m.position.set(x0 * Math.sin(t * (0.5 + 0.35 * rand(i)) + i * 2.1), mix(y0, y1, 0.5 + 0.5 * Math.sin(t * (0.45 + 0.4 * rand(i, 2)) + i * 1.3)), 0.35 + 0.15 * Math.sin(t + i) + k);
    const bad = new THREE.Color('#A58B3F'), good = new THREE.Color('#F9C54E');
    return {
      cues: { TO_STUDIO, TO_JATUH, TO_KABIN, TO_END, TEAR, HIT },
      scenes: [
        { from: 0, set: warung, bg: SKY, cast: intro, update() { hide(); },
          after(t) { const torn = t >= TEAR, b = torn ? terbuka : pak; b.visible = true; b.userData.kembung(torn ? mix(1, 0.72, smooth(TEAR, TEAR + 0.4, t)) : 1); // kedua tangan menempel di sisi bungkus
            const g = V(0, 0), c = muka('gitu', 0, 0, 0); const body = t < TEAR ? 1 : 0; g.set(-1.7 + 0.32, 3.55 + 0.05 * Math.sin(t * 2), 2.75); const hop = c.y - 5.75; g.y += 0.8 * clamp(hop); const low = smooth(S.kaget - 0.05, S.kaget + 0.25, t); b.position.copy(g); b.rotation.set(mix(0, 0.5, smooth(TEAR + 0.4, TEAR + 0.8, t)) * (1 - smooth(S.angin + 0.2, S.angin + 0.6, t)), 0.15, 0); b.updateMatrixWorld(true);
            const at = (x, y, z) => b.localToWorld(V(x, y, z)), turun = low > 0.02 && (() => { grab('gitu', 'L', b, { bentuk: 'genggam:0.14:0.5', at: [PW * 0.9, 0.3, 0], rot: [0, 0.1, -0.06], balik: true }); b.position.lerpVectors(g, b.position.clone(), low); b.updateMatrixWorld(true); return true; })(), atas = smooth(TEAR - 0.35, TEAR - 0.1, t) * (1 - smooth(TEAR, TEAR + 0.1, t)); if (!turun) press('gitu', 'L', at(PW * 0.94, mix(-0.1, PH * 0.72, atas), 0), { bentuk: 'cekung', telapak: [-1, 0, -0.1], jari: [-0.1, 0.35, 0.9] });
            if (!torn || (t > TEAR + 0.75 && t < S.isi + 0.4)) press('gitu', 'R', at(-PW * 0.94, mix(-0.1, PH * 0.72, atas), 0), { bentuk: 'cekung', telapak: [1, 0, -0.1], jari: [0.1, 0.35, 0.9], k: torn ? smooth(TEAR + 0.75, TEAR + 1.0, t) * (1 - smooth(S.isi + 0.2, S.isi + 0.4, t)) : 1 });
            else if (t < TEAR + 0.75) { grab('gitu', 'R', sobek, { bentuk: 'jepit:0.08', at: [-0.95, 0, 0], rot: [0, 0.15, 0.25] }); sobek.scale.setScalar(0.62 * (1 - smooth(TEAR + 0.55, TEAR + 0.75, t)) + 0.001); }
            else if (t > S.isi + 0.75 && t < S.kaget + 0.1) grab('gitu', 'R', satu, { bentuk: 'jepit:0.08', at: [-0.36, 0, 0], rot: [0, 0.1, 0.2] }); } },
        { from: TO_STUDIO, set: studio, bg: WALL, cast: { gitu: jelas }, update(t) { hide(); uji.forEach((u) => { u.g.visible = false; }); const X = smooth(S.nitro - 0.25, S.nitro + 0.1, t), y = 8.55 + 0.06 * Math.sin(t * 2);
            utuh.visible = X < 1; utuh.position.set(0, y, 0.4); utuh.scale.setScalar(1.12 * pop(TO_STUDIO + 0.05, t)); utuh.rotation.y = X * Math.PI / 2; belah.visible = X >= 1; belah.position.set(0, y, 0); belah.scale.setScalar(1.12 * (t < S.usir - 0.12 ? 1 : pop(S.usir - 0.25, t))); // bungkus baru, keripiknya masih segar
            utuh.visible = !belah.visible;
            const gas = smooth(S.nitro + 0.1, S.nitro + 0.5, t) * (1 - smooth(S.tengik - 0.25, S.tengik + 0.05, t)), oks = smooth(S.tengik + 0.1, S.tengik + 0.5, t), out = smooth(S.usir + 0.4, S.usir + 1.5, t), isiN = Math.max(gas, out);
            N.forEach((m, i) => { const k = clamp(isiN * 1.8 - 0.8 * i / 15); m.visible = k > 0.02; m.scale.setScalar(Math.max(0.01, k)); melayang(m, i, t, 0); if (t > S.usir && k < 1) m.position.lerp(V(0, 1.9, 0.35), 1 - k); m.rotation.set(t * 0.7 + i, t * 0.5, i); });
            O.forEach((m, i) => { m.visible = oks > 0.02 && out < 0.98; m.scale.setScalar(Math.max(0.01, oks)); melayang(m, i + 30, t, 0, 1.0, -0.9, 1.2); const q = clamp(out * 1.7 - 0.7 * i / 9), side = i % 2 ? 1 : -1; m.position.lerp(V(side * 0.75, 1.8, 0.5), smooth(0, 0.45, q)); if (q > 0.45) { const v = (q - 0.45) / 0.55; m.position.x += side * 3.6 * v; m.position.y += 1.3 * v; } m.rotation.set(t, t * 0.8 + i, 0); });
            const stale = smooth(S.tengik + 1.6, S.tengik + 2.6, t) * (t < S.usir - 0.12 ? 1 : 0); chips.forEach((c) => c.userData.m.material.color.copy(good).lerp(bad, stale));
            const blow = smooth(S.usir - 0.1, S.usir + 0.3, t) * (1 - smooth(E.usir, E.usir + 0.4, t)); pipa.visible = blow > 0.01; pipa.position.set(0, mix(17, y + 2.75, blow), 0.45); } },
        { from: TO_JATUH, set: studio, wipe: false, bg: WALL, cast: { gitu: jelas }, update(t) { hide(); belah.visible = utuh.visible = pipa.visible = false; const up = 9 * smooth(S.tahu - 0.2, S.tahu + 0.25, t); uji.forEach(({ g, b, beban, isi, remah }, n) => { const s = 0.86 * pop(TO_JATUH + 0.05 + 0.08 * n, t), T = t - HIT; g.visible = true; g.scale.setScalar(Math.max(0.01, s)); g.position.y = 8.1 + up;
              // beban menekan: yang kempis remuk, yang bergas tertekan sesaat lalu memantul
              const h0 = 3.1, G = 42, fall = Math.sqrt(2 * h0 / G), u = T + fall, squash = T < 0 ? 0 : n ? 0.3 * Math.exp(-4.5 * T) * Math.cos(17 * T) + 0.1 * (1 - Math.exp(-6 * T)) : 0.62 * (1 - Math.exp(-14 * T));
              b.userData.kembung(n ? 1.1 + 0.5 * Math.max(0, squash) : 0.35); b.scale.set(1 + 0.12 * Math.max(0, squash), 1 - squash, 1); b.position.y = -PH * (squash) * 1.0; const top = -PH + 2 * PH * 1.03 * (1 - squash); beban.position.y = u < 0 ? top + h0 : T < 0 ? top + h0 - G * u * u / 2 : top; const crack = !n && T > 0.03; isi.forEach((c, i) => { c.visible = !crack; const j = T > 0 ? 0.12 * Math.exp(-4 * T) * Math.sin(20 * T + i) : 0; c.position.y = -1.45 + Math.floor(i / 4) * 0.46 + (n ? Math.abs(j) : 0); }); remah.forEach((r, i) => { r.visible = crack; const v = 2.2 + 2 * rand(i, 9), y = v * T - 14 * T * T; r.position.y = -1.8 + 0.5 * rand(i, 6) + Math.max(0, y); }); }); } },
        { from: TO_KABIN, set: kabin, bg: CABIN, cast: { gitu: terbang }, update(t) { hide(); const k = smooth(S.pesawat + 0.9, S.pesawat + 2.4, t); pak.visible = true; pak.scale.setScalar(1.05); pak.userData.kembung(mix(0.85, 1.75, k)); pak.position.set(-1.7, 5.2 + PH * 1.05 + 0.03 * Math.sin(t * 23) * k * (1 - smooth(S.pesawat + 2.4, S.pesawat + 3, t)), -1.8 + 0.4); pak.rotation.set(-0.06, 0.95, 0); kabin.userData.clouds.forEach((c, i) => { c.position.x = 12 - ((t * 2.6 + i * 3.6) % 25); }); place(meter, show(S.pesawat + 0.6, TO_END + 1, t)); meter.position.set(2.35, 7.4, -1.6); meter.rotation.y = -0.12; meter.userData.draw({ m: Math.round(20 * k) * 100 }); } },
        { from: TO_END, set: warung, bg: SKY, cast: outro, update() { hide(); }, after(t) { terbuka.visible = satu.visible = true; terbuka.userData.kembung(0.72); terbuka.position.set(-1.05, 3.05 + 0.03 * Math.sin(t * 2), 2.35); terbuka.rotation.set(0.12, 0.15, -0.12); terbuka.updateMatrixWorld(true); press('gitu', 'L', terbuka.localToWorld(V(PW * 0.9, 0, 0)), { bentuk: 'cekung', telapak: [-1, 0, -0.1], jari: [-0.1, 0.35, 0.9] }); grab('gitu', 'R', satu, { bentuk: 'jepit:0.08', at: [-0.36, 0, 0], rot: [0, 0.1, 0.2] }); satu.visible = t < E.makan + 0.12; } },
      ],
      shots: [['potong', 0], [0, 0, 6.0, 16.2], [TEAR - 0.2, -0.6, 5.4, 12.8], [E.isi, -0.7, 5.2, 11.6], [S.angin, 0.2, 5.7, 14.8], [E.angin, 0.2, 5.6, 14.4], [S.kaget + 0.35, -1.7, 5.5, 8.6], [TO_STUDIO, -1.7, 5.6, 7.8],
        ['potong', TO_STUDIO], [TO_STUDIO, 0, 6.5, 19.2], [S.bukan + 0.9, 0, 6.5, 17.6], [TO_JATUH, 0, 6.6, 17.2], ['potong', TO_JATUH], [TO_JATUH, 0, 6.6, 18], [HIT, 0, 6.6, 17.6], [S.tahu - 0.15, 0, 6.5, 17.6], [S.tahu + 0.25, 0, 4.0, 8.4], [E.tahu, 0, 4.0, 8.0],
        ['potong', TO_KABIN], [TO_KABIN, 0, 6.4, 18.6], [S.pesawat + 1, 0, 6.4, 17.6], [TO_END, 0, 6.4, 17.0],
        ['potong', TO_END], [TO_END, 0.1, 6.0, 16.4], [E.makan, -0.2, 5.6, 14], [S.nambah + 0.2, 0.2, 5.7, 14.8], [S.tawa, 0.2, 5.9, 15.4], [S.hal + 0.1, 0.1, 7.6, 19.5], [DURATION, 0.1, 7.7, 19.9]],
      overlay(t) {
        stamp('SREEEK!', W / 2, 1560, 150, show(TEAR, TEAR + 0.6, t), ORANGE, -0.08); stamp('ANGIN?!', W / 2, 1600, 140, show(S.angin + 0.5, S.kaget, t), TEAL);
        stamp('NITROGEN', W / 2, 1610, 140, show(S.nitro + 0.7, S.tengik - 0.1, t), '#4DA3D9'); stamp('OKSIGEN', W / 2, 1610, 140, show(S.tengik + 0.3, S.tengik + 1.7, t), RED); stamp('TENGIK!', W / 2, 1610, 150, show(S.tengik + 2.0, S.usir, t), '#8A7A2E', -0.08); stamp('DIUSIR!', W / 2, 1610, 150, show(S.usir + 0.5, TO_JATUH, t), TEAL); stamp('KREK!', 300, 1080, 120, show(HIT, HIT + 0.8, t), RED, -0.12); stamp('BOING!', 790, 1080, 110, show(HIT + 0.12, HIT + 0.9, t), GREEN, 0.08); stamp('MENGGEMBUNG!', W / 2, 1610, 110, show(S.pesawat + 1.9, S.tekanan, t), ORANGE); stamp('TEKANAN TURUN', W / 2, 1610, 105, show(S.tekanan + 1.0, TO_END - 0.3, t), TEAL);
        if (t >= TO_STUDIO && t < TO_END) note([t < S.tengik ? 'Biru: nitrogen' : t < TO_JATUH ? 'Merah: oksigen. Biru: nitrogen' : t < TO_KABIN ? 'Ilustrasi, bukan uji laboratorium' : 'Tekanan kabin setara ketinggian sekitar 1.800-2.400 m'], W / 2, 1765, t > S.tahu - 0.1 && t < TO_KABIN ? 0 : t < S.nitro ? 0 : 1);
      },
    };
  },
});
