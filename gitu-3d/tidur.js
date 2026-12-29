// Episode "Andai manusia nggak perlu tidur?".
import * as THREE from 'three';
import { mesh, toon } from './gitu.js';
import { box, board, text } from './toko.js';
import { smin, ellipsoidD, polygonize } from './sdf.js';
import { buildOtak as otak } from './otak.js';
import { buildWarung } from './warung.js';
import { mobil } from './mobil.js';
import { kamar, ranjang, jamDinding, sepatu } from './sarana.js';
import { INK, RED, ORANGE, TEAL, GREEN, W, stamp, note, show } from './alat.js';
import { direct, label, P, V, ball, rod, lathe, place, every, rand, floating, buildPanggung, mix, pop, smooth, clamp } from './episode.js';
export { canvas, W, H, FPS, sampleRate } from './episode.js';

const LINES = [
  ['andai', 'gitu', 0.9, 'Andai kita|*nggak perlu tidur!*', { baca: 'Semangat, membayangkan', blok: 1 }],
  ['pr', 'tara', 0.5, 'PR-mu tetap *numpuk.*', { say: 'Pe er-mu tetap numpuk.', baca: 'Datar. "PR" dibaca "pe er"' }],
  ['kaget', 'gitu', 0.4, '', { tag: 'gasp' }], ['kokgitu', 'gitu', 0.05, '*Bentar, bongkar dulu!*', { baca: 'Frasa khas, paling ekspresif' }],
  ['delapan', 'gitu', 0.9, 'Tidur 8 jam sehari itu|*sepertiga hidup* kita.', { say: 'Tidur delapan jam sehari itu sepertiga hidup kita.', baca: 'Mulai menjelaskan', blok: 2 }],
  ['umur', 'gitu', 0.6, 'Kalau umurnya 75, berarti|sekitar *25 tahun di kasur!*', { say: 'Kalau umurnya tujuh puluh lima, berarti sekitar dua puluh lima tahun di kasur!', tag: 'surprised', baca: 'Kaget' }],
  ['buka', 'gitu', 0.7, 'Tanpa tidur, warung buka terus|dan jalan *rame terus.*', { baca: 'Seru' }],
  ['boros', 'gitu', 0.6, 'Listrik sama makanan|juga butuh *lebih banyak.*', { baca: 'Mulai ragu' }],
  ['tahu', 'gitu', 1.0, 'Tapi, *tahu nggak?*', { tag: 'whispers', baca: 'Berbisik', blok: 3 }],
  ['kerja', 'gitu', 0.5, 'Waktu kita tidur,|otak *nggak berhenti kerja!*', { baca: 'Takjub' }],
  ['ingat', 'gitu', 0.6, 'Dia *beresin ingatan* hari itu.', { baca: 'Menjelaskan' }],
  ['sampah', 'gitu', 0.6, 'Diduga, sekalian|*buang sampah* sisa kerja otak.', { baca: 'Pelan, ini masih dugaan' }],
  ['bersih', 'gitu', 1.2, 'Berarti aku tidur buat|*bersih-bersih!*', { baca: 'Bangga', blok: 4 }],
  ['kamar', 'tara', 0.6, '*Kamarmu* belum.', { baca: 'Datar' }],
  ['tawa', 'gitu', 0.8, '', { tag: 'laugh' }], ['hal', 'gitu', 0.15, 'Oke, *kebongkar!*', { baca: 'Hangat, penutup' }],
];
// potongan tiap kalimat dalam rekaman, [dari, sampai] detik
const CUT = {
  andai: [0.00, 2.76], pr: [46.31, 47.56], kaget: [3.74, 3.91], kokgitu: [49.15, 50.51], delapan: [5.69, 9.12],
  umur: [10.45, 15.82], buka: [16.76, 20.78], boros: [21.47, 24.49], tahu: [25.24, 26.60], kerja: [27.27, 29.95],
  ingat: [30.74, 32.57], sampah: [33.43, 36.24], bersih: [37.22, 40.56], kamar: [48.07, 48.95], tawa: [40.76, 40.99],
  hal: [50.91, 52.47],
};
const buku = (c, w = 1.5) => { const o = new THREE.Group(); box(o, c, 0, 0.14, 0, w, 0.28, 1.05, 0.05); box(o, '#FFF6E2', 0.04, 0.14, 0.03, w - 0.04, 0.19, 1.04, 0.02, 0.002); return o; };
/** Kamar Gitu malam hari: ranjang, meja kecil dengan tumpukan PR, dan barang berserakan (userData.berantakan). */
function buildKamar() {
  const s = kamar({ wall: '#BFD3E6', floor: '#B9895C', jendela: [-2.7, 7.6], malam: true }), r = ranjang({ kain: '#FFFFFF' }); r.position.set(-1.6, 0, -2.6); s.add(r); box(s, TEAL, -0.4, 1.45, -2.6, 4.6, 0.5, 3.3, 0.22); box(s, '#FFFFFF', -2.6, 1.5, -2.6, 0.5, 0.52, 3.32, 0.2);
  const m = new THREE.Group(); m.position.set(4.0, 0, -2.5); s.add(m); box(m, '#8F5A2E', 0, 2.3, 0, 2.5, 0.2, 1.8, 0.05); for (const x of [-1.05, 1.05]) for (const z of [-0.7, 0.7]) box(m, '#8F5A2E', x, 1.15, z, 0.18, 2.3, 0.18, 0.03); const tumpuk = Array.from({ length: 9 }, (_, i) => { const b = buku([RED, '#F7C65B', '#4DA3D9', GREEN, '#C96FB5'][i % 5]); b.position.set(0.14 * Math.sin(i * 2.1), 2.4 + i * 0.29, 0); b.rotation.y = 0.25 * Math.sin(i * 1.7); m.add(b); return b; }); const l = label(m, 'PR', 1.0, '#FFFFFF', RED, 0.7); l.position.set(0, 5.45, 0.1);
  const j = jamDinding(0.8); j.position.set(1.0, 8.6, -4.1); s.add(j); j.userData.jam(23.6); const b = new THREE.Group(); s.add(b); const kaus = (c, x, z, a) => { const g = new THREE.Group(); mesh(polygonize((px, py, pz) => smin(ellipsoidD(px, py, pz, 0.75, 0.16 + 0.05 * Math.sin(px * 6 + pz * 4), 0.55), ellipsoidD(Math.abs(px) - 0.72, py, pz + 0.22, 0.34, 0.12, 0.24), 0.12), [-1.2, -0.35, -0.8], [1.2, 0.35, 0.8], 0.05), toon(c), g, V(0, 0.16)); g.position.set(x, 0, z); g.rotation.y = a; b.add(g); }; kaus('#F7C65B', -3.6, 0.9, 0.5); kaus(RED, 0.4, 1.9, -0.7); kaus('#C96FB5', 4.2, 1.0, 0.2); const p1 = sepatu(ORANGE); p1.position.set(-0.5, 0, 0.35); p1.rotation.y = 0.7; const p2 = sepatu(ORANGE); p2.position.set(3.1, 0.35, 2.1); p2.rotation.set(1.5, 0.2, 0.4); b.add(p1, p2); for (let i = 0; i < 4; i++) { const k = buku([GREEN, '#4DA3D9'][i % 2], 1.2); k.position.set([-4.4, -4.1, 1.7, 4.9][i], i === 1 ? 0.29 : 0, [2.1, 2.0, 0.2, 2.2][i]); k.rotation.y = i * 0.8; b.add(k); } s.userData = { b, tumpuk }; return s;
}
/** Jam 24 jam: 8 jam berwarna biru. */
const cakram = () => floating(board(new THREE.Group(), 4.2, 4.2, 900, (c, w, h, { k = 0 }) => { c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, w, h); const x = w / 2, y = h / 2, r = 380, sek = (a, b, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(x, y); c.arc(x, y, r, a - Math.PI / 2, b - Math.PI / 2); c.closePath(); c.fill(); }; sek(0, Math.PI * 2, '#FFE08A'); if (k > 0) sek(0, Math.PI * 2 / 3 * k, '#5C7FD6'); c.strokeStyle = INK; c.lineWidth = 12; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; c.lineWidth = i % 8 ? 6 : 14; c.beginPath(); c.moveTo(x + Math.sin(a) * (r - (i % 8 ? 26 : 48)), y - Math.cos(a) * (r - (i % 8 ? 26 : 48))); c.lineTo(x + Math.sin(a) * r, y - Math.cos(a) * r); c.stroke(); } text(c, 'BANGUN', x - 120, y + 60, 92); text(c, '16 jam', x - 120, y + 145, 64); if (k > 0.8) { text(c, 'TIDUR', x + 190, y - 90, 84, '#FFFFFF'); text(c, '8 jam', x + 190, y - 12, 62, '#FFFFFF'); } }));
/** 75 kotak tahun; 25 di antaranya biru. */
const umur = () => floating(board(new THREE.Group(), 7.6, 3.7, 1500, (c, w, h, { n = 0 }) => { c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, w, h); for (let i = 0; i < 75; i++) { const x = 50 + (i % 15) * 94, y = 40 + Math.floor(i / 15) * 94; c.fillStyle = i < n ? '#5C7FD6' : '#FFE08A'; c.beginPath(); c.roundRect(x, y, 82, 82, 16); c.fill(); } text(c, n ? `${n} tahun tidur` : '75 tahun', w / 2, h - 118, 130, n ? '#3F60B5' : INK); }));
function buildKota() { const s = new THREE.Group(), w = buildWarung(); s.add(w); box(s, '#4A4B55', 0, 0.02, 3.6, 60, 0.12, 4.2, 0.02, 0); for (let i = -8; i <= 8; i++) box(s, '#FFFFFF', i * 2.4, 0.09, 3.6, 1.2, 0.03, 0.16, 0.01, 0); const mb = [['#E8533F', 1], ['#4DA3D9', -1], ['#F7C65B', 1]].map(([c, q], i) => { const m = mobil(c); m.rotation.y = q > 0 ? 0 : Math.PI; s.add(m); return { m, q, i }; }); const l = label(s, 'BUKA 24 JAM', 4.4, RED, '#FFFFFF', 1.0); l.position.set(1.9, 9.2, 0.4); s.userData = { mb, l }; return s; }
function gerigi(r, c) { const o = new THREE.Group(), n = 10, s = new THREE.Shape(); for (let i = 0; i < n * 4; i++) { const a = i / (n * 4) * Math.PI * 2, q = i % 4 < 2 ? r : r * 0.78; s[i ? 'lineTo' : 'moveTo'](q * Math.cos(a), q * Math.sin(a)); } s.closePath(); const h = new THREE.Path(); h.absarc(0, 0, r * 0.3, 0, Math.PI * 2, true); s.holes.push(h); mesh(new THREE.ExtrudeGeometry(s, { depth: 0.18, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02 }), toon(c), o); return floating(o); }
function lemari() { const o = new THREE.Group(); box(o, '#8F5A2E', 0, 0, 0, 3.3, 3.4, 1.2, 0.08); const laci = ['SEKOLAH', 'TEMAN', 'MAIN'].map((n, i) => { const g = new THREE.Group(); g.position.set(0, 1.05 - i * 1.05, 0.15); o.add(g); box(g, '#C98F5A', 0, 0, 0, 2.95, 0.92, 1.1, 0.05); const l = label(g, n, 1.7, '#FFFFFF', INK, 0.5); l.position.set(0, 0.08, 0.6); ball(g, '#F7C65B', 0, -0.32, 0.62, 0.1); return g; }); o.userData = { laci }; return floating(o); }
function sapu() { const o = new THREE.Group(); rod(o, '#B9783F', [0, 0.9, 0], [0, 3.6, 0], 0.09); box(o, RED, 0, 0.85, 0, 0.75, 0.25, 0.35, 0.06); for (let i = 0; i < 9; i++) rod(o, i % 2 ? '#F7C65B' : '#E0A93E', [-0.32 + i * 0.08, 0.75, 0], [-0.52 + i * 0.13, 0, 0], 0.05, 0.035, 0.002); return floating(o); }

export const { voice, renderAt, DURATION, CUES, LINES: SCRIPT } = await direct({
  lines: LINES, vo: 'audio/tidur.wav', cut: CUT,
  beeps: (S, E) => [[0.05, 300, 0.4, 700], [S.delapan + 1.2, 500, 0.5, 900], ...every(S.umur + 0.8, 0.06, 25).map((t, i) => [t, 500 + 20 * i, 0.03]), [S.buka + 0.9, 420, 0.3, 380], [S.buka + 1.9, 380, 0.3, 340], ...every(S.boros + 0.5, 0.25, 6).map((t, i) => [t, 600 + 70 * i, 0.06]), ...every(S.kerja + 0.8, 0.2, 7).map((t) => [t, 260, 0.03]), ...every(S.ingat + 0.4, 0.45, 3).map((t) => [t, 180, 0.07]), ...every(S.sampah + 0.5, 0.4, 4).map((t) => [t, 1500, 0.2, 700])],
  build({ S, E, DURATION, actor, add, press }) {
    const TO_STUDIO = S.delapan - 0.4, TO_KOTA = S.buka - 0.35, TO_BOROS = S.boros - 0.35, TO_OTAK = S.kerja - 0.35, TO_END = S.bersih - 0.95;
    const rumah = add(buildKamar()), studio = add(buildPanggung('#C9C3E0')), kota = add(buildKota()), ck = cakram(), um = umur(), ot = otak(), g1 = gerigi(0.85, '#F7C65B'), g2 = gerigi(0.6, TEAL), lm = lemari(), sp = sapu(); studio.add(ck, um, ot, g1, g2, lm, sp);
    const lampu = Array.from({ length: 6 }, (_, i) => { const o = new THREE.Group(); ball(o, '#FFE27A', 0, 0.35, 0, 0.42); lathe(o, '#8A8496', [[0, -0.35], [0.14, -0.35], [0.2, -0.25], [0.2, 0.02], [0, 0.02]]); studio.add(o); return floating(o); }), piring = Array.from({ length: 6 }, (_, i) => { const o = new THREE.Group(); lathe(o, '#FFFFFF', [[0, 0], [0.35, 0], [0.75, 0.14], [0.75, 0.19], [0.33, 0.07], [0, 0.07]]); mesh(new THREE.SphereGeometry(0.43, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), toon('#FFFDF6'), o, V(0, 0.08, 0)); ball(o, RED, 0.12, 0.5, 0.12, 0.13, 0.06, 0.13); studio.add(o); return floating(o); });
    const kartu = Array.from({ length: 3 }, (_, i) => { const o = label(new THREE.Group(), ['1+1=2', 'HAHA', 'GOL!'][i], 1.35, ['#BDE7F0', '#F9B4CC', '#BFE3A8'][i], INK, 0.85); studio.add(o); return floating(o); }), debu = Array.from({ length: 12 }, (_, i) => { const m = ball(studio, i % 2 ? '#8A8496' : '#A9A3B5', 0, 0, 0, 0.13 + 0.09 * rand(i)); return floating(m); });
    const intro = {
      gitu: actor('gitu', { at: [-1.6, 1.2, 0.2], start: P.sorak, hops: [0.15, 0.7], moves: [[S.andai + 0.4, P.atas, 12, 0.68], [S.pr, 'diam', 10, 0.8], [S.pr + 0.7, 'kaget', 14, 0.62], [S.kaget, 'kaget', 15, 0.6, 0.1]], turns: [[S.kaget - 0.05, 0.05, 13]], looks: [[S.pr + 0.5, [0, 0.35, 0]], [S.kaget, [0, 0, 0]]], exprs: [[0, 'laughing'], [S.andai, 'happy'], [S.pr + 0.6, 'surprised']], blinks: [2.2] }),
      tara: actor('tara', { at: [1.9, 0.9, -0.3], phase: 0.8, looks: [[S.pr - 0.2, [0, 0.25, 0]], [S.kaget, [0, -0.1, 0]]], moves: [[S.pr, P.tunjukL, 12, 0.72], [S.kaget, 'diam', 10, 0.8]], blinks: every(1.1, 2.4, 5) }),
    };
    const jelas = actor('gitu', { at: [0, 1.6, 0], scale: 0.72, moves: [[S.delapan, P.atas, 12, 0.7], [S.umur, P.angkat, 12, 0.7], [E.umur - 0.7, 'kaget', 14, 0.62], [S.boros, P.kiri, 12, 0.7], [S.boros + 1.5, P.angkat, 12, 0.7], [S.tahu - 0.1, P.bisik, 10, 0.8], [S.kerja, P.atas, 12, 0.7], [S.ingat, P.kiri, 12, 0.7], [S.sampah, P.angkat, 12, 0.7]], exprs: [[0, 'curious'], [E.umur - 0.7, 'surprised'], [S.boros, 'curious'], [S.boros + 1.4, 'confused'], [S.tahu - 0.1, 'curious'], [S.kerja + 0.6, 'surprised'], [S.ingat, 'happy']], blinks: every(S.delapan + 0.9, 2.6, 12) });
    const jalan = { gitu: actor('gitu', { at: [-2.6, 1.0, 0.4], moves: [[S.buka, P.sorak, 13, 0.65], [S.buka + 1.4, P.tunjukL, 12, 0.7]], exprs: [[0, 'laughing'], [S.buka, 'happy']], blinks: [S.buka + 1.1, S.buka + 2.8] }) };
    const outro = {
      gitu: actor('gitu', { at: [-1.6, 1.4, 0.2], moves: [[S.bersih, P.sorak, 13, 0.65], [S.kamar + 0.4, 'diam', 10, 0.8], [S.kamar + 0.75, 'kaget', 14, 0.62], [S.tawa, P.angkat, 12, 0.66]], looks: [[S.kamar + 0.5, [0.3, 0.2, 0]], [S.tawa, [0, 0, 0]]], exprs: [[0, 'happy'], [S.kamar + 0.7, 'surprised'], [S.tawa, 'laughing'], [S.hal - 0.05, 'happy'], [E.hal + 0.15, 'laughing']], blinks: every(TO_END + 0.5, 2.1, 6) }),
      tara: actor('tara', { at: [1.9, 1.1, -0.3], phase: 0.8, looks: [[S.kamar - 0.3, [0.22, 0, 0]], [S.tawa, [0, 0, 0]]], blinks: every(TO_END + 0.8, 2.4, 7) }),
    };
    const WALL = new THREE.Color('#BFD3E6'), UNGU = new THREE.Color('#DAD6EE'), MALAM = new THREE.Color('#35406E'), semua = [ck, um, ot, g1, g2, lm, sp, ...lampu, ...piring, ...kartu, ...debu], hide = () => semua.forEach((o) => { o.visible = false; });
    return {
      cues: { TO_STUDIO, TO_KOTA, TO_BOROS, TO_OTAK, TO_END },
      scenes: [
        { from: 0, set: rumah, bg: WALL, cast: intro, update() { rumah.userData.b.visible = false; } },
        { from: TO_STUDIO, set: studio, bg: UNGU, cast: { gitu: jelas }, update(t) { hide(); const g = smooth(S.umur - 0.3, S.umur - 0.05, t); place(ck, pop(TO_STUDIO + 0.05, t) * (1 - g)); ck.position.set(0, 8.2, 0); ck.userData.draw({ k: Math.round(30 * smooth(S.delapan + 1.1, S.delapan + 1.9, t)) / 30 }); place(um, t > S.umur - 0.1 ? pop(S.umur - 0.1, t) : 0); um.position.set(0, 8.1, 0); um.userData.draw({ n: Math.min(25, Math.max(0, Math.floor((t - S.umur - 0.8) / 0.06))) }); } },
        { from: TO_KOTA, set: kota, wipe: false, bg: MALAM, cast: jalan, update(t) { const { mb, l } = kota.userData, u = t - TO_KOTA; l.scale.setScalar(pop(S.buka + 0.2, t) * (1 + 0.03 * Math.sin(t * 9))); mb.forEach(({ m, q, i }) => { const x = q * (((u * 5.2 + i * 6.1) % 19) - 9.5); m.position.set(x, 0.06, q > 0 ? 4.5 : 2.8); m.scale.setScalar(0.85); m.userData.gulir(u * 5.2 / 0.85); }); } },
        { from: TO_BOROS, set: studio, wipe: false, bg: UNGU, cast: { gitu: jelas }, update(t) { hide(); const up = 9 * smooth(S.tahu - 0.2, S.tahu + 0.25, t); lampu.forEach((o, i) => { place(o, 1.35 * pop(TO_BOROS + 0.1 + (i ? 0.75 + i * 0.25 : 0), t)); o.position.set(-3.3 + (i % 3) * 1.25, 9.4 - Math.floor(i / 3) * 1.75 + up, 0); }); piring.forEach((o, i) => { place(o, 1.15 * pop(TO_BOROS + 0.2 + (i ? 0.85 + i * 0.25 : 0), t)); o.position.set(1.4 + (i % 2) * 1.85, 6.6 + Math.floor(i / 2) * 1.2 + up, 0.2 - Math.floor(i / 2) * 0.1); o.rotation.x = 0.25; }); } },
        { from: TO_OTAK, set: studio, wipe: false, bg: UNGU, cast: { gitu: jelas }, update(t) { hide(); const a = 1 - smooth(S.ingat - 0.3, S.ingat - 0.05, t), c = t > S.sampah - 0.2, kecil = c ? pop(S.sampah - 0.2, t) : a * pop(TO_OTAK + 0.05, t); place(ot, 1.3 * kecil * (1 + 0.025 * Math.sin(t * 6))); ot.position.set(c ? -0.6 : -0.5, 8.3, 0); ot.rotation.y = 0.35; if (!c) { place(g1, a * pop(TO_OTAK + 0.25, t)); g1.position.set(2.7, 9.2, 0.6); g1.rotation.z = t * 2; place(g2, a * pop(TO_OTAK + 0.35, t)); g2.position.set(3.15, 7.85, 0.6); g2.rotation.z = -t * 2.8 + 0.2; }
            const b = t > S.ingat - 0.1 ? pop(S.ingat - 0.1, t) * (1 - smooth(S.sampah - 0.45, S.sampah - 0.2, t)) : 0; place(lm, 1.05 * b); lm.position.set(1.4, 8.05, 0); kartu.forEach((k, i) => { const at = S.ingat + 0.4 + i * 0.45, u = smooth(at, at + 0.4, t), laci = lm.userData.laci[i], bk = smooth(at - 0.15, at + 0.15, t) * (1 - smooth(at + 0.45, at + 0.65, t)); laci.position.z = 0.15 + 0.85 * bk; k.visible = b > 0.5 && u < 1; k.scale.setScalar(Math.max(0.01, b * mix(1, 0.6, u))); k.position.set(mix(-2.9, 1.4, u), mix(9.5 - i * 1.35, 9.25 - i * 1.1, u) + 1.1 * Math.sin(Math.PI * u), 1.35 - 0.3 * u); k.rotation.x = -1.1 * smooth(0.6, 1, u); });
            if (c) { const s2 = pop(S.sampah, t), w = (t - S.sampah - 0.5) / 0.4, ay = Math.sin(clamp(w, 0, 99) * Math.PI * 2 * 0.5); place(sp, 0.95 * s2); sp.position.set(2.1 + 0.55 * ay, 6.15, 1.5); sp.rotation.z = -0.25 - 0.28 * ay; debu.forEach((d, i) => { const at = S.sampah + 0.5 + 0.13 * i, u = clamp((t - at) / 0.9), x0 = -1.8 + 3.0 * rand(i, 3); d.visible = u < 1; d.position.set(mix(x0, 4.6 + rand(i, 5), u * u), mix(6.35 + 0.5 * rand(i, 4), 6.1, u) + 0.9 * Math.sin(Math.PI * u), 1.6); d.scale.setScalar(Math.max(0.01, s2)); }); } } },
        { from: TO_END, set: rumah, bg: WALL, cast: outro, update() { rumah.userData.b.visible = true; } },
      ],
      shots: [['potong', 0], [0, -0.8, 5.8, 13.4], [S.andai + 0.8, 0, 6.0, 16], [S.pr + 0.2, 0.5, 5.9, 16], [S.kaget + 0.35, -1.6, 5.5, 8.8], [TO_STUDIO, -1.6, 5.6, 8.0],
        ['potong', TO_STUDIO], [TO_STUDIO, 0, 6.5, 18.6], [TO_KOTA, 0, 6.5, 17.6], ['potong', TO_KOTA], [TO_KOTA, 0, 5.6, 17], [TO_BOROS, 0, 5.8, 18.4], ['potong', TO_BOROS], [TO_BOROS, 0, 6.5, 18.6], [S.tahu - 0.15, 0, 6.5, 17.8], [S.tahu + 0.25, 0, 4.0, 8.4], [TO_OTAK, 0, 4.0, 8.0], ['potong', TO_OTAK], [TO_OTAK, 0, 6.5, 18.6], [TO_END, 0, 6.5, 17.4],
        ['potong', TO_END], [TO_END, -0.2, 6.0, 14.6], [E.bersih, 0, 5.9, 15], [S.kamar + 0.4, 0, 5.4, 17.2], [S.tawa, 0, 5.6, 17], [S.hal + 0.1, 0, 7.6, 19.5], [DURATION, 0, 7.7, 19.9]],
      overlay(t) {
        stamp('SEPERTIGA', W / 2, 1610, 130, show(S.delapan + 1.9, S.umur - 0.1, t), '#3F60B5'); stamp('± 25 TAHUN', W / 2, 1610, 130, show(E.umur - 0.6, TO_KOTA, t), '#3F60B5'); stamp('LEBIH BOROS', W / 2, 1610, 120, show(S.boros + 1.6, S.tahu - 0.2, t), RED); stamp('TETAP KERJA', W / 2, 1610, 120, show(S.kerja + 1.4, S.ingat - 0.1, t), ORANGE); stamp('DIBERESIN', W / 2, 1610, 130, show(S.ingat + 1.0, S.sampah - 0.1, t), TEAL); stamp('MASIH DUGAAN', W / 2, 1610, 104, show(S.sampah + 1.4, TO_END - 0.1, t), GREEN);
        if (t >= TO_STUDIO && t < TO_END) note([t < TO_KOTA ? 'Hitungan sederhana: 75 : 3 = 25' : t < TO_OTAK ? 'Cuma pengandaian, bukan ramalan' : t < S.sampah - 0.2 ? 'Walker & Stickgold, 2004' : 'Penelitian pada tikus, Univ. Rochester'], W / 2, 1765, t > S.tahu - 0.1 && t < S.kerja - 0.3 ? 0 : 1, t >= TO_KOTA && t < TO_BOROS ? '#FFFFFF' : undefined);
      },
    };
  },
});
