// Episode "Kok bank bisa tahu ATM hampir kosong?".
import * as THREE from 'three';
import { mesh, toon } from './gitu.js';
import { box, board, text } from './toko.js';
import { kamar } from './sarana.js';
import { INK, RED, ORANGE, TEAL, GREEN, W, stamp, note, show } from './alat.js';
import { direct, label, P, V, ball, rod, lathe, place, every, rand, floating, buildPanggung, mix, pop, smooth, clamp } from './episode.js';
export { canvas, W, H, FPS, sampleRate } from './episode.js';

const LINES = [
  ['habis', 'gitu', 0.9, 'Yah, uangnya *habis!*', { baca: 'Kecewa', blok: 1 }],
  ['tahu0', 'tara', 0.5, 'Banknya *udah tahu.*', { baca: 'Datar' }],
  ['kaget', 'gitu', 0.4, '', { tag: 'gasp' }], ['kokgitu', 'gitu', 0.05, '*Bentar, bongkar dulu!*', { baca: 'Frasa khas, paling ekspresif' }],
  ['kaset', 'gitu', 0.9, 'Di dalam ATM ada *kaset uang,*|isinya dipisah per pecahan.', { say: 'Di dalam a te em ada kaset uang, isinya dipisah per pecahan.', baca: '"ATM" dibaca "a te em"', blok: 2 }],
  ['hitung', 'gitu', 0.6, 'Tiap lembar yang keluar|*dihitung* mesinnya.', { baca: 'Jelas, pelan' }],
  ['pantau', 'gitu', 0.6, 'Sisanya kelihatan|dari *pusat pemantauan.*', { baca: 'Kagum' }],
  ['tebak', 'gitu', 0.7, 'Sistemnya juga nebak|*kapan* uangnya habis.', { baca: 'Takjub' }],
  ['gajian', 'gitu', 0.6, 'Soalnya habis gajian,|uangnya *cepat banget* habis.', { baca: 'Heboh' }],
  ['tahu', 'gitu', 1.0, 'Tapi, *tahu nggak?*', { tag: 'whispers', baca: 'Berbisik', blok: 3 }],
  ['rugi', 'gitu', 0.5, 'Diisi terlalu penuh|juga *bikin rugi!*', { tag: 'surprised', baca: 'Kaget' }],
  ['diam', 'gitu', 0.6, 'Uang yang diam di mesin|itu *ada biayanya.*', { baca: 'Menjelaskan' }],
  ['dompet', 'gitu', 1.2, 'Dompetku bisa|*dipantau* juga?', { baca: 'Penasaran polos', blok: 4 }],
  ['bisa', 'tara', 0.7, 'Bisa. *Kosong.*', { baca: 'Datar, jeda sebelum "kosong"' }],
  ['tawa', 'gitu', 0.8, '', { tag: 'laugh' }], ['hal', 'gitu', 0.15, 'Oke, *kebongkar!*', { baca: 'Hangat, penutup' }],
];
// potongan tiap kalimat dalam rekaman, [dari, sampai] detik
const CUT = {
  habis: [0.00, 1.78], tahu0: [33.07, 34.08], kaget: [2.26, 2.61], kokgitu: [37.01, 38.37], kaset: [4.23, 7.82],
  hitung: [8.24, 10.16], pantau: [10.60, 12.62], tebak: [13.01, 15.01], gajian: [15.39, 18.42], tahu: [18.87, 20.62],
  rugi: [21.13, 23.68], diam: [23.88, 26.07], dompet: [26.50, 28.62], bisa: [34.96, 36.80], tawa: [29.29, 29.81],
  hal: [38.77, 40.33],
};
const UNGU = '#8E7CC3', MERAH = '#E88A7D', BIRU = '#6FA8DC';
/** Lembar uang mainan, bukan gambar uang asli. */
const lembar = (parent, c, x = 0, y = 0, z = 0, k = 1) => { const o = new THREE.Group(); box(o, c, 0, 0, 0, 1.5, 0.05, 0.7, 0.015, 0.003); ball(o, '#FFFFFF', 0, 0.02, 0, 0.2, 0.02, 0.2, 0); box(o, '#FFFFFF', 0, 0.02, 0, 1.36, 0.02, 0.56, 0.01, 0).visible = false; o.position.set(x, y, z); o.scale.setScalar(k); parent?.add(o); return o; };
function mesinATM() {
  const o = new THREE.Group(); box(o, TEAL, 0, 4.1, 0, 3.6, 8.2, 2.2, 0.16); box(o, '#17858A', 0, 7.55, 0.95, 3.6, 1.25, 0.5, 0.1); const l = label(o, 'ATM', 2.4, '#FFFFFF', TEAL, 0.85); l.position.set(0, 7.55, 1.25); box(o, '#E4ECEC', 0, 4.75, 0.98, 3.0, 3.9, 0.35, 0.1);
  const layar = board(o, 2.35, 1.6, 700, (c, w, h, { mode = 0 }) => { c.fillStyle = mode ? '#2B4B8C' : '#1E3A6E'; c.fillRect(0, 0, w, h); if (mode) { text(c, 'MAAF', w / 2, h * 0.24, 92, '#FFFFFF'); text(c, 'UANG', w / 2, h * 0.52, 110, '#FFD35C'); text(c, 'HABIS', w / 2, h * 0.78, 110, '#FFD35C'); } else { text(c, 'SEDANG', w / 2, h * 0.38, 90, '#FFFFFF'); text(c, 'DIPROSES...', w / 2, h * 0.62, 90, '#FFFFFF'); } }, { frame: '#4A4750' }); layar.position.set(0, 5.75, 1.22);
  box(o, '#8A8496', 0, 3.62, 1.35, 2.7, 0.22, 0.75, 0.06); for (let i = 0; i < 12; i++) box(o, i === 9 ? RED : i === 11 ? GREEN : '#FFFFFF', -0.85 + (i % 3) * 0.3, 3.78, 1.12 + Math.floor(i / 3) * 0.16, 0.22, 0.09, 0.11, 0.02, 0.002); box(o, '#2D292E', 0.65, 4.4, 1.17, 1.0, 0.14, 0.08, 0.02); box(o, '#2D292E', -0.65, 4.4, 1.17, 0.9, 0.12, 0.08, 0.02); box(o, '#2D292E', 0, 2.35, 1.1, 2.0, 0.3, 0.1, 0.05); box(o, '#17858A', 0, 1.2, 1.12, 2.7, 1.5, 0.08, 0.08); o.userData = { layar }; return o;
}
/** Tiga kaset uang terbuka; isinya bisa berkurang. */
function kaset(c, n) { const o = new THREE.Group(); box(o, '#6B6570', 0, 0.06, 0, 2.0, 0.14, 1.2, 0.04); for (const q of [-1, 1]) box(o, '#6B6570', q * 0.96, 0.95, 0, 0.12, 1.9, 1.2, 0.04); box(o, '#565060', 0, 0.95, -0.56, 2.0, 1.9, 0.1, 0.03); const isi = Array.from({ length: 16 }, (_, i) => lembar(o, c, 0.03 * Math.sin(i * 3), 0.2 + i * 0.1, 0.02)), l = label(o, n, 1.7, '#FFFFFF', INK, 0.55); l.position.set(0, -0.35, 0.65); o.userData = { isi }; return floating(o); }
const penghitung = () => floating(board(new THREE.Group(), 2.7, 1.5, 700, (c, w, h, { n = 100 }) => { c.fillStyle = '#16302E'; c.fillRect(0, 0, w, h); text(c, 'SISA LEMBAR', w / 2, 80, 72, '#7FE0C8'); text(c, String(n), w / 2, h * 0.64, 190, '#FFFFFF'); }, { frame: '#2D292E' }));
/** Dinding pemantauan: enam ATM dengan batang sisa uang. */
const pemantau = () => floating(board(new THREE.Group(), 8.0, 3.8, 1500, (c, w, h, { kedip = 0 }) => { c.fillStyle = '#16302E'; c.fillRect(0, 0, w, h); ['PASAR', 'STASIUN', 'KAMPUS', 'MALL', 'TERMINAL', 'KANTOR'].forEach((n, i) => { const x = 40 + (i % 3) * 480, y = 40 + Math.floor(i / 3) * 325, v = [0.72, 0.12, 0.55, 0.86, 0.38, 0.64][i], low = v < 0.2; c.fillStyle = low && kedip ? '#7A2A22' : '#234541'; c.beginPath(); c.roundRect(x, y, 450, 295, 30); c.fill(); text(c, n, x + 225, y + 62, 62, '#FFFFFF'); c.fillStyle = '#0E1F1D'; c.beginPath(); c.roundRect(x + 35, y + 115, 380, 66, 18); c.fill(); c.fillStyle = low ? '#FF6B5A' : v < 0.5 ? '#FFC857' : '#5BD08A'; c.beginPath(); c.roundRect(x + 35, y + 115, 380 * v, 66, 18); c.fill(); text(c, `${Math.round(v * 100)}%`, x + 225, y + 238, 66, low ? '#FF9A8D' : '#CFEFE4'); }); }, { frame: '#2D292E' }));
/** Grafik sisa uang: k = seberapa jauh garis digambar; gajian = turun tajam. */
const grafik = () => floating(board(new THREE.Group(), 7.6, 3.9, 1450, (c, w, h, { k = 0, gaji = 0 }) => { c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, w, h); const X = (u) => 150 + u * (w - 250), Y = (v) => h - 130 - v * (h - 270); c.strokeStyle = INK; c.lineWidth = 12; c.beginPath(); c.moveTo(150, 90); c.lineTo(150, h - 130); c.lineTo(w - 70, h - 130); c.stroke(); text(c, 'SISA UANG', 180, 62, 56, '#8A8496', 'left'); text(c, 'HARI', w - 170, h - 65, 56, '#8A8496'); const f = (u) => gaji ? (u < 0.35 ? 0.95 - 0.35 * u : Math.max(0, 0.83 - 2.4 * (u - 0.35))) : Math.max(0, 0.95 - 1.12 * u), garis = (a, b, putus) => { c.setLineDash(putus ? [34, 26] : []); c.beginPath(); for (let i = 0; i <= 40; i++) { const u = a + (b - a) * i / 40; c[i ? 'lineTo' : 'moveTo'](X(u), Y(f(u))); } c.stroke(); c.setLineDash([]); }; if (gaji) { c.fillStyle = '#FFE08A'; c.fillRect(X(0.33), 100, 130, h - 236); text(c, 'GAJIAN', X(0.33) + 65, 140, 50); } c.lineWidth = 24; c.lineCap = 'round'; c.strokeStyle = gaji ? RED : TEAL; garis(0, gaji ? k * 0.72 : Math.min(k, 0.5), 0); if (!gaji && k > 0.5) { c.strokeStyle = ORANGE; garis(0.5, 0.5 + (k - 0.5) * 0.7, 1); } if (k >= 1) { const u = gaji ? 0.7 : 0.85; c.fillStyle = RED; c.beginPath(); c.arc(X(u), Y(0), 32, 0, 7); c.fill(); text(c, 'HABIS', X(u) + 150, Y(0) - 78, 74, RED); } }));
function dompet() { const o = new THREE.Group(); for (const q of [-1, 1]) { const g = new THREE.Group(); g.rotation.y = q * -0.32; o.add(g); box(g, '#8F5A2E', q * 0.36, 0, 0, 0.72, 0.62, 0.07, 0.05); box(g, '#A9703C', q * 0.36, -0.1, 0.045, 0.6, 0.32, 0.03, 0.03, 0.002); } return o; }

export const { voice, renderAt, DURATION, CUES, LINES: SCRIPT } = await direct({
  lines: LINES, vo: 'audio/atm.wav', cut: CUT,
  beeps: (S, E) => [...every(0.08, 0.16, 4).map((t) => [t, 1100, 0.05]), [0.8, 260, 0.35, 180], ...every(S.hitung + 0.5, 0.22, 9).map((t) => [t, 1700, 0.04, 1100]), ...every(S.pantau + 1.1, 0.5, 4).map((t) => [t, 980, 0.12]), [S.tebak + 0.4, 700, 1.1, 260], [S.gajian + 0.8, 900, 0.7, 180], ...every(S.rugi + 0.4, 0.12, 10).map((t, i) => [t, 400 + 40 * i, 0.05]), [E.bisa + 0.1, 1300, 0.3, 900]],
  build({ S, E, DURATION, actor, add, grab, press, models }) {
    const TO_STUDIO = S.kaset - 0.4, TO_PANTAU = S.pantau - 0.35, TO_TEBAK = S.tebak - 0.35, TO_RUGI = S.rugi - 0.35, TO_END = S.dompet - 0.95, LAYAR = 0.8;
    const bilik = add(kamar({ wall: '#F2DFC2', floor: '#C9BBA4' })), mesin = mesinATM(), studio = add(buildPanggung('#D5DCD3')), ks = [kaset(BIRU, '50 ribu'), kaset(MERAH, '100 ribu')], hit = penghitung(), pm = pemantau(), gr = grafik(), raksasa = mesinATM(), ds = add(dompet()); bilik.add(mesin); add(bilik); mesin.position.set(1.0, 0, -2.6); studio.add(...ks, hit, pm, gr, floating(raksasa));
    const keluar = Array.from({ length: 9 }, () => floating(lembar(studio, MERAH))), tumpuk = Array.from({ length: 30 }, (_, i) => floating(lembar(studio, [MERAH, BIRU, UNGU][Math.floor(i / 5) % 3]))), zz = Array.from({ length: 3 }, () => floating(label(new THREE.Group(), 'Z', 0.75, '#FFFFFF', '#4DA3D9', 0.75))), biaya = floating(label(new THREE.Group(), 'BIAYA', 2.6, RED, '#FFFFFF', 0.95)); studio.add(...zz, biaya); floating(studio); studio.children[0].receiveShadow = true;
    const TEKAN = { hands: { left: [1.05, 2.45, 0.1], right: [-0.35, 3.6, 1.6] }, poles: { left: [1, 0, -0.6], right: [-1, -0.4, 0] }, head: [0.05, 0, 0], point: 'right' };
    const intro = {
      gitu: actor('gitu', { at: [-1.9, 0.95, 0.75], start: TEKAN, turns: [[S.habis - 0.1, 0.15, 11]], moves: [[LAYAR + 0.1, 'kaget', 13, 0.65], [S.habis + 0.2, P.angkat, 12, 0.7], [S.tahu0, 'diam', 10, 0.8], [S.kaget, 'kaget', 15, 0.6, 0.1]], exprs: [[0, 'happy'], [LAYAR, 'surprised'], [S.habis, 'panic'], [S.tahu0, 'confused'], [S.tahu0 + 0.7, 'surprised']], blinks: [2.4] }),
      tara: actor('tara', { at: [3.55, 0.7, -0.35], phase: 0.8, looks: [[S.tahu0 - 0.2, [0, -0.15, 0]]], blinks: every(1.1, 2.4, 5) }),
    };
    const jelas = actor('gitu', { at: [0, 1.6, 0], scale: 0.72, moves: [[S.kaset, P.atas, 12, 0.7], [S.hitung, P.angkat, 12, 0.7], [S.pantau, P.kiri, 12, 0.7], [S.tebak, 'mikir', 12, 0.75], [S.gajian + 0.4, 'kaget', 14, 0.62], [S.tahu - 0.1, P.bisik, 10, 0.8], [S.rugi, P.angkat, 12, 0.7], [S.rugi + 1.2, 'kaget', 14, 0.62], [S.diam, P.atas, 12, 0.7]], exprs: [[0, 'curious'], [S.pantau, 'surprised'], [S.pantau + 1.4, 'happy'], [S.tebak, 'confused'], [S.gajian, 'panic'], [S.tahu - 0.1, 'curious'], [S.rugi + 0.9, 'surprised'], [S.diam, 'curious']], blinks: every(S.kaset + 0.9, 2.6, 11) });
    const PAMER = { hands: { left: [1.55, 3.7, 1.05], right: [-1.05, 2.45, 0.1] }, poles: { left: [0.8, -1, 0], right: [-1, 0, -0.6] }, head: [0.05, 0.12, 0] };
    const outro = {
      gitu: actor('gitu', { at: [-1.9, 1.1, 0.25], start: PAMER, moves: [[E.bisa + 0.05, { ...PAMER, head: [0.2, 0.3, 0] }, 11, 0.75], [S.tawa, { ...PAMER, head: [-0.08, 0, 0.05] }, 11, 0.7]], exprs: [[0, 'curious'], [E.bisa, 'surprised'], [S.tawa, 'laughing'], [S.hal - 0.05, 'happy'], [E.hal + 0.15, 'laughing']], blinks: every(TO_END + 0.5, 2.1, 6) }),
      tara: actor('tara', { at: [3.2, 0.9, -0.35], phase: 0.8, looks: [[S.bisa - 0.3, [0.1, -0.3, 0]], [S.tawa, [0, 0, 0]]], blinks: every(TO_END + 0.8, 2.4, 7) }),
    };
    const WALL = new THREE.Color('#F2DFC2'), KREM = new THREE.Color('#E8EEE6'), semua = [...ks, hit, pm, gr, raksasa, ...keluar, ...tumpuk, ...zz, biaya], hide = () => { semua.forEach((o) => { o.visible = false; }); ds.visible = false; };
    return {
      cues: { TO_STUDIO, TO_PANTAU, TO_TEBAK, TO_RUGI, TO_END, LAYAR },
      scenes: [
        { from: 0, set: bilik, bg: WALL, cast: intro, update(t) { hide(); mesin.userData.layar.userData.draw({ mode: t > LAYAR ? 1 : 0 }); } , after(t) { const k = 1 - smooth(0.7, 0.9, t); if (k > 0) press('gitu', 'R', V(0.45 + 0.12 * Math.sin(Math.floor(t / 0.16) * 2), 3.95 + 0.12 * Math.abs(Math.cos(t / 0.16 * Math.PI)), -1.3), { bentuk: 'tunjuk', telapak: [0, -1, -0.2], jari: [0.45, -0.45, -1], k }); } },
        { from: TO_STUDIO, set: studio, bg: KREM, cast: { gitu: jelas }, update(t) { hide(); const h2 = t > S.hitung - 0.2, u = smooth(S.hitung - 0.3, S.hitung + 0.1, t); ks.forEach((k, i) => { place(k, mix(1.45, 1.25, u) * pop(TO_STUDIO + 0.1 + 0.18 * i, t) * (i === 0 ? 1 - u : 1)); k.position.set(i ? mix(2.05, -1.9, u) : -2.05, 6.9, 0); k.rotation.x = 0.12; }); if (h2) { place(hit, 1.15 * pop(S.hitung, t)); hit.position.set(2.0, 9.3, 0.3); const n = clamp(Math.floor((t - S.hitung - 0.5) / 0.22) + 1, 0, 9); hit.userData.draw({ n: 100 - n }); ks[1].userData.isi.forEach((l, i) => { l.visible = i < 16 - n; }); keluar.forEach((l, i) => { const v = clamp((t - S.hitung - 0.5 - i * 0.22) / 0.5); l.visible = v > 0; const e = v * v * (3 - 2 * v); l.position.set(mix(-1.9, 2.0 + 0.05 * Math.sin(i * 5), e), mix(9.1 - 0.125 * i, 6.65 + 0.075 * i, e) + 0.9 * Math.sin(Math.PI * e), mix(0.1, 0.5, e)); l.rotation.set(0.12, 0.12 * Math.sin(i * 7) * e, 0.35 * Math.sin(Math.PI * e)); l.scale.setScalar(1.25); }); } else ks[1].userData.isi.forEach((l) => { l.visible = true; }); } },
        { from: TO_PANTAU, set: studio, wipe: false, bg: KREM, cast: { gitu: jelas }, update(t) { hide(); place(pm, pop(TO_PANTAU + 0.05, t)); pm.position.set(0, 8.1, 0); pm.userData.draw({ kedip: t > S.pantau + 1.1 && (t - S.pantau - 1.1) % 0.5 < 0.28 ? 1 : 0 }); } },
        { from: TO_TEBAK, set: studio, wipe: false, bg: KREM, cast: { gitu: jelas }, update(t) { hide(); const up = 9 * smooth(S.tahu - 0.2, S.tahu + 0.25, t), g = t > S.gajian - 0.1, a = g ? S.gajian + 0.3 : S.tebak + 0.2; place(gr, pop(g ? S.gajian - 0.1 : TO_TEBAK + 0.05, t)); gr.position.set(0, 8.1 + up, 0); gr.userData.draw({ k: Math.round(40 * clamp((t - a) / 1.4)) / 40, gaji: g ? 1 : 0 }); } },
        { from: TO_RUGI, set: studio, wipe: false, bg: KREM, cast: { gitu: jelas }, update(t) { hide(); place(raksasa, 0.56 * pop(TO_RUGI + 0.05, t)); raksasa.position.set(-2.4, 5.85, -0.3); raksasa.userData.layar.userData.draw({ mode: 0 }); tumpuk.forEach((l, i) => { const s = pop(S.rugi + 0.3 + i * 0.045, t, 0.2); l.visible = s > 0.02; l.scale.setScalar(Math.max(0.01, 1.05 * s)); l.position.set(0.55 + Math.floor(i / 10) * 1.5, 6.0 + (i % 10) * 0.15 , 0.35 * Math.sin(i * 3) * 0.2 + (Math.floor(i / 10) === 1 ? 0.35 : 0)); l.rotation.set(0.1, 0.1 * Math.sin(i * 5), 0); }); zz.forEach((z, i) => { const u = ((t * 0.55 + i / 3) % 1), on = t > S.diam; z.visible = on; z.scale.setScalar(on ? Math.max(0.01, 0.9 * Math.sin(Math.PI * u) * pop(S.diam, t)) : 0.01); z.position.set(1.4 + 1.3 * u + 0.25 * Math.sin(u * 7), 7.9 + 2.0 * u, 0.6); }); place(biaya, t > S.diam + 1.3 ? pop(S.diam + 1.3, t) : 0); biaya.position.set(2.0, 6.65, 1.4); biaya.rotation.z = -0.1; } },
        { from: TO_END, set: bilik, bg: WALL, cast: outro, update(t) { hide(); mesin.userData.layar.userData.draw({ mode: 1 }); ds.visible = true; }, after(t) { grab('gitu', 'L', ds, 'dompet', 'side_hold', { rot: [-0.1, -0.1, 0.0] }); } },
      ],
      shots: [['potong', 0], [0, -0.6, 5.4, 11.6], [LAYAR + 0.1, -0.1, 5.6, 11.4], [S.habis + 0.7, 0.4, 5.8, 15.8], [E.tahu0, 0.6, 5.8, 15.4], [S.kaget + 0.35, -1.9, 5.5, 8.8], [TO_STUDIO, -1.9, 5.6, 8.0],
        ['potong', TO_STUDIO], [TO_STUDIO, 0, 6.5, 18.6], [TO_PANTAU, 0, 6.5, 17.8], ['potong', TO_PANTAU], [TO_PANTAU, 0, 6.5, 18.8], [TO_TEBAK, 0, 6.5, 18], ['potong', TO_TEBAK], [TO_TEBAK, 0, 6.5, 18.6], [S.tahu - 0.15, 0, 6.5, 17.8], [S.tahu + 0.25, 0, 4.0, 8.4], [TO_RUGI, 0, 4.0, 8.0], ['potong', TO_RUGI], [TO_RUGI, 0, 6.5, 18.6], [TO_END, 0, 6.5, 17.4],
        ['potong', TO_END], [TO_END, -1.0, 5.4, 11.4], [E.dompet, -0.6, 5.6, 13], [S.bisa + 0.2, 0.5, 5.8, 15.6], [S.tawa, 0.5, 5.9, 16], [S.hal + 0.1, 0, 7.6, 19.5], [DURATION, 0, 7.7, 19.9]],
      overlay(t) {
        stamp('KASET UANG', W / 2, 1610, 120, show(S.kaset + 1.4, S.hitung, t), TEAL); stamp('SREK SREK', W / 2, 1610, 130, show(S.hitung + 0.6, TO_PANTAU, t), ORANGE); stamp('TINGGAL 12%', W / 2, 1610, 122, show(S.pantau + 1.2, TO_TEBAK, t), RED); stamp('BESOK HABIS', W / 2, 1610, 120, show(S.tebak + 1.65, S.gajian - 0.1, t), ORANGE); stamp('LUDES!', W / 2, 1610, 160, show(S.gajian + 1.7, S.tahu - 0.2, t), RED); stamp('KEPENUHAN', W / 2, 1610, 128, show(S.rugi + 1.2, S.diam, t), ORANGE); stamp('UANG NGANGGUR', W / 2, 1610, 106, show(S.diam + 1.0, TO_END - 0.1, t), RED);
        if (t >= TO_STUDIO && t < TO_END) note([t < TO_PANTAU ? 'Isi kaset beda-beda tiap mesin' : t < TO_RUGI ? 'Angka cuma contoh. Sumber: DBS, Brink\'s' : 'Sumber: DBS Tech Blog'], W / 2, 1765, t > S.tahu - 0.1 && t < S.rugi - 0.3 ? 0 : 1);
      },
    };
  },
});
