// Episode "Kok kata 'GRATIS' bikin kita susah nolak?". Semua gerak dihitung dari waktu (renderAt).
import * as THREE from 'three';
import { buildGitu, CAST } from './gitu.js';
import { buildWarung } from './warung.js';
import { buildPhone } from './pantai.js';
import { buildBigPhone, buildCokelat, buildPaket, buildSock, slot } from './cokelat.js';
import { Actor, clamp, mix, pop, smooth } from './gerak.js';
import { W, H, FPS, RATE, buildStage, shadowed, timeline, mixVoice, mouths, frameCamera, buildCap, capLines, CAP, canvas, g, card, stamp, note, show, wipe, RED, ORANGE, TEAL } from './alat.js';

// BELUM ADA VO. Setelah rekaman jadi: isi VO dengan 'audio/gratis.wav', lalu ganti "dari" dan "sampai" tiap kalimat
// dengan detik di rekaman. Adegan, subtitle, dan mulut ikut menyesuaikan sendiri. Sekarang "sampai" = perkiraan lama bicara.
const VO = null;
// [kunci, siapa, dari, sampai, jeda sebelum]
const PHRASES = [
  ['yah', 'gitu', 0, 1.9, 0.5], ['eh', 'gitu', 0, 0.35, 0.7], ['tambah', 'gitu', 0, 1.8, 0.15], ['ongkir', 'gitu', 0, 1.1, 0.15],
  ['lho', 'gitu', 0, 0.3, 1.4], ['keluar', 'gitu', 0, 2.4, 0.25], ['kaget', 'gitu', 0, 0.4, 0.25], ['kokgitu', 'gitu', 0, 0.6, 0.05],
  ['dulu', 'gitu', 0, 2.4, 0.9], ['enak', 'gitu', 0, 2.0, 0.4], ['biasa', 'gitu', 0, 1.9, 0.3], ['pilih', 'gitu', 0, 2.3, 0.45], ['turun', 'gitu', 0, 2.1, 0.8], ['jadi', 'gitu', 0, 1.5, 0.3],
  ['kebalik', 'gitu', 0, 1.8, 0.6], ['ambil', 'gitu', 0, 2.2, 0.4], ['selisih', 'gitu', 0, 2.5, 0.6], ['rugi', 'gitu', 0, 3.0, 0.7], ['tanya', 'gitu', 0, 1.6, 0.6], ['mau', 'gitu', 0, 2.4, 0.25],
  ['kaus', 'tara', 0, 2.3, 1.3], ['muat', 'gitu', 0, 2.6, 0.6], ['emang', 'tara', 0, 1.1, 0.5], ['tawa', 'gitu', 0, 0.5, 0.3], ['hal', 'gitu', 0, 2.8, 0.15],
];
const time = timeline(PHRASES), { S, E } = time, SILENT = new Set(['kaget', 'tawa']);
export const DURATION = time.DURATION;
const PROMO = S.eh - 0.1, ADD = E.ongkir + 0.4, TO_STUDIO = S.dulu - 0.4, FLIP_A = S.turun + 1.1, FREE = S.jadi + 0.75;
const DROP = S.mau + 0.35, TO_END = S.kaus - 0.95, TOSS = S.muat - 0.4, LAND = TOSS + 0.5;
export const voice = await mixVoice(VO, PHRASES, time, SILENT, [
  [PROMO, 1320, 0.09], [PROMO + 0.1, 1760, 0.16], [ADD, 900, 0.06], [FLIP_A, 700, 0.07], [FREE, 1320, 0.09], [FREE + 0.1, 1760, 0.2], [DROP + 0.8, 170, 0.12], [LAND, 520, 0.07], [S.hal + CAP, 150, 0.16],
]);
export const sampleRate = RATE;
export { canvas, W, H, FPS };
const mouthAt = VO ? mouths(voice, PHRASES, time, SILENT) : (t, who, rest) => { // tanpa rekaman: mulut bergerak dengan pola tetap
  if (!PHRASES.some(([key, name]) => name === who && !SILENT.has(key) && t >= S[key] && t < E[key])) return undefined;
  return ['open', 'half', 'open', rest, 'half', 'open', 'half'][Math.floor(t * 8) % 7];
};

// ---------- panggung ----------
const { scene, camera, renderer, draw } = buildStage();
const warung = shadowed(buildWarung()), studio = shadowed(buildCokelat()), big = shadowed(buildBigPhone()), phone = shadowed(buildPhone()), paket = shadowed(buildPaket());
const socks = [shadowed(buildSock()), shadowed(buildSock())];
const { enak, biasa, truffle, bar, tagA, tagB, stands, crowd, diff, mystery, free } = studio.userData;
for (const o of [big, enak, biasa, tagA, tagB, diff, mystery, free]) o.traverse((m) => { m.castShadow = m.receiveShadow = false; }); // yang melayang tidak menggelapkan latar
for (const p of crowd) p.traverse((m) => { m.receiveShadow = false; });
scene.add(warung, studio, big, phone, paket, ...socks);
const models = { gitu: buildGitu(), tara: buildGitu({ look: CAST.tara }) };
for (const m of Object.values(models)) scene.add(shadowed(m, false));
const cap = await buildCap(scene, camera);

// ---------- pemeran ----------
const every = (from, gap, n) => Array.from({ length: n }, (_, i) => from + i * gap);
const OUT = { left: [1, 0, -0.6], right: [-1, 0, -0.6] }, DOWN = { left: [0.6, -1, -0.3], right: [-0.6, -1, -0.3] };
const P = {
  lihat: { hands: { left: [0.95, 2.6, 0.35], right: [-0.4, 3.5, 1.3] }, poles: { left: OUT.left, right: [-1, -0.6, 0] }, head: [0.12, -0.1, 0.05] },
  pencet: { hands: { left: [0.05, 3.75, 1.45], right: [-0.4, 3.5, 1.3] }, poles: { left: [1, -0.5, 0], right: [-1, -0.6, 0] }, head: [0.12, -0.05, 0] },
  girang: { hands: { left: [1.5, 4.95, 0.55], right: [-0.6, 3.9, 1.3] }, poles: { left: [0.8, -1, 0], right: [-1, -0.7, 0] }, head: [-0.1, 0, 0.06] },
  angkat: { hands: { left: [1.6, 3.15, 0.85], right: [-1.6, 3.15, 0.85] }, poles: DOWN, head: [0, 0, 0.1] },
  atas: { hands: { left: [1.55, 4.75, 0.75], right: [-1.05, 2.45, 0.1] }, poles: { left: [0.7, -1, 0], right: OUT.right }, head: [-0.12, 0.12, 0], point: 'left' },
  kiri: { hands: { left: [1.05, 2.45, 0.1], right: [-1.6, 4.55, 0.8] }, poles: { left: OUT.left, right: [-0.7, -1, 0] }, head: [-0.1, -0.15, 0], point: 'right' },
  sorak: { hands: { left: [1.5, 4.95, 0.55], right: [-1.5, 4.95, 0.55] }, poles: { left: [0.8, -1, 0], right: [-0.8, -1, 0] }, head: [-0.16, 0, 0] },
  bisik: { hands: { left: [1.05, 2.45, 0.1], right: [-1.05, 4.45, 1.05] }, poles: { left: OUT.left, right: [-1, -0.6, 0] }, head: [0.03, 0.12, -0.12], lean: 0.12 },
  ambil: { hands: { left: [1.05, 2.4, 0.1], right: [-0.75, 2.5, 1.1] }, poles: { left: OUT.left, right: [-1, 0, 0] }, head: [0.2, -0.15, 0] },
  pamer: { hands: { left: [1.05, 2.4, 0.1], right: [-1.3, 4.3, 1.15] }, poles: { left: OUT.left, right: [-0.8, -1, 0] }, head: [0, -0.15, 0.04] },
};
const warungCast = {
  tara: new Actor(models.tara, { at: [2.2, 1.0, -0.25], start: P.ambil, phase: 0.8,
    moves: [[S.kaus - 0.4, P.pamer, 11, 0.72], [S.tawa, 'diam', 9, 0.85]],
    looks: [[TOSS, [0.12, -0.15, 0]], [S.emang - 0.1, [0.02, 0.15, -0.06]]], blinks: every(TO_END + 0.6, 2.4, 8) }),
  gitu: new Actor(models.gitu, { at: [-2.1, 1.2, 0.45], start: P.lihat,
    turns: [[S.kaget - 0.05, 0, 13], [TO_END, 0.5, 30], [S.tawa - 0.1, 0.1, 9]],
    moves: [[S.eh - 0.05, P.girang, 14, 0.62], [S.ongkir + 0.6, P.pencet, 13, 0.75], [ADD + 0.25, P.lihat, 11, 0.8], [S.keluar + 0.9, P.angkat, 12, 0.66], [S.kaget, 'kaget', 15, 0.6, 0.1],
      [TO_END, 'diam', 20, 0.9, 0], [S.kaus + 0.9, 'kaget', 14, 0.62], [TOSS + 0.1, 'diam', 10, 0.8], [S.muat + 0.5, 'mikir', 10, 0.8], [S.tawa, P.angkat, 12, 0.66]],
    looks: [[S.lho - 0.1, [0, 0.15, 0]], [S.kaget, [0, 0, 0]], [LAND - 0.2, [0.28, 0.12, 0]], [S.emang, [0, 0.1, 0]], [S.tawa, [0, 0, 0]]], hops: [S.eh + 0.05],
    exprs: [[0, 'confused'], [S.eh - 0.08, 'surprised'], [S.tambah, 'happy'], [ADD + 0.5, 'surprised'], [S.keluar, 'confused'], [S.kaget, 'surprised'], [TO_END, 'happy'], [S.kaus + 0.85, 'surprised'], [S.muat - 0.1, 'confused'], [S.tawa, 'laughing'], [S.hal - 0.05, 'happy'], [E.hal + 0.15, 'laughing']],
    blinks: [1.4, S.tambah + 0.9, S.keluar + 0.5, S.kaus + 0.3, S.muat + 1.5, S.hal + 1.1] }),
};
const SC = 0.72;
const studioCast = {
  gitu: new Actor(models.gitu, { at: [0, 1.4, 0], scale: SC, start: 'diam',
    moves: [[S.dulu + 0.3, P.angkat, 11, 0.75], [S.enak - 0.05, P.kiri, 12, 0.7], [S.biasa - 0.05, P.atas, 12, 0.7], [S.pilih, P.kiri, 12, 0.7], [S.turun, 'mikir', 10, 0.8], [FREE - 0.1, P.sorak, 14, 0.6],
      [S.kebalik - 0.05, 'kaget', 14, 0.62], [S.ambil, P.atas, 12, 0.7], [S.selisih, 'mikir', 10, 0.8], [S.selisih + 1.3, P.angkat, 12, 0.66], [S.rugi - 0.1, P.bisik, 10, 0.8], [S.rugi + 1.5, P.sorak, 11, 0.7], [S.tanya - 0.05, 'eureka', 13, 0.65], [DROP + 0.3, 'mikir', 10, 0.8]],
    looks: [[TO_STUDIO, [-0.06, 0, 0]], [S.rugi - 0.1, [0, 0, 0]], [S.tanya, [-0.05, 0, 0]]], hops: [FREE + 0.05],
    exprs: [[0, 'happy'], [S.enak, 'happy'], [S.biasa, 'curious'], [S.pilih, 'happy'], [S.turun, 'curious'], [FREE, 'eureka'], [S.kebalik, 'surprised'], [S.ambil + 0.4, 'curious'], [S.selisih, 'confused'], [S.rugi - 0.1, 'curious'], [S.rugi + 1.5, 'happy'], [S.tanya, 'eureka'], [DROP + 0.3, 'confused']],
    blinks: every(S.dulu + 1.0, 2.7, 14) }),
};

// ---------- kamera ----------
const SHOTS = [
  ['potong', 0], [0, 0, 6.5, 18.8], [E.yah, 0, 6.4, 17.8], [ADD - 0.3, 0.2, 6.4, 17.4], [ADD + 0.9, 0.5, 6.4, 16.8], [E.keluar, 0.4, 6.3, 16.6], [S.kaget + 0.35, -2.1, 5.5, 8.6], [TO_STUDIO, -2.1, 5.6, 7.8],
  ['potong', TO_STUDIO], [TO_STUDIO, 0, 6.4, 19], [S.dulu + 1.3, 0, 6.5, 17.6], [E.jadi, 0, 6.5, 17.2], [S.kebalik + 0.5, 0, 6.0, 17.8], [E.ambil, 0, 6.2, 17.4], [E.selisih, 0, 6.5, 17.2],
  [S.rugi + 0.2, 0, 4.0, 8.6], [S.rugi + 1.1, 0, 4.0, 8.2], [S.rugi + 1.75, 0, 6.5, 17], [TO_END, 0, 6.5, 16.4],
  ['potong', TO_END], [TO_END, 0, 6.3, 18], [S.kaus, 0.2, 5.8, 15.6], [S.kaus + 1.4, 0.3, 5.7, 14.8], [TOSS, 0.1, 5.5, 14.8], [LAND + 0.25, -1.1, 4.1, 12], [E.muat, -1.1, 4.2, 11.6], [S.emang + 0.1, 0, 5.6, 15], [S.tawa, 0, 5.8, 15.4], [S.hal + 0.1, 0, 7.6, 19.5], [DURATION, 0, 7.7, 19.9],
];

// ---------- teks ----------
const SUBS = [ // [kalimat awal, kalimat akhir, baris]
  ['yah', 'yah', ['Yah, ongkirnya', '*dua belas ribu.*']], ['eh', 'eh', ['*Eh!*']], ['tambah', 'tambah', ['Tambah belanja', '*tiga puluh ribu*,']], ['ongkir', 'ongkir', ['ongkirnya *gratis!*']],
  ['lho', 'lho', ['Lho?']], ['keluar', 'keluar', ['Kok aku malah keluar', 'uang *lebih banyak?*']],
  ['dulu', 'dulu', ['Dulu ada eksperimen', '*jualan cokelat.*']], ['enak', 'enak', ['Cokelat enak, *15 sen.*']], ['biasa', 'biasa', ['Cokelat biasa, *1 sen.*']], ['pilih', 'pilih', ['Kebanyakan pembeli', 'pilih *yang enak.*']],
  ['turun', 'turun', ['Terus, dua-duanya', '*turun 1 sen.*']], ['jadi', 'jadi', ['Yang biasa jadi *gratis!*']], ['kebalik', 'kebalik', ['Pilihannya langsung', '*kebalik!*']], ['ambil', 'ambil', ['Kebanyakan malah', 'ambil *yang gratis.*']],
  ['selisih', 'selisih', ['Padahal, selisih harganya', '*tetap sama.*']], ['rugi', 'rugi', ['Soalnya, gratis itu rasanya', '*nggak ada ruginya.*']], ['tanya', 'tanya', ['Makanya, coba *tanya dulu:*']], ['mau', 'mau', ['kalau nggak gratis,', 'aku *tetap mau*, nggak?']],
  ['kaus', 'kaus', ['Terus, *kaus kaki bayi* ini', 'buat siapa?']], ['muat', 'muat', ['Hmm... buat kakiku,', '*muat nggak, ya?*']], ['emang', 'emang', ['Ya *emang gitu.*']],
];
function overlay(t) {
  if (t < TO_STUDIO) {
    note(['Harga', 'cuma contoh'], 200, 600, smooth(0.2, 0.5, t) * (1 - smooth(S.kaget - 0.1, S.kaget + 0.1, t)));
    stamp('+Rp18.000', 640, 1530, 130, show(S.keluar + 0.7, S.kaget - 0.05, t), RED);
  } else if (t < TO_END) {
    card(['Shampanier, Mazar & Ariely, 2007', 'eksperimen di Amerika'], 1560, show(S.dulu + 0.7, S.enak - 0.1, t), 40);
    note(['Jumlah orang', 'cuma ilustrasi'], 548, 600, smooth(S.pilih, S.pilih + 0.3, t) * (1 - smooth(S.selisih - 0.3, S.selisih - 0.1, t)));
    for (const x of [275, 805]) stamp('-1 sen', x, 1090, 84, show(S.turun + 0.8, S.jadi, t), RED);
    stamp('KEBALIK!', W / 2, 1610, 130, show(S.kebalik + 0.7, S.ambil + 0.1, t), RED);
    stamp('SAMA!', W / 2, 1610, 140, show(S.selisih + 1.75, S.rugi - 0.3, t), TEAL);
  }
  for (const [a, b, lines] of SUBS) {
    const next = SUBS.find((s) => S[s[0]] > S[a]), end = Math.min(E[b] + 0.3, next ? S[next[0]] : Infinity);
    if (t >= S[a] && t < end) card(lines, 330, 0.85 + 0.15 * pop(S[a], t, 0.2), 50);
  }
  if (t >= S.kokgitu - 0.03 && t < TO_STUDIO + 0.02) stamp('KOK GITU?', W / 2, 1400, 170, pop(S.kokgitu - 0.03, t, 0.32), ORANGE);
  capLines(t, S.hal, W / 2, 440, 345);
  for (const at of [TO_STUDIO, TO_END]) wipe(at, t);
}

// ---------- adegan ----------
const place = (o, k) => { o.visible = k > 0.01; o.scale.setScalar(Math.max(0.01, k)); };
const flip = (tag, at, t, before, after) => { // label berputar sekali, isinya berganti saat tipis
  const k = smooth(at - 0.18, at + 0.18, t);
  tag.rotation.y = k < 0.5 ? Math.PI * k : Math.PI * (k - 1);
  tag.userData.draw(k < 0.5 ? before : after);
};
const FROM = [-1, -1, -1, -1, -1, -1, -1, 1, 1, 1]; // tujuh memilih yang enak, tiga yang biasa
function studioAt(t) {
  const float = (p) => 0.08 * Math.sin(t * 2 + p), shop = show(S.dulu + 0.8, S.selisih - 0.15, t);
  place(enak, shop); place(biasa, show(S.dulu + 1.1, S.selisih - 0.15, t));
  enak.position.y = 9 + float(0); biasa.position.y = 9 + float(1.5);
  truffle.rotation.set(0.12, t * 0.5, 0); bar.rotation.set(0.05, 0.35 * Math.sin(t * 1.2), 0.04 * Math.sin(t));
  biasa.position.y += 0.35 * Math.abs(Math.sin((t - FREE) * 7)) * (t > FREE ? Math.exp(-2 * (t - FREE)) : 0);
  place(tagA, show(S.enak + 0.8, S.selisih - 0.15, t)); place(tagB, show(S.biasa + 0.8, S.selisih - 0.15, t));
  flip(tagA, FLIP_A, t, { str: '15 sen' }, { str: '14 sen' }); flip(tagB, FREE, t, { str: '1 sen' }, { str: 'GRATIS', hot: 1 });
  const seat = smooth(S.pilih - 0.45, S.pilih - 0.1, t) * (1 - smooth(S.rugi - 0.45, S.rugi - 0.2, t));
  stands.forEach((s) => { s.visible = seat > 0.01; s.scale.y = Math.max(0.01, seat); });
  crowd.forEach((p, i) => {
    const n = FROM[i] < 0 ? i : i - 7, at = S.pilih - 0.05 + i * 0.12, fall = clamp((t - at) / 0.35), a = slot(FROM[i], n);
    p.visible = t > at && seat > 0.01; p.scale.setScalar(Math.max(0.01, t < S.selisih ? Math.min(1, fall * 3) : seat));
    p.position.copy(a); p.position.y += 3.5 * (1 - fall * fall); p.rotation.set(0, 0, 0);
    if (FROM[i] < 0 && n >= 3) { // empat orang pindah ke yang gratis, melompat lewat belakang Gitu
      const start = S.kebalik + 0.05 + (6 - n) * 0.22, u = clamp((t - start) / 0.9), k = smooth(0, 1, u), hop = 3;
      p.position.lerpVectors(a, slot(1, n), k); p.position.z -= 1.2 * Math.sin(Math.PI * u);
      p.position.y += (u < 1 ? 0.9 : 0) * Math.abs(Math.sin(Math.PI * hop * u)); p.rotation.z = -0.2 * Math.sin(Math.PI * u);
    }
    if (fall === 1) p.position.y += 0.07 * Math.abs(Math.sin(t * 4 + i * 1.3));
  });
  place(diff, show(S.selisih + 0.05, S.rugi - 0.3, t)); diff.position.y = 8.2 + float(0); diff.rotation.y = 0.05 * Math.sin(t * 1.4);
  const r = (v) => Math.round(v * 20) / 20;
  diff.userData.draw({ a: r(smooth(S.selisih + 0.8, S.selisih + 1.0, t)), b: r(smooth(S.selisih + 1.4, S.selisih + 1.6, t)) });
  place(mystery, show(S.rugi + 1.55, TO_END + 1, t)); mystery.position.y = 8.3 + float(0); mystery.rotation.y = 0.18 * Math.sin(t * 1.3);
  const d = Math.max(0, t - DROP); // label GRATIS copot dan jatuh
  place(free, d < 1.4 ? pop(S.rugi + 1.75, t) * (1 + 0.04 * Math.sin(t * 9) * (d ? 0 : 1)) : 0);
  if (t < S.rugi + 1.75) free.visible = false;
  free.position.set(-0.6 * d, 7.7 + float(0) + 1.2 * d - 9 * d * d, 1.0 + 1.6 * Math.min(1, d * 2)); free.rotation.z = -0.07 + 1.1 * d;
}

const palm = (name, side, v) => models[name].userData.bones[`elbow${side}`].children[0].localToWorld(v);
function warungProps(t) { // dihitung setelah pose
  phone.visible = t < TO_STUDIO;
  if (phone.visible) {
    const turn = models.gitu.rotation.y; phone.position.copy(palm('gitu', 'R', new THREE.Vector3(-1.05, 2.3, 0.05)));
    phone.position.y += 0.4; phone.position.x += 0.12 * Math.sin(turn); phone.position.z += 0.12 * Math.cos(turn) + 0.12; phone.rotation.set(0, turn, 0);
  }
  const held = palm('tara', 'R', new THREE.Vector3(-1.05, 2.3, 0.05)); held.z += 0.25;
  socks.forEach((s, i) => {
    s.visible = t > TO_END; s.scale.setScalar(1.25);
    s.position.copy(held); s.position.x += i ? 0.24 : -0.24; s.position.y -= 0.55; s.rotation.set(0, -0.9, (i ? 0.12 : -0.12) + 0.08 * Math.sin(t * 5));
    if (i || t < TOSS) return;
    const u = clamp((t - TOSS) / (LAND - TOSS)), toe = new THREE.Vector3(-0.98, 0.42, 1.55); // mendarat di ujung jari kaki Gitu
    s.position.lerp(toe, u); s.position.y += 2.2 * Math.sin(Math.PI * u) + 0.18 * Math.abs(Math.sin((t - LAND) * 12)) * (u === 1 ? Math.exp(-5 * (t - LAND)) : 0);
    s.rotation.set(0, mix(-0.9, 1.05, u), Math.PI * 2 * u);
  });
}
function bigPhoneAt(t) {
  place(big, show(0.15, S.kaget - 0.05, t));
  big.position.set(2.3, 7.0 + 0.08 * Math.sin(t * 2), 1.4); big.rotation.set(0, -0.14 + 0.04 * Math.sin(t * 1.3), 0.02 * Math.sin(t * 1.7));
  const press = Math.exp(-((t - ADD) ** 2) / 0.004); big.scale.multiplyScalar(1 - 0.05 * press);
  const r = (v) => Math.round(v * 50) / 50;
  big.userData.draw({ promo: r(t > ADD ? 0 : pop(PROMO, t) * (1 + (t > PROMO + 0.4 ? 0.03 * Math.sin(t * 9) : 0))), added: r(smooth(ADD, ADD + 0.2, t)), total: 37000 + Math.round(18 * smooth(ADD + 0.25, ADD + 0.95, t)) * 1000 });
}
const SKY = new THREE.Color('#BDE7F0'), WALL = new THREE.Color('#F6D9B0');

export function renderAt(t) {
  const busy = t >= TO_STUDIO && t < TO_END, cast = busy ? studioCast : warungCast;
  warung.visible = !busy; studio.visible = busy; big.visible = phone.visible = false; paket.visible = t >= TO_END;
  socks.forEach((s) => { s.visible = false; });
  scene.background = busy ? WALL : SKY;
  if (busy) studioAt(t); else if (t < TO_STUDIO) bigPhoneAt(t);
  paket.position.set(0.75, 0, 1.9); paket.rotation.y = -0.12;
  for (const name of Object.keys(models)) {
    const actor = name === 'tara' && t < TO_END ? null : cast[name]; // Tara baru datang bersama paketnya
    models[name].visible = !!actor;
    if (!actor) continue;
    const rest = name === 'tara' ? 'flat' : 'smile', mouth = mouthAt(t, name, rest) || (name === 'tara' ? 'flat' : undefined);
    const laugh = name === 'gitu' && ((t > S.tawa && t < E.tawa) || t > E.hal + 0.15) ? Math.sin(t * 25) : 0;
    actor.update(t, { mouth, shake: laugh });
  }
  frameCamera(camera, SHOTS, t);
  const hit = t - S.hal - CAP; // layar ikut bergetar saat dicap
  if (hit > 0) camera.position.y += 0.22 * Math.exp(-10 * hit) * Math.sin(42 * hit);
  cap(t, S.hal);
  scene.updateMatrixWorld();
  if (!busy) { warungProps(t); for (const o of [phone, ...socks]) o.updateMatrixWorld(); }
  draw();
  g.drawImage(renderer.domElement, 0, 0);
  overlay(t);
}
export const CUES = { S, E, PROMO, ADD, TO_STUDIO, FLIP_A, FREE, DROP, TO_END, TOSS, LAND, PHRASES };
