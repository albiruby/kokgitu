// Episode "Andai semua hewan penyerbuk hilang?".
import * as THREE from 'three';
import { mesh, toon } from './gitu.js';
import { box } from './toko.js';
import { buildWarung } from './warung.js';
import { INK, RED, ORANGE, TEAL, GREEN, W, stamp, note, show } from './alat.js';
import { direct, label, P, V, ball, rod, lathe, place, every, rand, floating, clamp, mix, pop, smooth } from './episode.js';
export { canvas, W, H, FPS, sampleRate } from './episode.js';

const LINES = [
  ['hus', 'gitu', 0.7, 'Hus! Hus! *Lebah*, pergi sana!', { baca: 'Panik, mengusir', blok: 1 }],
  ['coba', 'gitu', 0.5, 'Coba *semua serangga*|hilang aja!', { baca: 'Kesal' }],
  ['cokelat', 'tara', 0.5, '*Cokelatmu* bisa ikut hilang.', { baca: 'Datar' }],
  ['kaget', 'gitu', 0.4, '', { tag: 'gasp' }], ['kokgitu', 'gitu', 0.05, '*Bentar, bongkar dulu!*', { baca: 'Frasa khas, paling ekspresif' }],
  ['banyak', 'gitu', 0.9, 'Banyak tanaman butuh hewan|buat *bawa serbuk sari.*', { baca: 'Mulai menjelaskan', blok: 2 }],
  ['nama', 'gitu', 0.4, 'Mereka namanya *penyerbuk.*', { baca: 'Jelas, istilah penting' }],
  ['persen', 'gitu', 0.5, 'Sekitar *75 persen jenis*|tanaman pangan terbantu mereka.', { say: 'Sekitar tujuh puluh lima persen jenis tanaman pangan terbantu mereka.', baca: 'Tekan kata "jenis"' }],
  ['andai', 'gitu', 0.8, 'Andai mereka hilang?|Nasi sih *masih ada.*', { baca: 'Menenangkan', blok: 3 }],
  ['sepi', 'gitu', 0.4, 'Tapi buah, kopi, sama cokelat|*bisa jauh berkurang!*', { tag: 'surprised', baca: 'Khawatir' }],
  ['tahu', 'gitu', 0.7, 'Dan, *tahu nggak?*', { tag: 'whispers', baca: 'Berbisik' }],
  ['agas', 'gitu', 0.5, 'Penyerbuk andalan cokelat itu *agas*,|serangga *kecil banget!*', { baca: 'Takjub' }],
  ['maaf', 'gitu', 1.3, 'Maaf ya, kecil.|*Makasih cokelatnya.*', { baca: 'Lembut, tulus', blok: 4 }],
  ['nyamuk', 'tara', 0.6, 'Itu *nyamuk.*', { baca: 'Datar' }],
  ['tawa', 'gitu', 0.5, '', { tag: 'laugh' }], ['hal', 'gitu', 0.15, 'Oke, *kebongkar!*', { baca: 'Hangat, penutup' }],
];
// potongan tiap kalimat dalam rekaman, [dari, sampai] detik
const CUT = {
  hus: [0.00, 2.11], coba: [2.47, 4.01], cokelat: [34.62, 36.12], kaget: [4.40, 4.65], kokgitu: [37.41, 38.77],
  banyak: [6.93, 9.53], nama: [9.88, 11.30], persen: [11.70, 15.92], andai: [16.34, 19.17], sepi: [20.22, 23.07],
  tahu: [23.51, 24.07], agas: [24.65, 27.70], maaf: [28.15, 30.58], nyamuk: [36.53, 37.21], tawa: [30.85, 31.54],
  hal: [39.17, 40.73],
};

function serangga(kind) { // lebah, agas, atau nyamuk; kepala ke +x
  const s = new THREE.Group(), bee = kind === 'lebah', body = bee ? '#F7C65B' : '#6B5A52';
  if (bee) { ball(s, body, 0, 0, 0, 0.62, 0.45, 0.45); for (const x of [-0.28, 0.05]) mesh(new THREE.TorusGeometry(x ? 0.435 : 0.39, 0.07, 10, 30).rotateY(Math.PI / 2), toon(INK, 0), s, V(x)); ball(s, INK, 0.62, 0.05, 0, 0.3, 0.3, 0.3); }
  else { rod(s, body, [-0.7, -0.15, 0], [0.1, 0.05, 0], 0.09, 0.16); ball(s, body, 0.15, 0.1, 0, 0.26, 0.22, 0.22); ball(s, '#4A3D38', 0.45, 0.05, 0, 0.18, 0.18, 0.18); for (let i = 0; i < 6; i++) rod(s, INK, [0.1 - 0.1 * (i % 3), 0, 0], [0.3 - 0.3 * (i % 3), -0.6, i < 3 ? 0.3 : -0.3], 0.025, 0.02, 0); if (kind === 'nyamuk') rod(s, INK, [0.55, 0, 0], [1.05, -0.3, 0], 0.03, 0.012, 0); }
  for (const z of [0.15, -0.15]) ball(s, '#FFFFFF', bee ? 0.72 : 0.52, 0.13, z * (bee ? 1.5 : 0.9), bee ? 0.1 : 0.06, undefined, undefined, 0);
  const wings = [1, -1].map((z) => { const w = new THREE.Group(); w.position.set(0, bee ? 0.38 : 0.25, 0); ball(w, '#E4F5FA', -0.05, 0.35, 0.12 * z, 0.26, 0.46, 0.05, 0.003); s.add(w); return w; });
  s.userData.flap = (t) => wings.forEach((w, i) => { w.rotation.x = (i ? -1 : 1) * (0.6 + 0.5 * Math.sin(t * 70)); });
  return floating(s);
}
function bunga(color, h) {
  const s = new THREE.Group(); rod(s, '#5E9C41', [0, 0, 0], [0, h, 0], 0.11);
  ball(s, '#7CBF5B', 0.45, h * 0.45, 0, 0.5, 0.14, 0.25); ball(s, '#7CBF5B', -0.45, h * 0.6, 0, 0.5, 0.14, 0.25);
  const head = new THREE.Group(); head.position.set(0, h, 0.1); head.rotation.x = 0.25; s.add(head);
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; ball(head, color, Math.cos(a) * 0.78, Math.sin(a) * 0.78, 0, 0.46, 0.46, 0.13); }
  ball(head, '#F7C65B', 0, 0, 0.1, 0.5, 0.5, 0.2); s.userData.head = head; return s;
}
function buildKebun() {
  const s = new THREE.Group(); box(s, '#9CCB7A', 0, -0.4, 0, 60, 0.8, 16, 0.01, 0);
  const flowers = [['#F06FA0', 6.2, -3.1], ['#8F7AC9', 7.6, 0.1], ['#FC6A01', 6.4, 3.2]].map(([c, h, x], i) => { const f = bunga(c, h); f.position.set(x, 0, -1.6 - (i === 1 ? 0.8 : 0)); s.add(f); return f; });
  for (let i = 0; i < 26; i++) { const x = -6 + i * 0.48; rod(s, i % 2 ? '#6DAE55' : '#7CBF5B', [x, 0, -3 + rand(i)], [x + 0.2 * (rand(i, 2) - 0.5), 0.7 + rand(i, 3), -3 + rand(i)], 0.12, 0.02, 0.003); }
  s.userData.flowers = flowers; return s;
}
function buildMeja() { // piring raksasa berisi nasi, buah, kopi, cokelat
  const s = new THREE.Group(); box(s, '#EDC48F', 0, -0.4, 0, 60, 0.8, 16, 0.01, 0);
  const tray = new THREE.Group(); s.add(tray); floating(lathe(tray, '#FFFFFF', [[0, -0.2], [2.6, -0.2], [4.3, 0.25], [4.25, 0.35], [2.6, -0.02], [0, -0.02]], 0.0045, 72));
  const at = (x, z) => { const q = new THREE.Group(); q.position.set(x, 0.05, z); tray.add(q); return q; };
  const nasi = at(-0.1, -0.6), buah = at(-2.4, 0.5), kopi = at(1.6, 1.0), cokelat = at(2.7, -0.4);
  lathe(nasi, '#4DA3D9', [[0, 0], [0.6, 0], [1.25, 0.9], [1.2, 0.95], [0, 0.8]]); ball(nasi, '#FFFFFF', 0, 0.95, 0, 1.12, 0.75, 1.12);
  ball(buah, RED, 0, 0.6, 0, 0.62, 0.6, 0.62); rod(buah, '#7A4B28', [0, 1.1, 0], [0.1, 1.45, 0], 0.05); ball(buah, '#7CBF5B', 0.3, 1.35, 0, 0.26, 0.08, 0.14); ball(buah, '#FC9A2E', 0.95, 0.45, 0.5, 0.48);
  lathe(kopi, '#FFFFFF', [[0, 0], [0.42, 0], [0.6, 0.85], [0.55, 0.85], [0, 0.8]]); mesh(new THREE.TorusGeometry(0.27, 0.075, 10, 30), toon('#FFFFFF', 0.0045), kopi, V(0.68, 0.45)); lathe(kopi, '#5B3420', [[0, 0.82], [0.54, 0.82], [0.54, 0.84], [0, 0.84]], 0);
  box(cokelat, '#7A4A30', 0, 0.9, 0, 1.15, 1.6, 0.25, 0.06).rotation.z = -0.12; for (let i = 0; i < 6; i++) box(cokelat, '#8E5A3C', ((i % 2) - 0.5) * 0.52 + 0.05 * (Math.floor(i / 2) - 1), 0.9 + (Math.floor(i / 2) - 1) * 0.5, 0.14, 0.44, 0.4, 0.1, 0.04, 0.002).rotation.z = -0.12;
  floating(tray); s.userData = { tray, nasi, buah, kopi, cokelat }; return s;
}

export const { voice, renderAt, DURATION, CUES, LINES: SCRIPT } = await direct({
  lines: LINES, vo: 'audio/penyerbuk.wav', cut: CUT,
  beeps: (S, E) => [...every(0.1, 0.16, 12).map((t, i) => [t, i % 2 ? 210 : 235, 0.15]), [S.nama + 0.5, 1320, 0.12], ...[0.5, 0.9, 1.4].map((d) => [S.sepi + d, 420 - d * 80, 0.1]), [S.agas + 1.2, 1500, 0.08], ...every(S.maaf - 0.7, 0.14, 5).map((t) => [t, 640, 0.13]), [S.nyamuk + 0.75, 260, 0.05]],
  build({ S, E, DURATION, models, actor, add, grab, press }) {
    const TO_STUDIO = S.banyak - 0.4, TO_MEJA = S.andai - 0.45, TO_END = S.maaf - 0.95, SLAP = E.nyamuk + 0.1;
    const warung = add(buildWarung()), kebun = add(buildKebun()), meja = add(buildMeja()), bee = add(serangga('lebah')), agas = add(serangga('agas')), nyamuk = add(serangga('nyamuk'));
    const choc = add(new THREE.Group()); box(choc, '#7A4A30', 0, 0, 0, 0.62, 0.95, 0.14, 0.05); box(choc, RED, 0, -0.25, 0, 0.66, 0.5, 0.17, 0.04);
    const pollen = Array.from({ length: 14 }, (_, i) => ball(kebun, '#FFD94A', 0, 0, 0, 0.09, undefined, undefined, 0)); floating(kebun);
    const hold = { hands: { left: [1.05, 2.45, 0.1], right: [-1.3, 3.95, 1.0] }, poles: { left: [1, 0, -0.6], right: [-1, -0.5, 0] }, head: [0.08, -0.12, 0] };
    const swat = (y) => ({ ...hold, hands: { ...hold.hands, left: [1.2 + 0.4 * y, 4.7 + 0.5 * y, 0.9] }, poles: { left: [0.8, -1, 0], right: [-1, -0.5, 0] }, head: [-0.08, 0.15 * y, 0.08 * y] });
    const intro = {
      tara: actor('tara', { at: [2.6, 1.0, -0.3], phase: 0.8, looks: [[S.cokelat - 0.2, [0, -0.15, 0]]], blinks: every(1.1, 2.4, 6) }),
      gitu: actor('gitu', { at: [-1.7, 1.5, 0.3], start: hold, turns: [[S.kaget - 0.05, 0, 13]], moves: [...every(0.6, 0.38, 5).map((t, i) => [t, swat(i % 2 ? -1 : 1), 18, 0.7]), [S.coba, hold, 11, 0.75], [S.kaget, 'kaget', 15, 0.6, 0.1]], exprs: [[0, 'panic'], [S.coba - 0.1, 'confused'], [S.cokelat + 0.9, 'surprised']], blinks: every(S.coba + 0.5, 2.2, 4) }),
    };
    const kebunG = actor('gitu', { at: [0, 1.6, 0], scale: 0.72, moves: [[S.banyak, P.kiri, 12, 0.7], [S.banyak + 1.5, P.atas, 12, 0.7], [S.nama, 'eureka', 13, 0.65], [S.persen, P.atas, 12, 0.7], [S.persen + 1.6, P.sorak, 13, 0.65]], exprs: [[0, 'curious'], [S.nama, 'happy'], [S.persen, 'curious'], [S.persen + 1.6, 'surprised']], blinks: every(S.banyak + 1, 2.6, 7) });
    const mejaG = actor('gitu', { at: [0, 1.6, 0], scale: 0.72, moves: [[S.andai, 'mikir', 10, 0.8], [S.andai + 1.4, P.atas, 12, 0.7], [S.sepi + 0.4, 'kaget', 14, 0.62], [S.tahu - 0.1, P.bisik, 10, 0.8], [S.agas, P.atas, 12, 0.7], [S.agas + 1.9, P.angkat, 12, 0.7]], exprs: [[0, 'curious'], [S.andai + 1.4, 'happy'], [S.sepi + 0.4, 'panic'], [S.tahu - 0.1, 'curious'], [S.agas + 0.8, 'surprised']], blinks: every(S.andai + 1, 2.5, 7) });
    const outro = {
      tara: actor('tara', { at: [2.4, 1.0, -0.3], phase: 0.8, looks: [[S.nyamuk - 0.3, [0, -0.25, 0]], [S.tawa, [0, 0, 0]]], blinks: every(TO_END + 0.7, 2.4, 7) }),
      gitu: actor('gitu', { at: [-1.8, 1.4, 0.35], start: { hands: { left: [0.75, 3.6, 1.5], right: [-1.05, 2.45, 0.1] }, poles: { left: [1, -0.5, 0], right: [-1, 0, -0.6] }, head: [0.08, 0.15, 0] }, moves: [[SLAP - 0.12, { hands: { left: [0.55, 3.45, 1.35], right: [0.35, 3.55, 1.4] }, poles: { left: [1, -0.5, 0], right: [-1, -0.4, 0] }, head: [0.12, 0.05, 0] }, 24, 0.8], [S.tawa + 0.1, P.angkat, 12, 0.66]], exprs: [[0, 'happy'], [S.nyamuk + 0.3, 'surprised'], [S.tawa, 'laughing'], [S.hal - 0.05, 'happy'], [E.hal + 0.15, 'laughing']], blinks: every(TO_END + 0.5, 2.1, 6) }),
    };
    const SKY = new THREE.Color('#BDE7F0'), WALL = new THREE.Color('#F6D9B0'), GRAY = new THREE.Color('#DCCFBE'), hide = () => { for (const o of [bee, agas, nyamuk, choc]) o.visible = false; };
    const hop = [-3.1, 0.1, 3.2], hopY = [6.2, 7.6, 6.4];
    return {
      cues: { TO_STUDIO, TO_MEJA, TO_END, SLAP },
      scenes: [
        { from: 0, set: warung, bg: SKY, cast: intro, update(t) { hide(); bee.visible = choc.visible = true; bee.scale.setScalar(0.9); const far = smooth(S.coba + 0.6, S.cokelat, t); bee.position.set(-1.7 + 2.3 * Math.cos(t * 3.1) + 1.5 * far, 7.6 + 0.7 * Math.sin(t * 5.3) + 2.2 * far, 2.0 + 0.6 * Math.sin(t * 3.1)); bee.rotation.y = Math.sin(t * 3.1) > 0 ? Math.PI - 0.4 : 0.4; bee.userData.flap(t); }, after() { grab('gitu', 'R', choc, 'cokelat', 'side_hold', { rot: [-0.08, models.gitu.rotation.y, 0.04] }); } },
        { from: TO_STUDIO, set: kebun, bg: SKY, cast: { gitu: kebunG }, update(t) { hide(); bee.visible = true; bee.scale.setScalar(1.15);
          const u = Math.max(0, (t - S.banyak - 0.2) / 1.5), n = Math.floor(u) % 4, seq = [0, 1, 2, 1, 0], k = smooth(0.35, 1, u % 1), a = seq[n], b = seq[n + 1];
          bee.position.set(mix(hop[a], hop[b], k), mix(hopY[a], hopY[b], k) + 0.75 + 0.9 * Math.sin(Math.PI * k) + 0.06 * Math.sin(t * 20), -0.3); bee.rotation.y = b > a ? 0.35 : Math.PI - 0.35; bee.userData.flap(t);
          kebun.userData.flowers.forEach((f, i) => { f.rotation.z = 0.03 * Math.sin(t * 1.6 + i); });
          pollen.forEach((p, i) => { const w = i * 2.4, r = 0.35 + 0.5 * rand(i), fall = (t * 0.7 + rand(i, 2)) % 1; p.position.set(bee.position.x + Math.cos(w) * r - (b > a ? 1 : -1) * 0.5 * fall, bee.position.y - 0.35 - 1.1 * fall, bee.position.z + 0.3 + 0.3 * Math.sin(w)); p.scale.setScalar(Math.max(0.01, k > 0.02 && k < 0.98 ? 1 - fall : 0.01)); }); } },
        { from: TO_MEJA, set: meja, bg: (t) => WALL.clone().lerp(GRAY, smooth(S.sepi, S.sepi + 1.5, t) * (1 - smooth(S.agas - 0.2, S.agas + 0.4, t))), cast: { gitu: mejaG }, update(t) { hide(); const { tray, nasi, buah, kopi, cokelat } = meja.userData, up = 6 * smooth(S.tahu - 0.2, S.tahu + 0.2, t) * (1 - smooth(S.agas - 0.2, S.agas + 0.3, t)), alone = smooth(S.agas - 0.2, S.agas + 0.1, t);
          tray.position.set(0, 7.3 + up + 0.08 * Math.sin(t * 2), -0.5); tray.rotation.set(0.32, 0.08 * Math.sin(t * 1.2), 0); tray.scale.setScalar(pop(TO_MEJA + 0.1, t));
          const lose = (at) => 1 - 0.68 * smooth(at, at + 0.35, t); place(nasi, (1 + 0.15 * show(S.andai + 1.5, S.andai + 2, t)) * (1 - alone)); place(buah, lose(S.sepi + 0.5) * (1 - alone)); place(kopi, lose(S.sepi + 0.9) * (1 - alone)); place(cokelat, mix(lose(S.sepi + 1.4), 1.5, alone)); cokelat.position.x = mix(2.7, 0, alone);
          agas.visible = t > S.agas + 0.7; const k = smooth(S.agas + 0.7, S.agas + 1.6, t); agas.scale.setScalar(0.42); agas.position.set(mix(5, 1.45, k) + 0.2 * Math.sin(t * 5), mix(11, 9.5, k) + 0.2 * Math.sin(t * 7), 1.6); agas.rotation.y = Math.PI - 0.4; agas.userData.flap(t); } },
        { from: TO_END, set: warung, bg: SKY, cast: outro, update() { hide(); }, after(t) { nyamuk.visible = t < SLAP; const h = V(0, 0).setFromMatrixPosition(press('gitu', 'L', undefined, { telapak: [0, 1, 0.12], jari: [-0.75, 0.05, 0.6] })), k = smooth(TO_END, S.maaf - 0.1, t); nyamuk.scale.setScalar(0.62); nyamuk.position.set(mix(2.5, h.x + 0.1, k), mix(9, h.y + 0.4, k) + (k < 1 ? 0.3 * Math.sin(t * 8) : 0), h.z);
          press('gitu', 'R', h.clone().add(V(0, 0.09)), { telapak: [0, -1, 0], jari: [0.8, 0, 0.5], k: smooth(SLAP - 0.1, SLAP, t) * (1 - smooth(S.tawa + 0.05, S.tawa + 0.35, t)) }); nyamuk.rotation.y = Math.PI - 0.5; nyamuk.userData.flap(k < 1 ? t : 0); } },
      ],
      shots: [['potong', 0], [0, 0.1, 6.4, 18.4], [S.coba, 0.2, 6.2, 16.8], [E.cokelat, 0.3, 6.0, 16], [S.kaget + 0.35, -1.7, 5.5, 8.6], [TO_STUDIO, -1.7, 5.6, 7.8],
        ['potong', TO_STUDIO], [TO_STUDIO, 0, 6.6, 19.6], [S.banyak + 1, 0, 6.6, 18.2], [TO_MEJA, 0, 6.6, 17.6], ['potong', TO_MEJA], [TO_MEJA, 0, 6.4, 19], [S.andai + 1, 0, 6.4, 17.8], [E.sepi, 0, 6.4, 17.2], [S.tahu + 0.15, 0, 4.0, 8.4], [E.tahu, 0, 4.0, 8.0], [S.agas + 0.5, 0, 6.5, 17.6], [TO_END, 0, 6.5, 16.6],
        ['potong', TO_END], [TO_END, 0.1, 6.2, 17.4], [S.maaf + 0.6, -0.9, 5.4, 12.6], [E.maaf, -0.8, 5.4, 12.2], [S.nyamuk + 0.2, 0.1, 5.6, 14.8], [S.tawa, 0.1, 5.8, 15.4], [S.hal + 0.1, 0, 7.6, 19.5], [DURATION, 0, 7.7, 19.9]],
      overlay(t) {
        stamp('PENYERBUK', W / 2, 1610, 120, show(S.nama + 0.45, S.persen - 0.1, t), TEAL); stamp('75% JENIS', W / 2, 1610, 130, show(S.persen + 0.4, TO_MEJA - 0.3, t), ORANGE); stamp('AGAS', W / 2, 1610, 150, show(S.agas + 1.1, TO_END - 0.3, t), ORANGE); stamp('PLAK!', 420, 1560, 150, show(SLAP, SLAP + 0.5, t), RED);
        if (t >= TO_STUDIO && t < TO_END) note([t < TO_MEJA ? 'Sumber: FAO. 75% dari jenis tanaman, bukan jumlah makanan' : 'Sumber: FAO. Ukuran cuma ilustrasi'], W / 2, 1765, t > S.tahu - 0.1 && t < S.agas + 0.4 ? 0 : smooth(TO_STUDIO + 0.3, TO_STUDIO + 0.6, t));
      },
    };
  },
});
