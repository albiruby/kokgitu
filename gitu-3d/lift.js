// Episode "Kok lift sering lewat begitu saja?".
import * as THREE from 'three';
import { mesh, toon } from './gitu.js';
import { box, board, text } from './toko.js';
import { kamar } from './sarana.js';
import { INK, RED, ORANGE, TEAL, GREEN, W, stamp, note, show } from './alat.js';
import { direct, label, P, V, ball, rod, lathe, place, every, floating, buildPanggung, mix, pop, smooth, clamp } from './episode.js';
export { canvas, W, H, FPS, sampleRate } from './episode.js';

const LINES = [
  ['duluan', 'gitu', 1.1, 'Aku mencet duluan,|kok *lewat aja?!*', { baca: 'Kesal, nggak terima', blok: 1 }],
  ['naik', 'tara', 0.5, 'Dia *lagi naik.*', { baca: 'Datar' }],
  ['kaget', 'gitu', 0.4, '', { tag: 'gasp' }], ['kokgitu', 'gitu', 0.05, '*Bentar, bongkar dulu!*', { baca: 'Frasa khas, paling ekspresif' }],
  ['urut', 'gitu', 0.9, 'Lift itu nggak ngelayanin|siapa yang *mencet duluan.*', { baca: 'Mulai menjelaskan', blok: 2 }],
  ['arah', 'gitu', 0.6, 'Biasanya dia beresin|*satu arah dulu.*', { baca: 'Jelas, pelan' }],
  ['angkut', 'gitu', 0.6, 'Sambil naik, dia ambil|yang *sama-sama mau naik.*', { baca: 'Menjelaskan' }],
  ['balik', 'gitu', 0.6, 'Baru deh balik,|jemput yang *mau turun.*', { baca: 'Lega' }],
  ['bolak', 'gitu', 0.8, 'Kalau ngikutin urutan pencet,|dia *bolak-balik terus!*', { baca: 'Heboh' }],
  ['tahu', 'gitu', 1.0, 'Tapi, *tahu nggak?*', { tag: 'whispers', baca: 'Berbisik', blok: 3 }],
  ['pilih', 'gitu', 0.5, 'Di gedung tertentu, kita pilih|lantainya *sebelum masuk.*', { tag: 'surprised', baca: 'Heran' }],
  ['satu', 'gitu', 0.6, 'Yang tujuannya mirip|dikumpulin di *satu lift.*', { baca: 'Kagum' }],
  ['sepuluh', 'gitu', 1.2, 'Kalau aku pencet|*sepuluh kali?*', { baca: 'Penasaran, sambil mencet terus', blok: 4 }],
  ['sama', 'tara', 0.7, '*Sama aja.*', { baca: 'Datar' }],
  ['tawa', 'gitu', 0.8, '', { tag: 'laugh' }], ['hal', 'gitu', 0.15, 'Oke, *kebongkar!*', { baca: 'Hangat, penutup' }],
];
// potongan tiap kalimat dalam rekaman, [dari, sampai] detik
const CUT = {
  duluan: [0.00, 2.67], naik: [34.51, 35.53], kaget: [3.16, 3.37], kokgitu: [38.16, 39.52], urut: [4.40, 8.11],
  arah: [8.50, 10.46], angkut: [11.02, 13.23], balik: [13.45, 16.13], bolak: [16.64, 19.74], tahu: [20.40, 21.40],
  pilih: [22.10, 26.25], satu: [26.91, 29.13], sepuluh: [29.75, 30.92], sama: [35.62, 37.95], tawa: [31.60, 31.92],
  hal: [39.92, 41.48],
};
const TOMBOL = [-0.95, 4.35, -3.55];
/** Lobi lift: pintu geser dua daun, layar lantai, tombol panggil. */
function buildLobi() {
  const s = kamar({ wall: '#E6DCCB', floor: '#C9BBA4' }), g = new THREE.Group(); g.position.set(1.9, 0, -4.2); s.add(g); box(g, '#4A3B52', 0, 4.0, -0.05, 4.4, 8.0, 0.1, 0.01, 0); const daun = [-1, 1].map((q) => { const d = new THREE.Group(); g.add(d); box(d, '#B9C6CC', 0, 4.0, 0.12, 2.2, 8.0, 0.14, 0.03); box(d, '#D3DDE1', q * 0.1, 4.0, 0.2, 1.3, 7.2, 0.03, 0.03, 0.002); d.userData.q = q; return d; });
  for (const q of [-1, 1]) box(g, '#8A8496', q * 2.4, 4.1, 0.25, 0.42, 8.4, 0.6, 0.05); box(g, '#8A8496', 0, 8.3, 0.25, 5.2, 0.5, 0.6, 0.05);
  const layar = board(g, 2.4, 1.05, 640, (c, w, h, { n = 1, naik = 1 }) => { c.fillStyle = '#16211F'; c.fillRect(0, 0, w, h); c.fillStyle = '#FF9A3D'; c.beginPath(); const y = h / 2, q = naik ? -1 : 1; c.moveTo(w * 0.17, y - q * 45); c.lineTo(w * 0.33, y - q * 45); c.lineTo(w * 0.25, y + q * 60); c.closePath(); c.fill(); text(c, String(n), w * 0.64, h * 0.54, 200, '#FF9A3D'); }, { frame: '#4A4750' }); layar.position.set(0, 9.25, 0.35);
  const p = new THREE.Group(); p.position.set(TOMBOL[0], TOMBOL[1], -4.15); s.add(p); box(p, '#D3DDE1', 0, 0, 0.05, 0.95, 1.7, 0.16, 0.08); const tb = [[0.38, 1], [-0.38, -1]].map(([y, q]) => { const k = new THREE.Group(); k.position.set(0, y, 0.15); p.add(k); const badan = mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.14, 32).rotateX(Math.PI / 2), toon('#FFFFFF'), k), a = new THREE.Shape(); a.moveTo(-0.13, -0.08 * q); a.lineTo(0.13, -0.08 * q); a.lineTo(0, 0.12 * q); a.closePath(); mesh(new THREE.ShapeGeometry(a), new THREE.MeshBasicMaterial({ color: INK, side: THREE.DoubleSide }), k, V(0, 0, 0.076)); return { k, badan }; });
  s.userData = { daun, layar, tb, nyala: toon('#FFB347'), mati: toon('#FFFFFF') }; return s;
}
/** Orang kecil untuk maket: kepala bulat, badan kerucut, panah arah di atasnya. */
function orang(c, naik) { const o = new THREE.Group(); lathe(o, c, [[0, 0], [0.24, 0], [0.2, 0.5], [0.1, 0.58], [0, 0.58]]); ball(o, '#F7BE92', 0, 0.76, 0, 0.22); mesh(new THREE.SphereGeometry(0.235, 24, 12, 0, Math.PI * 2, 0, Math.PI * 0.45), toon('#3A2620'), o, V(0, 0.78, 0)); const a = new THREE.Group(); o.add(a); const s = new THREE.Shape(), q = naik ? 1 : -1; s.moveTo(-0.17, -0.12 * q); s.lineTo(0.17, -0.12 * q); s.lineTo(0, 0.16 * q); s.closePath(); mesh(new THREE.ExtrudeGeometry(s, { depth: 0.08, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02 }), toon(naik ? GREEN : RED), a, V(0, 1.25, 0)); o.userData.a = a; return o; }
const LT = 1.12, N = 5;
/** Maket gedung lima lantai dibelah: lorong lift di kiri, orang menunggu di kanan. */
function maket() {
  const o = new THREE.Group(); box(o, '#F3E4C8', 0.6, N * LT / 2, -0.75, 6.4, N * LT, 0.14, 0.03); box(o, '#B8A58A', -1.85, N * LT / 2, -0.6, 1.5, N * LT, 0.1, 0.02, 0); for (let i = 0; i <= N; i++) box(o, '#8F7A5E', i === N || !i ? 0.6 : 1.35, i * LT, 0, i === N || !i ? 6.4 : 4.9, 0.12, 1.5, 0.03); for (const x of [-2.6, 3.8]) box(o, '#8F7A5E', x, N * LT / 2, 0, 0.12, N * LT + 0.12, 1.5, 0.03); for (let i = 0; i < N; i++) { const l = label(o, String(i + 1), 0.5, '#FFFFFF', INK, 0.5); l.position.set(3.35, i * LT + 0.62, -0.5); }
  const kabin = new THREE.Group(); o.add(kabin); box(kabin, '#8CA5AE', 0, 0.05, 0, 1.25, 0.1, 1.2, 0.02); box(kabin, '#8CA5AE', 0, 0.98, 0, 1.25, 0.1, 1.2, 0.02); box(kabin, '#DCE8EC', 0, 0.52, -0.5, 1.2, 0.9, 0.06, 0.02); box(kabin, '#8CA5AE', -0.6, 0.52, 0, 0.07, 0.95, 1.2, 0.02); const tali = rod(o, '#4A4750', [-1.85, 0, 0], [-1.85, 1, 0], 0.03, 0.03, 0.002); tali.removeFromParent(); const kabel = new THREE.Group(); mesh(new THREE.CylinderGeometry(0.03, 0.03, 1, 8).translate(0, 0.5, 0), toon('#4A4750', 0.002), kabel); o.add(kabel); kabin.position.x = kabel.position.x = -1.85; const org = [[1, TEAL, 0], [2, '#F7C65B', 1], [3, '#C96FB5', 1]].map(([f, c, naik]) => { const p = orang(c, naik); p.userData.f = f; o.add(p); return p; }); o.userData = { kabin, kabel, org }; return floating(o);
}
const layarPilih = () => floating(board(new THREE.Group(), 3.0, 4.0, 760, (c, w, h, { k = 0 }) => { c.fillStyle = '#16302E'; c.fillRect(0, 0, w, h); text(c, 'MAU KE LANTAI?', w / 2, 90, 74, '#7FE0C8'); [7, 8, 9, 4, 5, 6, 1, 2, 3].forEach((n, i) => { const x = 60 + (i % 3) * 220, y = 180 + Math.floor(i / 3) * 190; c.fillStyle = k && n === 8 ? ORANGE : '#2B4B48'; c.beginPath(); c.roundRect(x, y, 200, 165, 26); c.fill(); text(c, String(n), x + 100, y + 88, 110, '#FFFFFF'); }); if (k) { c.fillStyle = GREEN; c.beginPath(); c.roundRect(60, 790, w - 120, 170, 30); c.fill(); text(c, 'NAIK LIFT B', w / 2, 878, 92, '#FFFFFF'); } else text(c, 'pilih dulu', w / 2, 878, 70, '#7FE0C8'); }, { frame: '#4A4750' }));

export const { voice, renderAt, DURATION, CUES, LINES: SCRIPT } = await direct({
  lines: LINES, vo: 'audio/lift.wav', cut: CUT,
  beeps: (S, E) => [[0.45, 900, 0.07], ...every(0.75, 0.3, 4).map((t, i) => [t, 420 + 40 * i, 0.06]), [S.angkut + 1.0, 1200, 0.12], [E.angkut + 0.1, 1200, 0.12], [S.balik + 1.6, 1000, 0.12], ...every(S.bolak + 0.4, 0.42, 6).map((t, i) => [t, i % 2 ? 300 : 520, 0.1]), [S.pilih + 1.6, 900, 0.07], [S.pilih + 1.75, 1400, 0.12], [E.satu - 0.2, 1200, 0.14], ...every(S.sepuluh - 0.35, 0.21, 10).map((t) => [t, 900, 0.05])],
  build({ S, E, DURATION, actor, add, models, press }) {
    const TO_STUDIO = S.urut - 0.4, TO_PILIH = S.pilih - 0.35, TO_END = S.sepuluh - 0.95, KLIK = 0.45, KLIKS = every(S.sepuluh - 0.35, 0.21, 10);
    const lobi = add(buildLobi()), studio = add(buildPanggung('#E7D3B4')), mk = maket(), pilih = layarPilih(); studio.add(mk, pilih);
    const lifts = ['A', 'B', 'C'].map((n, i) => { const g = new THREE.Group(); box(g, '#8A8496', 0, 1.15, -0.1, 1.45, 2.3, 0.3, 0.05); box(g, '#4A3B52', 0, 1.05, 0.06, 1.15, 2.05, 0.04, 0.01, 0); const l = label(g, n, 0.7, i === 1 ? GREEN : '#FFFFFF', i === 1 ? '#FFFFFF' : INK, 0.6); l.position.set(0, 2.7, 0.1); studio.add(g); return floating(g); }), rombongan = Array.from({ length: 6 }, (_, i) => { const o = orang(i % 2 ? '#4DA3D9' : ORANGE, 1); o.userData.a.visible = false; const l = label(o, i % 2 ? '3' : '8', 0.42, '#FFFFFF', INK, 0.42); l.position.set(0, 1.3, 0); studio.add(o); return floating(o); });
    const PENCET = { hands: { left: [1.05, 2.45, 0.1], right: [-0.9, 4.3, 1.55] }, poles: { left: [1, 0, -0.6], right: [-1, -0.6, 0] }, head: [-0.05, -0.05, 0], point: 'right' };
    const tekan = (t, at) => Math.exp(-(((t - at) / 0.06) ** 2));
    const intro = {
      gitu: actor('gitu', { at: [-2.5, -1.55, 2.6], start: PENCET, turns: [[S.duluan - 0.25, 0.45, 11], [S.kaget - 0.05, 0.15, 13]], moves: [[0.7, 'diam', 10, 0.8], [S.duluan - 0.1, P.tunjukL, 13, 0.68], [S.naik, 'diam', 10, 0.8], [S.kaget, 'kaget', 15, 0.6, 0.1]], looks: [[0.7, [-0.2, 0.2, 0]], [S.duluan, [0, 0, 0]]], exprs: [[0, 'happy'], [0.9, 'curious'], [S.duluan - 0.1, 'panic'], [S.naik + 0.6, 'surprised']], blinks: [1.7, 3.6] }),
      tara: actor('tara', { at: [2.4, 0.2, -0.3], phase: 0.8, looks: [[0.8, [-0.15, 0.1, 0]], [S.naik - 0.2, [0, -0.2, 0]]], blinks: every(1.1, 2.4, 5) }),
    };
    const jelas = actor('gitu', { at: [0, 1.6, 0], scale: 0.72, moves: [[S.urut, P.angkat, 12, 0.7], [S.arah, P.atas, 12, 0.7], [S.angkut, P.kiri, 12, 0.7], [S.balik, P.angkat, 12, 0.7], [S.bolak + 0.3, 'kaget', 13, 0.65], [S.tahu - 0.1, P.bisik, 10, 0.8], [S.pilih, P.kiri, 12, 0.7], [S.satu, P.atas, 12, 0.7]], exprs: [[0, 'curious'], [S.angkut, 'happy'], [S.bolak + 0.2, 'panic'], [S.tahu - 0.1, 'curious'], [S.pilih, 'surprised'], [S.satu + 0.6, 'happy']], blinks: every(S.urut + 0.9, 2.6, 11) });
    const outro = {
      gitu: actor('gitu', { at: [-2.5, -1.55, 2.6], start: PENCET, turns: [[S.sepuluh + 0.35, 2.2, 8], [E.sepuluh + 0.25, 0.4, 11], [S.tawa, 0.2, 9]], moves: [[E.sepuluh + 0.2, 'diam', 10, 0.8], [S.tawa, P.angkat, 12, 0.66]], exprs: [[0, 'curious'], [S.sama + 0.3, 'surprised'], [S.tawa, 'laughing'], [S.hal - 0.05, 'happy'], [E.hal + 0.15, 'laughing']], blinks: every(TO_END + 0.5, 2.1, 6) }),
      tara: actor('tara', { at: [2.4, 0.2, -0.3], phase: 0.8, looks: [[TO_END + 0.3, [0, -0.25, 0]], [S.tawa, [0, 0, 0]]], blinks: every(TO_END + 0.8, 2.4, 7) }),
    };
    const WALL = new THREE.Color('#E6DCCB'), KREM = new THREE.Color('#F6E6CC');
    const lampu = (n, naik, on, tek) => { const { layar, tb, nyala, mati, daun } = lobi.userData; layar.userData.draw({ n, naik }); tb[1].badan.children?.[0]; tb[1].k.position.z = 0.15 - 0.05 * tek; tb[1].k.scale.setScalar(on ? 1.06 : 1); if (tb[1].badan.material) tb[1].badan.material = on ? nyala : mati; daun.forEach((d) => { d.position.x = d.userData.q * 1.1; }); };
    const jari = (t, daftarKlik, dari, sampai) => { const k = smooth(dari, dari + 0.2, t) * (1 - smooth(sampai, sampai + 0.2, t)); if (k <= 0) return; const tk = Math.max(...daftarKlik.map((a) => tekan(t, a))); press('gitu', 'R', V(TOMBOL[0] - 0.05, TOMBOL[1] - 0.42, -3.35 + 0.28 * (1 - tk)), { bentuk: 'tunjuk', telapak: [0, -1, 0], jari: [0.1, 0, -1], k }); };
    const KUNCI = [[TO_STUDIO, 0], [S.arah, 0], [S.angkut + 0.9, 1], [S.angkut + 1.3, 1], [E.angkut - 0.2, 2], [E.angkut + 0.2, 2], [S.balik + 0.3, 4], [S.balik + 0.7, 4], [E.balik + 0.1, 0]], posisi = (t) => { if (t > S.bolak - 0.1) { const u = Math.max(0, t - S.bolak - 0.2), n = Math.floor(u / 0.42), L = [0, 3, 1, 4, 0, 2, 0, 3], a = L[Math.min(n, 7)], b = L[Math.min(n + 1, 7)]; return n >= 7 ? L[7] : mix(a, b, smooth(0, 0.34, u - n * 0.42)); } for (let i = KUNCI.length - 1; i > 0; i--) if (t >= KUNCI[i - 1][0]) return mix(KUNCI[i - 1][1], KUNCI[i][1], smooth(KUNCI[i - 1][0], KUNCI[i][0], t)); return 0; };
    return {
      cues: { TO_STUDIO, TO_PILIH, TO_END, KLIK },
      scenes: [
        { from: 0, set: lobi, bg: WALL, cast: intro, update(t) { lampu(Math.min(9, 3 + Math.floor(Math.max(0, t - 0.75) / 0.3)), 1, t > KLIK, tekan(t, KLIK)); }, after(t) { jari(t, [KLIK], -0.3, 0.6); } },
        { from: TO_STUDIO, set: studio, bg: KREM, cast: { gitu: jelas }, update(t) { pilih.visible = false; [...lifts, ...rombongan].forEach((o) => { o.visible = false; }); const up = 9 * smooth(S.tahu - 0.2, S.tahu + 0.25, t), { kabin, kabel, org } = mk.userData, y = posisi(t) * LT + 0.06; place(mk, 0.92 * pop(TO_STUDIO + 0.05, t)); mk.position.set(-0.55, 5.75 + up, 0); kabin.position.y = y; kabel.position.y = y + 1; kabel.scale.y = Math.max(0.05, N * LT - y - 1);
            const bolak = t > S.bolak - 0.1, naikDi = [S.balik + 9, S.angkut + 1.0, E.angkut - 0.1]; org.forEach((p, i) => { const f = p.userData.f; p.userData.a.position.y = 0.06 * Math.sin(t * 7 + i); if (bolak) { p.visible = true; p.position.set(-0.55, f * LT + 0.06, 0.1); p.rotation.y = 0; return; } if (i === 0) { const turun = S.balik + 0.7 + (E.balik + 0.1 - S.balik - 0.7) * 0.72; p.position.set(-0.55, f * LT + 0.06, 0.1); p.visible = true; if (t > turun) { const u = smooth(turun, turun + 0.22, t); p.position.set(mix(-0.55, -1.85, u), Math.max(y + 0.05, 0.1), 0.1); if (u < 1) p.position.y = f * LT + 0.06; } return; } const u = smooth(naikDi[i], naikDi[i] + 0.28, t), keluar = smooth(S.balik + 0.3, S.balik + 0.6, t); p.visible = keluar < 1; p.position.set(mix(mix(-0.55, -2.05 + 0.4 * (i - 1), u), 0.6 + i, keluar), u > 0 ? y + 0.05 : f * LT + 0.06, 0.1); if (keluar > 0) p.position.y = 4 * LT + 0.06; }); } },
        { from: TO_PILIH, set: studio, wipe: false, bg: KREM, cast: { gitu: jelas }, update(t) { mk.visible = false; const kumpul = t > S.satu - 0.2; place(pilih, pop(TO_PILIH + 0.05, t) * (1 - smooth(S.satu - 0.35, S.satu - 0.1, t))); pilih.position.set(0, 8.1, 0); pilih.userData.draw({ k: t > S.pilih + 1.6 ? 1 : 0 }); lifts.forEach((g, i) => { place(g, 1.3 * (kumpul ? pop(S.satu - 0.2 + 0.08 * i, t) : 0)); g.position.set(-3 + i * 3, 6.5, -0.4); }); rombongan.forEach((o, i) => { const u = smooth(S.satu + 0.7 + 0.12 * i, S.satu + 1.7 + 0.12 * i, t), x0 = -3.4 + i * 1.36, x1 = (i % 2 ? -3 : 0) + (Math.floor(i / 2) - 1) * 0.5; o.visible = kumpul; o.scale.setScalar(Math.max(0.01, 1.05 * pop(S.satu + 0.05 * i, t))); o.position.set(mix(x0, x1, u), 6.3 + 0.12 * Math.abs(Math.sin(u * Math.PI * 4)), mix(1.5, 0.45, u)); }); } },
        { from: TO_END, set: lobi, bg: WALL, cast: outro, update(t) { lampu(9, 1, t > KLIKS[0], Math.max(...KLIKS.map((a) => tekan(t, a)))); }, after(t) { jari(t, KLIKS, TO_END - 0.5, E.sepuluh + 0.1); } },
      ],
      shots: [['potong', 0], [0, -1.6, 5.2, 11], [0.6, -1.4, 5.4, 11.6], [1.3, 0.2, 6.6, 16.8], [E.naik, 0.1, 6.2, 16.2], [S.kaget + 0.35, -2.4, 5.4, 8.6], [TO_STUDIO, -2.4, 5.5, 7.8],
        ['potong', TO_STUDIO], [TO_STUDIO, 0, 6.5, 18.6], [S.tahu - 0.15, 0, 6.5, 17.4], [S.tahu + 0.25, 0, 4.0, 8.4], [TO_PILIH, 0, 4.0, 8.0], ['potong', TO_PILIH], [TO_PILIH, 0, 6.5, 18.6], [TO_END, 0, 6.5, 17.2],
        ['potong', TO_END], [TO_END, -1.4, 5.3, 11.6], [E.sepuluh, -1.0, 5.6, 12.6], [S.sama, 0, 5.9, 15.8], [S.tawa, 0, 5.9, 16], [S.hal + 0.1, 0, 7.6, 19.5], [DURATION, 0, 7.7, 19.9]],
      overlay(t) {
        stamp('SATU ARAH DULU', W / 2, 1610, 108, show(S.arah + 0.9, S.angkut, t), TEAL); stamp('IKUT NAIK!', W / 2, 1610, 130, show(S.angkut + 1.1, S.balik, t), GREEN); stamp('GILIRAN TURUN', W / 2, 1610, 112, show(S.balik + 0.9, S.bolak - 0.1, t), RED); stamp('CAPEK!', W / 2, 1610, 160, show(S.bolak + 1.4, S.tahu - 0.2, t), ORANGE); stamp('SATU TUJUAN', W / 2, 1610, 120, show(S.satu + 1.5, TO_END - 0.1, t), GREEN);
        const n = KLIKS.filter((a) => t >= a).length; if (t >= TO_END && n && t < S.sama) stamp(`${n}x`, 300, 1500, 170, 1 + 0.2 * Math.max(...KLIKS.map((a) => tekan(t, a))), ORANGE, -0.08);
        if (t >= TO_STUDIO && t < TO_END) note([t < TO_PILIH ? 'Aturan dasar. Lift modern bisa lebih rumit' : 'Sorsa dkk., EJOR 2016'], W / 2, 1765, t > S.tahu - 0.1 && t < S.pilih - 0.3 ? 0 : 1);
      },
    };
  },
});
