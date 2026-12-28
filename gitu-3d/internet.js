// Episode "Andai internet mati seharian?".
import * as THREE from 'three';
import { mesh, toon } from './gitu.js';
import { box, board, text } from './toko.js';
import { buildWarung } from './warung.js';
import { INK, RED, ORANGE, TEAL, GREEN, W, stamp, note, show } from './alat.js';
import { direct, label, P, V, ball, rod, glow, place, every, rand, floating, buildPanggung, clamp, mix, pop, smooth } from './episode.js';
export { canvas, W, H, FPS, sampleRate } from './episode.js';

const LINES = [
  ['beli', 'gitu', 0.5, 'Kerupuknya satu, Bu!|Bayar *pakai QR*, ya.', { tag: 'excited', baca: 'Ceria', blok: 1 }],
  ['muter', 'gitu', 0.8, 'Lho? Kok *muter terus?*', { baca: 'Bingung' }],
  ['mati', 'tara', 0.5, '*Internetnya* mati.', { baca: 'Datar' }],
  ['kaget', 'gitu', 0.4, '', { tag: 'gasp' }], ['kokgitu', 'gitu', 0.05, '*Kok gitu?!*', { baca: 'Frasa khas, paling ekspresif' }],
  ['andai', 'gitu', 0.9, 'Andai internet *mati seharian*,', { baca: 'Membayangkan', blok: 2 }],
  ['bayar', 'gitu', 0.3, 'bayar pakai QR *bisa gagal*,', { baca: 'Menghitung satu per satu' }],
  ['ojek', 'gitu', 0.3, 'ojek online *susah dipesan*,', { baca: 'Makin khawatir' }],
  ['grup', 'gitu', 0.3, 'dan grup keluarga... *sepi.*', { baca: 'Dramatis, lalu lega' }],
  ['laut', 'gitu', 0.9, 'Padahal, internet itu|lewat *dasar laut*, lho!', { tag: 'surprised', baca: 'Takjub', blok: 3 }],
  ['persen', 'gitu', 0.45, 'Lebih dari *99 persen* data|antarbenua lewat kabel.', { say: 'Lebih dari sembilan puluh sembilan persen data antarbenua lewat kabel.', baca: 'Angka dibaca jelas' }],
  ['tahu', 'gitu', 0.7, 'Tapi, *tahu nggak?*', { tag: 'whispers', baca: 'Berbisik' }],
  ['hilang', 'gitu', 0.5, 'Tahun *2021*, Facebook, Instagram, dan|WhatsApp hilang *sekitar 6 jam!*', { say: 'Tahun dua ribu dua puluh satu, Facebook, Instagram, dan WhatsApp hilang sekitar enam jam!', tag: 'surprised', baca: 'Heboh' }],
  ['perintah', 'gitu', 0.45, 'Awalnya dari *satu perintah*|waktu perawatan jaringan.', { baca: 'Pelan, tekan "satu perintah"' }],
  ['tunai', 'gitu', 1.3, 'Untung aku bawa *uang tunai!*', { tag: 'excited', baca: 'Bangga', blok: 4 }],
  ['mainan', 'tara', 0.5, 'Itu *uang mainan.*', { baca: 'Datar' }],
  ['tawa', 'gitu', 0.4, '', { tag: 'laugh' }], ['hal', 'gitu', 0.15, 'Hal biasa, *ternyata luar biasa.*', { baca: 'Hangat, penutup' }],
];

const phoneBoard = () => floating(board(new THREE.Group(), 3.7, 5.9, 920, (c, w, h, { a = 0, off = 0 }) => {
  c.fillStyle = '#F4FAF9'; c.fillRect(0, 0, w, h); c.fillStyle = TEAL; c.fillRect(0, 0, w, 200); text(c, 'BAYAR', w / 2, 112, 110, '#FFFFFF');
  if (off) { text(c, 'TIDAK ADA', w / 2, 960, 110, RED); text(c, 'INTERNET', w / 2, 1090, 110, RED); c.lineWidth = 40; c.lineCap = 'round'; c.strokeStyle = '#A9B5B3'; for (const r of [90, 180, 270]) { c.beginPath(); c.arc(w / 2, 690, r, -2.35, -0.79); c.stroke(); } c.strokeStyle = RED; c.beginPath(); c.moveTo(250, 380); c.lineTo(670, 780); c.stroke(); return; }
  c.fillStyle = INK; for (let i = 0; i < 81; i++) if (rand(i, 7) > 0.5) c.fillRect(230 + (i % 9) * 51, 270 + Math.floor(i / 9) * 51, 51, 51);
  for (const [x, y] of [[230, 270], [230 + 6 * 51, 270], [230, 270 + 6 * 51]]) { c.fillStyle = INK; c.fillRect(x, y, 153, 153); c.fillStyle = '#F4FAF9'; c.fillRect(x + 25, y + 25, 103, 103); c.fillStyle = INK; c.fillRect(x + 50, y + 50, 53, 53); }
  c.lineWidth = 36; c.lineCap = 'round'; c.strokeStyle = '#D5E1DF'; c.beginPath(); c.arc(w / 2, 960, 100, 0, 7); c.stroke(); c.strokeStyle = ORANGE; c.beginPath(); c.arc(w / 2, 960, 100, a, a + 1.8); c.stroke();
  text(c, 'memuat...', w / 2, 1180, 76, '#6B6570');
}, { frame: '#2D292E', edge: 0.4 }));

function icon(kind) { // tiga hal yang ikut macet
  return board(new THREE.Group(), 2.8, 3.3, 700, (c, w, h, { x = 0 }) => {
    c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, w, h); c.lineCap = c.lineJoin = 'round';
    if (kind === 'qr') { c.fillStyle = INK; for (let i = 0; i < 49; i++) if (rand(i, 3) > 0.45) c.fillRect(140 + (i % 7) * 60, 110 + Math.floor(i / 7) * 60, 60, 60); text(c, 'BAYAR QR', w / 2, 700, 100); }
    if (kind === 'ojek') { // motor dari samping
      c.lineWidth = 34; c.strokeStyle = INK; for (const q of [170, 530]) { c.beginPath(); c.arc(q, 470, 82, 0, 7); c.stroke(); }
      c.strokeStyle = GREEN; c.lineWidth = 62; c.beginPath(); c.moveTo(180, 400); c.lineTo(300, 330); c.lineTo(400, 400); c.lineTo(490, 390); c.stroke(); c.strokeStyle = INK; c.lineWidth = 28; c.beginPath(); c.moveTo(530, 470); c.lineTo(470, 220); c.lineTo(400, 200); c.stroke(); c.lineWidth = 48; c.beginPath(); c.moveTo(170, 290); c.lineTo(320, 290); c.stroke(); text(c, 'OJEK', w / 2, 700, 120); }
    if (kind === 'grup') { [['#D5F0E6', 70, 100, 430], ['#FFE9BE', 200, 250, 430], ['#D5F0E6', 70, 400, 330]].forEach(([q, a, b, l]) => { c.fillStyle = q; c.beginPath(); c.roundRect(a, b, l, 110, 40); c.fill(); }); text(c, 'Selamat pagi', 285, 155, 54); text(c, 'Sudah makan?', 415, 305, 54); text(c, '...', 235, 440, 100); text(c, 'GRUP', w / 2, 700, 120); }
    if (x) { c.globalAlpha = 0.72; c.fillStyle = '#E4E4E4'; c.fillRect(0, 0, w, 590); c.globalAlpha = 1; c.lineWidth = 60; c.strokeStyle = RED; const k = 190 * x; c.beginPath(); c.moveTo(w / 2 - k, 340 - k); c.lineTo(w / 2 + k, 340 + k); c.moveTo(w / 2 + k, 340 - k); c.lineTo(w / 2 - k, 340 + k); c.stroke(); }
  });
}
function buildLaut() {
  const s = new THREE.Group(); box(s, '#D9C48F', 0, -0.4, 0, 60, 0.8, 24, 0.01, 0);
  const curve = new THREE.CatmullRomCurve3(Array.from({ length: 13 }, (_, i) => V(-14 + i * 2.33, 6.9 + 0.55 * Math.sin(i * 1.3), -1)));
  mesh(new THREE.TubeGeometry(curve, 160, 0.52, 20), toon('#2D292E', 0.006), s); 
  for (let i = 0; i < 26; i++) { const q = curve.getPointAt((i + 0.5) / 26), r = mesh(new THREE.TorusGeometry(0.54, 0.05, 8, 32), toon('#F2B632', 0), s, q); r.quaternion.setFromUnitVectors(V(0, 0, 1), curve.getTangentAt((i + 0.5) / 26)); }
  const data = Array.from({ length: 14 }, (_, i) => mesh(new THREE.SphereGeometry(0.17, 16, 12), glow(i % 2 ? '#7CF0C0' : '#FFD35C', 2), s));
  const fish = Array.from({ length: 6 }, (_, i) => { const f = new THREE.Group(), c = ['#FC6A01', '#F7C65B', '#F06FA0'][i % 3]; ball(f, c, 0, 0, 0, 0.6, 0.38, 0.22); const tail = mesh(new THREE.ConeGeometry(0.34, 0.5, 4).rotateZ(-Math.PI / 2).scale(1, 1, 0.35), toon(c, 0.0045), f, V(-0.72, 0)); ball(f, '#FFFFFF', 0.32, 0.1, 0.17, 0.11, 0.11, 0.06, 0); ball(f, INK, 0.35, 0.1, 0.23, 0.055, 0.055, 0.03, 0); f.scale.setScalar(0.8 + 0.3 * rand(i)); s.add(f); return f; });
  for (let i = 0; i < 12; i++) { const x = -7 + i * 1.3 + rand(i), h = 1.5 + rand(i, 2) * 2.2; if (Math.abs(x) < 1.8) continue; rod(s, i % 2 ? '#3E9B7F' : '#E8737F', [x, 0, -2.6 - rand(i, 4)], [x + 0.4 * (rand(i, 5) - 0.5), h, -2.6 - rand(i, 4)], 0.22, 0.09); }
  const bubbles = Array.from({ length: 16 }, (_, i) => ball(s, '#D8F3FA', 0, 0, 0, 0.09 + 0.08 * rand(i), undefined, undefined, 0.002)); floating(s); s.userData = { curve, data, fish, bubbles };
  return s;
}
const appBoard = () => floating(board(new THREE.Group(), 8.2, 4.3, 1640, (c, w, h, { off = 0, jam = 0 }) => {
  c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, w, h); text(c, '4 Oktober 2021', w / 2, 95, 88);
  [['Facebook', '#4267B2'], ['Instagram', '#D6457E'], ['WhatsApp', '#3FAE5A']].forEach(([n, q], i) => { const x = 70 + i * 510; c.fillStyle = off > i ? '#B9BDC0' : q; c.beginPath(); c.roundRect(x, 190, 480, 300, 60); c.fill(); text(c, n, x + 240, 345, 70, '#FFFFFF'); if (off > i) { c.lineWidth = 26; c.strokeStyle = RED; c.beginPath(); c.moveTo(x + 40, 460); c.lineTo(x + 440, 220); c.stroke(); } });
  c.fillStyle = '#E3EFED'; c.beginPath(); c.roundRect(70, 560, w - 140, 90, 45); c.fill(); if (jam) { c.fillStyle = RED; c.beginPath(); c.roundRect(70, 560, Math.max(90, (w - 140) * jam / 6), 90, 45); c.fill(); } text(c, `${Math.round(jam)} jam`, w / 2, 750, 100, RED);
}));
function buildCash() { const s = new THREE.Group(); for (let i = 0; i < 3; i++) { const b = floating(board(s, 1.5, 0.75, 600, (c, w, h) => { c.fillStyle = ['#F7A8C4', '#BFE3F2', '#C9E8B8'][i]; c.fillRect(0, 0, w, h); c.lineWidth = 14; c.strokeStyle = '#FFFFFF'; c.strokeRect(24, 24, w - 48, h - 48); text(c, 'MAINAN', w / 2, h / 2 + 5, 118); }, { depth: 0.03, edge: 0.03 })); b.rotation.z = 0.35 - i * 0.35; b.position.set(-0.25 + i * 0.25, 0.1 * (i % 2), i * 0.05); } return s; }

export const { voice, renderAt, DURATION, CUES, LINES: SCRIPT } = await direct({
  lines: LINES,
  beeps: (S, E) => [[E.beli + 0.2, 900, 0.06], [S.muter + 1.1, 420, 0.13], [S.muter + 1.3, 320, 0.2], [S.bayar + 1.1, 420, 0.1], [S.ojek + 1.1, 380, 0.1], [S.grup + 1.2, 340, 0.1], [S.hilang + 2.2, 420, 0.1], [S.hilang + 2.6, 380, 0.1], [S.hilang + 3.0, 340, 0.1], [S.perintah + 0.8, 1000, 0.05]],
  build({ S, E, DURATION, actor, add, palm }) {
    const TO_STUDIO = S.andai - 0.4, TO_LAUT = S.laut - 0.45, TO_APP = S.hilang - 0.25, TO_END = S.tunai - 0.95, OFF = S.muter + 1.1;
    const warung = add(buildWarung()), studio = add(buildPanggung()), laut = add(buildLaut(), false), big = add(phoneBoard()), app = appBoard(), cash = add(buildCash());
    const icons = ['qr', 'ojek', 'grup'].map((k, i) => { const b = floating(icon(k)); b.position.x = [-3.15, 0, 3.15][i]; studio.add(b); return b; }); studio.add(app);
    const term = floating(board(new THREE.Group(), 6.4, 1.2, 1280, (c, w, h, { n = 0 }) => { c.fillStyle = '#16302E'; c.fillRect(0, 0, w, h); text(c, `> ${'cek jaringan'.slice(0, n)}_`, 60, h * 0.54, 120, '#7CF0C0', 'left'); }, { frame: '#2D292E', glow: 1.5 })); studio.add(term);
    const intro = {
      gitu: actor('gitu', { at: [-2.1, 1.4, 0.5], start: P.lihat, turns: [[S.kaget - 0.05, 0, 13]], moves: [[S.beli + 0.2, P.sorak, 13, 0.65], [E.beli - 0.2, P.lihat, 12, 0.75], [S.muter + 0.9, P.angkat, 12, 0.66], [S.kaget, 'kaget', 15, 0.6, 0.1]], exprs: [[0, 'happy'], [S.muter - 0.2, 'curious'], [OFF + 0.1, 'confused'], [S.kaget, 'surprised']], blinks: every(1.5, 2.6, 5) }),
    };
    const introT = { ...intro, tara: actor('tara', { at: [2.6, 1.2, -0.3], phase: 0.8, blinks: every(1.1, 2.4, 6) }) };
    const studioG = actor('gitu', { at: [0, 1.4, 0], scale: 0.72, moves: [[S.andai, 'mikir', 11, 0.75], [S.bayar, P.kiri, 12, 0.7], [S.ojek, 'kaget', 13, 0.65], [S.grup, P.atas, 12, 0.7], [S.grup + 1.3, P.perut, 10, 0.8]], exprs: [[0, 'curious'], [S.bayar + 0.9, 'surprised'], [S.ojek + 0.8, 'panic'], [S.grup, 'curious'], [S.grup + 1.3, 'happy']], blinks: every(S.andai + 1, 2.6, 5) });
    const lautG = actor('gitu', { at: [0, 1.4, 0], scale: 0.72, moves: [[S.laut, P.atas, 12, 0.7], [S.persen, P.kiri, 12, 0.7], [S.persen + 1.6, P.sorak, 13, 0.65], [S.tahu - 0.1, P.bisik, 10, 0.8]], hops: [S.laut + 0.1], exprs: [[0, 'surprised'], [S.persen, 'happy'], [S.tahu - 0.1, 'curious']], blinks: every(S.laut + 1, 2.4, 5) });
    const appG = actor('gitu', { at: [0, 1.4, 0], scale: 0.72, moves: [[S.hilang + 0.3, P.atas, 12, 0.7], [S.hilang + 2.4, 'kaget', 14, 0.62], [S.perintah, 'mikir', 10, 0.8], [S.perintah + 1.2, P.angkat, 12, 0.66]], exprs: [[0, 'curious'], [S.hilang + 2.2, 'panic'], [S.perintah, 'curious'], [S.perintah + 1.2, 'surprised']], blinks: every(S.hilang + 1.2, 2.5, 5) });
    const outro = {
      tara: actor('tara', { at: [2.3, 1.0, -0.3], phase: 0.8, looks: [[S.mainan - 0.2, [0, -0.25, 0]], [S.tawa, [0, 0, 0]]], blinks: every(TO_END + 0.7, 2.4, 7) }),
      gitu: actor('gitu', { at: [-1.9, 1.3, 0.4], start: 'diam', moves: [[S.tunai - 0.1, { hands: { left: [1.05, 2.45, 0.1], right: [-1.25, 4.4, 1.1] }, poles: { left: [1, 0, -0.6], right: [-0.8, -1, 0] } }, 13, 0.65]], turns: [[S.tawa - 0.1, 0.1, 9]], exprs: [[0, 'happy'], [S.mainan + 0.5, 'surprised'], [S.tawa, 'laughing'], [S.hal - 0.05, 'happy'], [E.hal + 0.15, 'laughing']], blinks: every(TO_END + 0.5, 2.1, 7) }),
    };
    const SKY = new THREE.Color('#BDE7F0'), WALL = new THREE.Color('#F6D9B0'), GRAY = new THREE.Color('#D9D3CB'), SEA = new THREE.Color('#3E9CC4');
    const hideAll = () => { big.visible = cash.visible = false; };
    return {
      cues: { TO_STUDIO, TO_LAUT, TO_APP, TO_END, OFF },
      scenes: [
        { from: 0, set: warung, bg: SKY, cast: introT, hidden: (n, t) => n === 'tara' && t < S.mati - 0.5, update(t) { hideAll(); place(big, show(0.2, S.mati - 0.55, t)); big.position.set(2.2, 7.0 + 0.08 * Math.sin(t * 2), 1.4); big.rotation.y = -0.14; big.userData.draw({ a: Math.floor(t * 10) * 0.6 % 6.3, off: t > OFF ? 1 : 0 }); if (t > OFF) big.position.x += 0.18 * Math.exp(-6 * (t - OFF)) * Math.sin(40 * (t - OFF)); } },
        { from: TO_STUDIO, set: studio, bg: (t) => WALL.clone().lerp(GRAY, smooth(S.bayar, S.grup, t)), cast: { gitu: studioG }, update(t) { hideAll(); app.visible = term.visible = false; icons.forEach((b, i) => { place(b, pop(S.andai + 0.4 + i * 0.25, t)); b.position.y = 8.4 + 0.08 * Math.sin(t * 2 + i); b.userData.draw({ x: Math.round(10 * pop([S.bayar, S.ojek, S.grup][i] + 1.1, t) * (t > [S.bayar, S.ojek, S.grup][i] + 1.1)) / 10 }); }); } },
        { from: TO_LAUT, set: laut, bg: SEA, cast: { gitu: lautG }, update(t) { hideAll(); const { curve, data, fish, bubbles } = laut.userData;
          data.forEach((d, i) => { d.position.copy(curve.getPointAt((i / 14 + t * 0.09 * (i % 2 ? 1 : -1) + 9) % 1)); d.position.z += 0.62; });
          fish.forEach((f, i) => { const dir = i % 2 ? 1 : -1, x = ((rand(i, 6) * 16 + t * (0.9 + rand(i, 7)) * 1) % 16) - 8; f.position.set(x * dir, [10.3, 8.9, 4.6, 11.4, 5.2, 9.6][i] + 0.2 * Math.sin(t * 2 + i), -1.5 - i * 0.2); f.rotation.y = dir > 0 ? 0 : Math.PI; f.children[1].rotation.y = 0.4 * Math.sin(t * 9 + i); });
          bubbles.forEach((b, i) => b.position.set(-5 + rand(i, 8) * 10 + 0.2 * Math.sin(t * 2 + i), (rand(i, 9) * 14 + t * 1.6) % 14, 0.5 - rand(i, 3))); } },
        { from: TO_APP, wipe: false, set: studio, bg: WALL, cast: { gitu: appG }, update(t) { hideAll(); icons.forEach((b) => { b.visible = false; }); place(app, pop(TO_APP, t)); app.position.set(0, 8.7 + 0.08 * Math.sin(t * 2), 0); app.userData.draw({ off: clamp((t - S.hilang - 2.0) / 1.2) * 3 | 0, jam: Math.round(12 * smooth(S.hilang + 3.0, E.hilang, t)) / 2 }); place(term, show(S.perintah, TO_END + 1, t)); term.position.set(0, 5.75, 0.6); term.userData.draw({ n: Math.floor(clamp((t - S.perintah - 0.2) / 0.9) * 12) }); } },
        { from: TO_END, set: warung, bg: SKY, cast: outro, update() { hideAll(); cash.visible = true; }, after(t) { cash.position.copy(palm('gitu', 'R')); cash.position.y += 0.45; cash.position.z += 0.3; cash.rotation.z = 0.08 * Math.sin(t * 6); } },
      ],
      shots: [['potong', 0], [0, 0, 6.5, 18.8], [OFF, 0.2, 6.4, 17.4], [S.mati, 0.2, 6.0, 16.4], [E.mati, 0.2, 5.9, 16], [S.kaget + 0.35, -2.1, 5.5, 8.6], [TO_STUDIO, -2.1, 5.6, 7.8],
        ['potong', TO_STUDIO], [TO_STUDIO, 0, 6.5, 19.2], [S.andai + 1, 0, 6.5, 18], [TO_LAUT, 0, 6.4, 17.4], ['potong', TO_LAUT], [TO_LAUT, 0, 6.8, 20], [S.laut + 1, 0, 6.6, 18.4], [E.persen, 0, 6.6, 17.8], [S.tahu + 0.15, 0, 4.0, 8.4], [TO_APP, 0, 4.0, 8.0],
        ['potong', TO_APP], [TO_APP, 0, 6.5, 18.6], [TO_END, 0, 6.5, 17.4], ['potong', TO_END], [TO_END, 0.2, 6.2, 17.6], [S.mainan, 0, 5.8, 15.4], [S.tawa, 0, 5.8, 15.6], [S.hal + 0.1, 0, 7.6, 19.5], [DURATION, 0, 7.7, 19.9]],
      overlay(t) {
        if (t >= TO_STUDIO && t < TO_LAUT) stamp('ANDAI...', W / 2, 1610, 130, show(S.andai + 0.2, S.bayar, t), TEAL);
        stamp('>99%', W / 2, 1610, 170, show(S.persen + 0.6, S.tahu - 0.15, t), ORANGE);
        if (t >= TO_LAUT && t < TO_END) note([t < TO_APP ? 'Sumber: ITU. Gambar cuma ilustrasi' : 'Sumber: Meta Engineering. Yang mati cuma layanan Meta'], W / 2, 1765, t > S.tahu - 0.1 && t < TO_APP ? 0 : smooth(TO_LAUT + 0.3, TO_LAUT + 0.6, t));
      },
    };
  },
});
