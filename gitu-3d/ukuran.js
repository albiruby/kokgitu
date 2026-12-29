// Episode "Kok ukuran paling gede kelihatan paling untung?".
import * as THREE from 'three';
import { mesh, toon } from './gitu.js';
import { box, board, text } from './toko.js';
import { INK, RED, ORANGE, TEAL, GREEN, W, stamp, note, show } from './alat.js';
import { direct, label, P, V, ball, rod, lathe, place, every, rand, floating, buildPanggung, clamp, mix, pop, smooth } from './episode.js';

const LINES = [
  ['kecil', 'gitu', 0.6, 'Popcorn kecil, *20 ribu.*', { say: 'Popcorn kecil, dua puluh ribu.', baca: 'Membaca menu, santai', blok: 1 }],
  ['sedang', 'gitu', 0.25, 'Sedang, *40 ribu.*', { say: 'Sedang, empat puluh ribu.', baca: 'Sedikit meringis' }],
  ['besar', 'gitu', 0.35, 'Besar, cuma *45 ribu?!*', { say: 'Besar, cuma empat puluh lima ribu?!', tag: 'excited', baca: 'Kaget senang' }],
  ['deh', 'gitu', 0.3, 'Yang *besar*, deh!', { baca: 'Yakin banget' }],
  ['tadi', 'tara', 0.5, 'Tadi katanya|mau yang *kecil.*', { baca: 'Datar, cuek' }],
  ['kaget', 'gitu', 0.4, '', { tag: 'gasp' }], ['kokgitu', 'gitu', 0.05, '*Bentar, bongkar dulu!*', { baca: 'Frasa khas, paling ekspresif' }],
  ['coba', 'gitu', 0.9, 'Coba, yang *sedang*|kita singkirin dulu.', { baca: 'Mulai menjelaskan', blok: 2 }],
  ['mahal', 'gitu', 0.5, 'Nah, yang besar|jadi kerasa *mahal.*', { baca: 'Pelan, tekan "mahal"' }],
  ['balik', 'gitu', 0.5, 'Begitu yang sedang|*masuk lagi*,', { baca: 'Menggantung' }],
  ['untung', 'gitu', 0.25, 'yang besar tiba-tiba|kelihatan *untung!*', { tag: 'surprised', baca: 'Heran' }],
  ['umpan', 'gitu', 0.6, 'Ini namanya *efek umpan.*', { baca: 'Jelas, istilah penting' }],
  ['tahu', 'gitu', 0.7, 'Tapi, *tahu nggak?*', { tag: 'whispers', baca: 'Berbisik', blok: 3 }],
  ['tugas', 'gitu', 0.45, 'Yang sedang itu|bisa jadi *cuma pembanding.*', { baca: 'Membuka rahasia' }],
  ['laku', 'gitu', 0.35, 'Nggak laku pun *nggak apa-apa!*', { tag: 'surprised', baca: 'Kaget' }],
  ['selalu', 'gitu', 0.6, 'Efeknya *nggak selalu* muncul, sih.', { baca: 'Jujur, santai' }],
  ['tanya', 'gitu', 0.5, 'Makanya, tanya dulu:|perutku *butuh seberapa?*', { baca: 'Bersahabat, jangan menggurui' }],
  ['bantu', 'gitu', 1.3, 'Nova... *bantuin habisin.*', { tag: 'tired', baca: 'Kekenyangan, lemas', blok: 4 }],
  ['pas', 'tara', 0.4, 'Nggak. *Punyaku pas.*', { baca: 'Datar, puas' }],
  ['tawa', 'gitu', 0.4, '', { tag: 'laugh' }], ['hal', 'gitu', 0.15, 'Oke, *kebongkar!*', { baca: 'Hangat, penutup' }],
];
// potongan tiap kalimat dalam rekaman, [dari, sampai] detik
const CUT = {
  kecil: [0.00, 2.64], sedang: [3.38, 5.56], besar: [5.95, 8.53], deh: [9.14, 9.70], tadi: [40.41, 42.12],
  kaget: [9.88, 10.14], kokgitu: [44.58, 45.94], coba: [11.49, 13.57], mahal: [14.18, 16.30], balik: [16.74, 18.45],
  untung: [18.75, 20.69], umpan: [21.30, 22.98], tahu: [23.57, 24.48], tugas: [24.85, 26.65], laku: [26.87, 28.49],
  selalu: [29.13, 31.31], tanya: [31.69, 34.21], bantu: [50.0, 52.21], pas: [42.68, 44.38], tawa: [36.35, 36.41],
  hal: [46.34, 47.9],
};

function ember(size) { // ember popcorn bergaris; dasar di y = 0
  const s = new THREE.Group(), h = 1.5 * size, a = 0.5 * size, b = 0.72 * size;
  lathe(s, '#FFFFFF', [[0, 0], [a, 0], [b, h], [b - 0.05, h], [0, h - 0.1]]);
  for (let i = 0; i < 8; i++) mesh(new THREE.CylinderGeometry(b + 0.012, a + 0.012, h * 0.985, 6, 1, true, i * Math.PI / 4, Math.PI / 8), toon(RED, 0), s, V(0, h / 2));
  for (let i = 0; i < 34; i++) {
    const q = Math.sqrt(rand(i, 3)) * b * 0.92, w = i * 2.4, r = size * (0.15 + 0.05 * rand(i, 4));
    ball(s, i % 3 ? '#FFF4CF' : '#FBDD84', q * Math.cos(w), h + 0.32 * size * (1 - (q / b) ** 2) + 0.05 * size * rand(i, 5), q * Math.sin(w), r, r * 0.85, r, 0.003);
  }
  return s;
}
const DATA = [['KECIL', '20 ribu', 0.85], ['SEDANG', '40 ribu', 1.15], ['BESAR', '45 ribu', 1.6]];

function buildBioskop() {
  const world = new THREE.Group();
  box(world, '#8E3B46', 0, 9, -6, 60, 20, 0.3, 0.01, 0); box(world, '#5E2530', 0, -0.35, 0, 60, 0.7, 30, 0.01, 0);
  for (let i = -9; i <= 9; i++) box(world, i % 2 ? '#7C303B' : '#99434F', i * 1.4, 9, -5.8, 1.38, 20, 0.1, 0.02, 0);
  box(world, '#F2B632', 0, 1.1, -5.6, 60, 0.25, 0.1, 0.02, 0);
  box(world, '#FFF4EA', 3.4, 1.15, -0.4, 5.6, 2.3, 1.7); box(world, '#E8533F', 3.4, 1.2, 0.47, 5.62, 0.7, 0.06, 0.02, 0); box(world, '#F2B632', 3.4, 2.38, -0.4, 5.9, 0.18, 2.0);
  const sign = board(world, 6.6, 1.5, 1320, (c, w, h) => { c.fillStyle = '#2D292E'; c.fillRect(0, 0, w, h); text(c, 'POPCORN', w / 2, h * 0.55, 210, '#FFE27A'); }, { frame: '#F2B632', glow: 1.5 });
  sign.position.set(1.5, 9.6, -3); floating(sign);
  for (let i = 0; i < 12; i++) for (const y of [8.6, 10.6]) mesh(new THREE.SphereGeometry(0.1, 12, 8), glowBulb, world, V(-1.75 + i * 0.59, y, -2.9));
  DATA.forEach(([, price, size], i) => {
    const b = ember(size * 0.8); b.position.set([1.45, 2.75, 4.2][i], 2.47, -0.35); world.add(b);
    const p = label(world, price.replace(' ribu', 'rb'), 1.15); p.scale.setScalar(0.95); p.position.set([1.45, 2.75, 4.2][i], 1.75, 0.65);
  });
  return world;
}
const glowBulb = new THREE.MeshBasicMaterial({ color: new THREE.Color('#FFE9A8').multiplyScalar(1.6) });

export const { voice, renderAt, DURATION, CUES, LINES: SCRIPT } = await direct({
  lines: LINES, vo: 'audio/ukuran.wav', cut: CUT,
  beeps: (S) => [[S.deh + 0.3, 900, 0.06], [S.coba + 1.2, 500, 0.1], [S.balik + 0.8, 700, 0.08], [S.untung + 0.7, 1320, 0.09], [S.untung + 0.8, 1760, 0.16], [S.umpan + 0.6, 420, 0.1]],
  build({ S, E, DURATION, actor, add, palm, press }) {
    const TO_STUDIO = S.coba - 0.4, TO_END = S.bantu - 0.95, OUT = S.coba + 1.1, IN = S.balik + 0.6;
    const hall = add(buildBioskop()), studio = add(buildPanggung('#E9B58C'));
    const X = [-3.15, 0, 3.15];
    const items = DATA.map(([name, price, size], i) => { const s = new THREE.Group(); s.position.set(X[i], 0, 0); s.add(ember(size * 1.25)); const p = label(s, price, 2.7); p.position.set(0, -0.85, 0.3); studio.add(s); return s; });
    floating(items[0]); floating(items[1]); floating(items[2]);
    const hook = new THREE.Group(); studio.add(hook); // kail pancing
    rod(hook, '#6B6570', [0, 0.9, 0], [0, 12, 0], 0.035); mesh(new THREE.TorusGeometry(0.42, 0.075, 12, 40, Math.PI * 1.25), toon('#B9C2C6', 0.0045), hook, V(-0.42, 0.75)).rotation.z = Math.PI * 0.85; rod(hook, '#B9C2C6', [0, 0.65, 0], [0, 1.4, 0], 0.075); floating(hook);
    const big = add(ember(1.9)), small = add(ember(0.62));
    const intro = {
      tara: actor('tara', { at: [-3.35, -0.7, 0.35], phase: 0.8, moves: [[S.tadi - 0.1, P.angkat, 11, 0.7], [E.tadi + 0.2, 'diam', 9, 0.85]], looks: [[S.tadi - 0.1, [0, 0.15, 0]]], blinks: every(1.1, 2.6, 6) }),
      gitu: actor('gitu', { at: [-0.95, 1.5, 0.55], turns: [[S.tadi + 0.4, -0.5, 9], [S.kaget - 0.05, 0, 13]], moves: [[S.kecil, P.tunjukL, 12, 0.7], [S.sedang + 0.8, 'mikir', 10, 0.8], [S.besar, 'kaget', 14, 0.62], [S.deh, P.sorak, 14, 0.6], [S.tadi + 0.4, 'diam', 10, 0.8], [S.kaget, 'kaget', 15, 0.6, 0.1]], hops: [S.deh + 0.05],
        exprs: [[0, 'curious'], [S.sedang + 0.7, 'confused'], [S.besar, 'surprised'], [S.deh, 'happy'], [S.tadi + 0.5, 'confused'], [S.kaget, 'surprised']], blinks: every(1.6, 2.9, 5) }),
    };
    const mid = { gitu: actor('gitu', { at: [0, 1.4, 0], scale: 0.72, moves: [[S.coba, P.atas, 12, 0.7], [OUT + 0.4, P.angkat, 11, 0.7], [S.mahal + 0.2, 'kaget', 13, 0.65], [S.balik, P.atas, 12, 0.7], [S.untung + 0.3, P.sorak, 14, 0.6], [S.umpan, 'eureka', 13, 0.65], [S.tahu - 0.1, P.bisik, 10, 0.8], [S.tugas + 0.2, P.atas, 12, 0.7], [S.laku, 'kaget', 14, 0.62], [S.selalu, P.angkat, 11, 0.7], [S.tanya, 'mikir', 10, 0.8], [S.tanya + 1.3, P.perut, 11, 0.75]], hops: [S.untung + 0.35],
      exprs: [[0, 'happy'], [S.mahal, 'surprised'], [S.balik, 'curious'], [S.untung + 0.2, 'eureka'], [S.umpan, 'happy'], [S.tahu - 0.1, 'curious'], [S.laku, 'surprised'], [S.selalu, 'confused'], [S.tanya, 'curious'], [S.tanya + 1.3, 'happy']], blinks: every(S.coba + 1, 2.7, 12) }) };
    const outro = {
      tara: actor('tara', { at: [2.5, 0.9, -0.3], start: P.pegang, phase: 0.8, looks: [[S.bantu + 0.4, [0, -0.25, 0]], [S.tawa, [0, 0, 0]]], blinks: every(TO_END + 0.7, 2.4, 7) }),
      gitu: actor('gitu', { at: [-1.7, 0.6, 0.3], start: P.perut, sinks: [[-9, 1.0], [S.tawa - 0.2, 0]], looks: [[S.bantu, [0, 0.3, 0.1]], [S.tawa, [0, 0, 0]]], moves: [[S.tawa, P.angkat, 12, 0.66]], exprs: [[0, 'confused'], [S.pas + 0.6, 'panic'], [S.tawa, 'laughing'], [S.hal - 0.05, 'happy'], [E.hal + 0.15, 'laughing']], blinks: every(TO_END + 0.5, 2.1, 7) }),
    };
    const DARK = new THREE.Color('#5E2530'), WALL = new THREE.Color('#F6D9B0');
    return {
      cues: { TO_STUDIO, TO_END, OUT, IN },
      scenes: [
        { from: 0, set: hall, bg: DARK, cast: intro, update() { big.visible = small.visible = false; } },
        { from: TO_STUDIO, set: studio, bg: WALL, cast: mid, update(t) {
          big.visible = small.visible = false;
          const up = 5 * smooth(S.tahu - 0.2, S.tahu + 0.2, t) * (1 - smooth(S.tugas, S.tugas + 0.5, t)), alone = smooth(S.tanya + 0.9, S.tanya + 1.4, t);
          items.forEach((s, i) => {
            place(s, pop(TO_STUDIO + 0.1 + i * 0.15, t) * (i ? 1 - alone : 1)); if (alone > 0.98 && i) s.visible = false;
            s.position.y = 7.4 + up + 0.08 * Math.sin(t * 2 + i); s.position.x = X[i] * (1 - (i ? 0 : alone)); s.children[0].rotation.y = 0.25 * Math.sin(t * 1.2 + i);
          });
          const gone = smooth(OUT, OUT + 0.45, t) * (1 - smooth(IN - 0.45, IN, t)); items[1].position.y += 11 * gone;
          const bump = Math.exp(-5 * Math.max(0, t - S.untung - 0.6)) * (t > S.untung + 0.6 ? 1 : 0); items[2].scale.multiplyScalar(1 + 0.25 * bump);
          const drop = smooth(S.umpan + 0.1, S.umpan + 0.6, t) * (1 - smooth(S.selalu - 0.2, S.selalu + 0.2, t)); hook.visible = drop > 0; hook.position.set(0.0, 8.75 + up + 9 * (1 - drop) + 0.08 * Math.sin(t * 2 + 1), 1.15); hook.rotation.z = 0.05 * Math.sin(t * 2.2);
        } },
        { from: TO_END, set: hall, bg: DARK, cast: outro, update() { big.visible = small.visible = true; big.position.set(-0.15, 0, 2.0); }, after(t) {
          const h = palm('tara', 'L'), k = palm('tara', 'R'); small.position.copy(h).add(k).multiplyScalar(0.5); small.position.y -= 0.5; small.position.z += 0.2;
          for (const [side, s] of [['L', 1], ['R', -1]]) press('tara', side, small.position.clone().add(V(s * 0.38, 0.5)), { bentuk: 'cekung', telapak: [-s, 0, 0], jari: [0, 0.1, 1] });
        } },
      ],
      shots: [['potong', 0], [0, 0.2, 6.4, 18.6], [S.besar, 0.6, 6.2, 17.2], [E.deh, 0.4, 6.1, 17], [S.tadi + 0.3, -1.6, 5.6, 13.6], [E.tadi, -1.6, 5.6, 13.2], [S.kaget + 0.35, -0.95, 5.5, 8.6], [TO_STUDIO, -0.95, 5.6, 7.8],
        ['potong', TO_STUDIO], [TO_STUDIO, 0, 6.5, 19.4], [S.coba + 1, 0, 6.6, 18.2], [E.umpan, 0, 6.6, 17.8], [S.tahu + 0.15, 0, 4.0, 8.4], [E.tahu, 0, 4.0, 8.0], [S.tugas + 0.6, 0, 6.6, 18], [TO_END, 0, 6.5, 17.4],
        ['potong', TO_END], [TO_END, 0.2, 5.8, 16.8], [E.pas, 0.3, 5.5, 15.4], [S.tawa, 0.3, 5.8, 16], [S.hal + 0.1, 0.2, 7.6, 19.5], [DURATION, 0.2, 7.7, 19.9]],
      overlay(t) {
        if (t >= TO_STUDIO && t < TO_END) {
          stamp('MAHAL?', 850, 1060, 100, show(S.mahal + 0.6, S.balik + 0.2, t), RED); stamp('CUMA +5 RIBU!', W / 2, 1610, 110, show(S.untung + 0.6, S.umpan, t), GREEN);
          stamp('UMPAN', W / 2, 1610, 140, show(S.umpan + 0.65, S.tahu - 0.15, t), ORANGE); stamp('PEMBANDING', W / 2, 1610, 120, show(S.tugas + 1.2, S.selalu, t), TEAL);
          note(['Harga cuma contoh. Efek umpan: Huber, Payne & Puto, 1982'], W / 2, 1765, (t > S.tahu - 0.1 && t < S.tugas + 0.5 ? 0 : 1) * smooth(S.coba, S.coba + 0.3, t) * (1 - smooth(TO_END - 0.4, TO_END - 0.2, t)));
        }
      },
    };
  },
});
export { canvas, W, H, FPS, sampleRate } from './episode.js';
