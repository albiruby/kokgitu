// Episode "Ada orang yang kerjanya bikin suara langkah kaki?".
import * as THREE from 'three';
import { mesh, toon } from './gitu.js';
import { box, board, text } from './toko.js';
import { INK, RED, ORANGE, TEAL, GREEN, W, stamp, note, show } from './alat.js';
import { buildFilm } from './film.js';
import { direct, label, P, V, ball, rod, lathe, place, every, rand, floating, clamp, mix, pop, smooth } from './episode.js';
export { canvas, W, H, FPS, sampleRate } from './episode.js';

const LINES = [
  ['keren', 'gitu', 1.0, 'Wih, suara langkahnya|*keren banget!*', { tag: 'excited', baca: 'Kagum', blok: 1 }],
  ['bukan', 'tara', 0.5, 'Itu bukan *suara kakinya.*', { baca: 'Datar' }],
  ['kaget', 'gitu', 0.4, '', { tag: 'gasp' }], ['kokgitu', 'gitu', 0.05, '*Bentar, bongkar dulu!*', { baca: 'Frasa khas, paling ekspresif' }],
  ['foley', 'gitu', 0.9, 'Ada kerjaan namanya|*Foley artist.*', { say: 'Ada kerjaan namanya Foley artist.', baca: 'Jelas; "Foley" dibaca "foli"', blok: 2 }],
  ['nonton', 'gitu', 0.4, 'Mereka nonton filmnya,|terus *bikin ulang* suaranya.', { baca: 'Menjelaskan' }],
  ['kuda', 'gitu', 0.6, 'Suara kuda?|Bisa pakai *batok kelapa!*', { tag: 'excited', baca: 'Seru' }],
  ['salju', 'gitu', 1.1, 'Jalan di salju?|Bisa pakai *tepung maizena!*', { tag: 'surprised', baca: 'Takjub' }],
  ['tahu', 'gitu', 1.0, 'Tapi, *tahu nggak?*', { tag: 'whispers', baca: 'Berbisik', blok: 3 }],
  ['jack', 'gitu', 0.5, 'Namanya dari *Jack Foley*,|perintisnya di Hollywood.', { baca: 'Bercerita' }],
  ['asli', 'gitu', 0.5, 'Jadi, suara yang kamu kira asli|*bisa aja* dibikin belakangan.', { baca: 'Pelan, membuat penasaran' }],
  ['langkah', 'gitu', 2.6, 'Lho? Kok langkahku|*bunyi kuda?*', { tag: 'surprised', baca: 'Bingung', blok: 4 }],
  ['biar', 'tara', 0.5, '*Biar keren.*', { baca: 'Datar, puas' }],
  ['tawa', 'gitu', 0.5, '', { tag: 'laugh' }], ['hal', 'gitu', 0.15, 'Oke, *kebongkar!*', { baca: 'Hangat, penutup' }],
];
// potongan tiap kalimat dalam rekaman, [dari, sampai] detik
const CUT = {
  keren: [0.00, 2.00], bukan: [30.33, 32.63], kaget: [2.29, 2.60], kokgitu: [34.27, 35.63], foley: [4.23, 6.49],
  nonton: [6.87, 9.52], kuda: [9.52, 12.02], salju: [12.51, 15.30], tahu: [15.94, 16.51], jack: [17.01, 20.10],
  asli: [20.91, 24.69], langkah: [25.09, 27.23], biar: [33.21, 34.07], tawa: [27.56, 27.74], hal: [36.03, 37.59],
};

/** Papan di balik layar film; hanya kartu nama Jack Foley yang ditulis di sini, sisanya adegan 3D dari film.js. */
function kartu(c, w, h) {
  c.fillStyle = '#E8DCC4'; c.fillRect(0, 0, w, h);
  text(c, 'JACK FOLEY', w / 2, h * 0.3, 150, INK); text(c, 'perintis suara film', w / 2, h * 0.52, 80, '#5A4632', 'center', 700); text(c, 'Hollywood', w / 2, h * 0.74, 110, ORANGE);
}
function buildRuangTV() {
  const s = new THREE.Group(); box(s, '#BFD9C9', 0, 9, -6, 60, 20, 0.3, 0.01, 0); box(s, '#B98A5C', 0, -0.35, 0, 60, 0.7, 30, 0.01, 0); box(s, '#FFFFFF', 0, 0.4, -5.8, 60, 0.8, 0.15, 0.03);
  for (let i = -8; i <= 8; i++) box(s, '#B2CEBD', i * 1.6, 9, -5.83, 0.5, 20, 0.05, 0.01, 0);
  mesh(new THREE.CylinderGeometry(5.6, 5.6, 0.06, 64).scale(1, 1, 0.5), toon('#E8737F', 0.003), s, V(0, 0.0, 1.0)); mesh(new THREE.CylinderGeometry(4.7, 4.7, 0.07, 64).scale(1, 1, 0.5), toon('#F9E6C8', 0), s, V(0, 0.01, 1.0));
  box(s, '#8F5A2E', 1.9, 1.1, -4.4, 6.6, 1.9, 1.3, 0.08); for (const x of [0.4, 3.4]) box(s, '#A86C37', x, 1.1, -3.72, 2.8, 1.4, 0.06, 0.05);
  const pot = new THREE.Group(); pot.position.set(-4.3, 0, -3.6); s.add(pot); lathe(pot, '#FC6A01', [[0, 0], [0.55, 0], [0.75, 1.2], [0, 1.15]]); for (let i = 0; i < 7; i++) { const l = ball(pot, i % 2 ? '#5E9C41' : '#7CBF5B', 0.55 * Math.cos(i * 0.9), 2.4 + 0.5 * (i % 3), 0.4 * Math.sin(i * 0.9), 0.3, 1.1, 0.12); l.rotation.z = -0.55 * Math.cos(i * 0.9); }
  const puf = new THREE.Group(); puf.position.set(2.05, 0, 0.75); s.add(puf); lathe(puf, '#F7C65B', [[0, 0], ...Array.from({ length: 17 }, (_, i) => { const a = (i / 16 - 0.5) * Math.PI; return [0.86 + 0.42 * Math.cos(a), 0.6 + 0.6 * Math.sin(a)]; }), [0, 1.22]]); lathe(puf, '#FC6A01', [[0, 0.5], [1.31, 0.52], [1.31, 0.68], [0, 0.7]], 0); s.userData.puf = puf; // bangku empuk tempat Tara duduk
  const tv = board(s, 6.4, 3.9, 1280, kartu, { frame: '#2D292E', edge: 0.4, glow: 1.0 }); tv.position.set(1.9, 5.4, -4.2); s.userData.tv = tv; floating(tv); return s;
}
function mik() { const s = new THREE.Group(); rod(s, '#4A4750', [0, 0, 0], [0, 2.7, 0], 0.05); lathe(s, '#4A4750', [[0, 0], [0.55, 0], [0.5, 0.1], [0, 0.12]]); ball(s, '#B9C2C6', 0, 3.0, 0.1, 0.24, 0.32, 0.24); box(s, '#2D292E', 0, 2.7, 0.1, 0.34, 0.3, 0.34, 0.06); return s; }
function buildStudioSuara() {
  const s = new THREE.Group(); box(s, '#4B4568', 0, 9, -6, 60, 20, 0.3, 0.01, 0); box(s, '#7A6A8F', 0, -0.35, 0, 60, 0.7, 30, 0.01, 0);
  for (let i = -5; i <= 5; i++) for (let j = 0; j < 7; j++) { const p = mesh(new THREE.ConeGeometry(0.85, 0.5, 4).rotateY(Math.PI / 4).rotateX(Math.PI / 2), toon((i + j) % 2 ? '#5C5480' : '#6A6192', 0), s, V(i * 1.25, 1 + j * 2.0 - 0.4 * 0, -5.6)); p.scale.set(1, 1.6, 1); }
  const tv = board(s, 7.6, 4.4, 1400, kartu, { frame: '#FFFFFF', edge: 0.3 }); tv.position.set(0, 8.7, -1.5); floating(tv);
  const tray = new THREE.Group(); tray.position.set(2.7, 0, 1.6); s.add(tray); box(tray, '#8F5A2E', 0, 0.22, 0, 2.5, 0.44, 1.7, 0.06); const fill = box(tray, '#FFFFFF', 0, 0.42, 0, 2.25, 0.12, 1.45, 0.05, 0.002);
  const bag = new THREE.Group(); bag.position.set(4.25, 0, 0.2); s.add(bag); box(bag, '#FFE27A', 0, 0.85, 0, 1.15, 1.7, 0.6, 0.12); const l = label(bag, 'MAIZENA', 1.05, '#FFFFFF', ORANGE, 0.5); l.position.set(0, 0.95, 0.38);
  const m = mik(); m.position.set(1.05, 0, 2.3); s.add(m); s.userData = { tv, tray, fill, bag }; return s;
}
function batok() { const s = new THREE.Group(), pts = []; for (let i = 0; i <= 10; i++) { const a = i / 10 * Math.PI / 2; pts.push([0.42 * Math.sin(a), -0.42 * Math.cos(a)]); } lathe(s, '#7A4B28', [...pts, [0.35, 0], [0, -0.05]]); lathe(s, '#FFFDF6', [[0, 0.005], [0.36, 0.005], [0.36, 0.015], [0, 0.015]], 0); return s; }

const CLOP = 0.42; // jarak antarketukan batok
const clops = (from, n) => Array.from({ length: n * 2 }, (_, i) => [from + Math.floor(i / 2) * CLOP + (i % 2) * 0.13, i % 2 ? 620 : 820, 0.045]);
export const { voice, renderAt, DURATION, CUES, LINES: SCRIPT } = await direct({
  lines: LINES, vo: 'audio/foley.wav', cut: CUT,
  beeps: (S, E) => [...every(0.12, 0.45, 9).map((t) => [t, 190, 0.07]), ...clops(S.kuda + 1.15, 6), ...every(S.salju + 1.2, 0.5, 5).flatMap((t) => [[t, 2600, 0.02], [t + 0.035, 3100, 0.02], [t + 0.07, 2300, 0.025]]), ...clops(E.asli + 0.95, 6), ...clops(S.biar + 0.1, 3)],
  build({ S, E, DURATION, renderer, actor, add, palm, press }) {
    const TO_STUDIO = S.foley - 0.4, TO_END = E.asli + 0.65, KUDA = S.kuda + 1.15, SALJU = S.salju + 1.2, JALAN = TO_END + 0.2;
    const ruang = add(buildRuangTV()), studio = add(buildStudioSuara()), nuts = [add(batok()), add(batok())], film = buildFilm(renderer); film.screen(ruang.userData.tv, 6.4, 3.9); const layar = film.screen(studio.userData.tv, 7.6, 4.4);
    const knock = (t, from, n) => { const u = (t - from) / CLOP; return u < -0.5 || u > n ? 0 : 0.5 + 0.5 * Math.cos(u * 2 * Math.PI); }; // 1 = beradu
    const pukul = { hands: { left: [0.62, 3.25, 1.35], right: [-0.62, 3.25, 1.35] }, poles: { left: [1, -0.3, 0], right: [-1, -0.3, 0] }, head: [0.05, 0.1, 0] };
    const intro = {
      gitu: actor('gitu', { at: [-2.4, 1.0, 0.9], turns: [[E.bukan - 0.3, 1.2, 9], [S.kaget - 0.05, 0.1, 13]], moves: [[S.keren - 0.1, P.sorak, 13, 0.65], [E.keren + 0.1, 'diam', 10, 0.8], [S.kaget, 'kaget', 15, 0.6, 0.1]], hops: [S.keren + 0.05], exprs: [[0, 'happy'], [S.bukan + 0.6, 'surprised']], blinks: every(1.4, 2.6, 4) }),
      tara: actor('tara', { at: [2.0, 1.6, -0.35], sinks: [[-9, 1.0]], start: P.perut, phase: 0.8, looks: [[S.bukan - 0.2, [-0.05, -0.2, 0]]], blinks: every(1.1, 2.4, 5) }),
    };
    const steps = every(SALJU, 0.5, 5);
    const mid = {
      gitu: actor('gitu', { at: [-2.4, 1.6, 0.25], scale: 0.72, moves: [[S.foley, P.atas, 12, 0.7], [S.nonton, P.atas, 12, 0.7], [S.nonton + 1.4, P.tunjukL, 12, 0.7], [S.kuda, 'mikir', 11, 0.78], [KUDA, P.sorak, 13, 0.65], [S.salju, 'mikir', 11, 0.78], [SALJU, 'kaget', 13, 0.65], [S.tahu - 0.1, P.bisik, 10, 0.8], [S.jack, P.atas, 12, 0.7], [S.asli, P.angkat, 11, 0.72], [S.asli + 1.6, 'eureka', 13, 0.65]], exprs: [[0, 'happy'], [S.nonton, 'curious'], [S.kuda, 'curious'], [KUDA, 'happy'], [S.salju, 'curious'], [SALJU, 'surprised'], [S.tahu - 0.1, 'curious'], [S.jack, 'happy'], [S.asli, 'curious']], blinks: every(S.foley + 1, 2.7, 12) }),
      mas: actor('mas', { at: [2.5, 1.5, -0.25], scale: 0.72, phase: 1.9, start: 'diam', moves: [[S.foley + 0.7, { hands: { left: [1.5, 4.9, 0.6], right: [-1.05, 2.4, 0.1] }, poles: { left: [0.7, -1, 0], right: [-1, 0, -0.6] } }, 12, 0.7], [S.nonton, 'diam', 10, 0.8], [S.kuda + 0.2, pukul, 12, 0.75], [S.salju, 'diam', 11, 0.8]], looks: [[S.nonton + 0.2, [-0.25, -0.5, 0]], [S.kuda, [0, 0, 0]], [S.salju + 0.4, [0.22, 0, 0]], [S.tahu, [0, 0, 0]]], hops: steps, exprs: [[0, 'happy'], [S.nonton + 0.2, 'curious'], [KUDA, 'happy']], blinks: every(S.foley + 0.5, 2.3, 14) }),
    };
    const outro = {
      gitu: actor('gitu', { at: [-6.6, 1.5, 1.2], walks: [[JALAN, S.langkah - 0.1, -1.7, 1.5, 0.3]], turns: [[S.langkah + 0.6, 0.6, 9], [S.tawa - 0.1, 0.1, 9]], moves: [[S.langkah + 0.2, P.angkat, 12, 0.66], [S.biar + 0.4, 'kaget', 14, 0.62], [S.tawa, P.angkat, 12, 0.66]], exprs: [[0, 'happy'], [S.langkah - 0.1, 'surprised'], [S.langkah + 0.8, 'confused'], [S.biar + 0.4, 'surprised'], [S.tawa, 'laughing'], [S.hal - 0.05, 'happy'], [E.hal + 0.15, 'laughing']], blinks: every(TO_END + 0.8, 2.1, 6) }),
      tara: actor('tara', { at: [2.2, 1.4, -0.3], start: pukul, phase: 0.8, looks: [[TO_END, [0.08, -0.15, 0]], [S.tawa, [0, 0, 0]]], blinks: every(TO_END + 0.7, 2.4, 7) }),
    };
    const BG = new THREE.Color('#BFD9C9'), BG2 = new THREE.Color('#4B4568');
    const shells = (who, t, from, n, more, scale) => { const l = palm(who, 'L'), r = palm(who, 'R'), k = Math.max(knock(t, from, n), more ? knock(t, more, 3) : 0), mid2 = l.clone().add(r).multiplyScalar(0.5); mid2.z += 0.25 * scale; mid2.y += 0.15 * scale; nuts.forEach((b, i) => { b.visible = true; b.scale.setScalar(1.25 * scale); const side = i ? -1 : 1; b.position.set(mid2.x + side * mix(0.55, 0.05, k) * scale, mid2.y, mid2.z); b.rotation.set(0, 0, side * Math.PI / 2);
      press(who, i ? 'R' : 'L', b.position.clone().add(V(side * 0.5 * scale, 0)), { bentuk: 'cekung', telapak: [-side, 0, 0], jari: [0, 0.15, 1] }); }); };
    return {
      cues: { TO_STUDIO, TO_END, KUDA, SALJU },
      scenes: [
        { from: 0, set: ruang, bg: BG, cast: intro, update(t) { ruang.userData.puf.position.z = 0.75; nuts.forEach((b) => { b.visible = false; }); film.render('kaki', t, 0.12, 0.45); } },
        { from: TO_STUDIO, set: studio, bg: BG2, cast: mid, hidden: (n, t) => n === 'mas' && t > S.tahu - 0.05 && t < E.tahu + 0.35, update(t) { nuts.forEach((b) => { b.visible = false; }); const { tv, tray, fill, bag } = studio.userData;
          const mode = t < S.kuda ? 'kaki' : t < S.salju ? 'kuda' : t < S.jack - 0.1 ? 'salju' : t < S.asli ? 'jack' : 'kaki', up = 6 * smooth(S.tahu - 0.2, S.tahu + 0.2, t) * (1 - smooth(S.jack - 0.3, S.jack + 0.3, t)); layar.visible = mode !== 'jack'; if (layar.visible) film.render(mode, t, mode === 'kuda' ? KUDA : mode === 'salju' ? SALJU : 0.12, mode === 'kuda' ? CLOP * 2 : mode === 'salju' ? 0.5 : 0.45); tv.position.y = 8.7 + up;
          const snow = show(S.salju + 0.3, S.tahu - 0.2, t); place(tray, snow); place(bag, show(S.salju + 0.9, S.tahu - 0.2, t)); fill.position.y = 0.42 - 0.03 * Math.abs(Math.sin(t * 6)); }, after(t) { if (t > S.kuda + 0.35 && t < S.salju + 0.05) shells('mas', t, KUDA, 6, 0, 0.8); } },
        { from: TO_END, set: ruang, bg: BG, cast: outro, update(t) { ruang.userData.puf.position.z = -1.5; film.render('kuda', t, TO_END + 0.3, CLOP * 2); }, after(t) { shells('tara', t, TO_END + 0.3, 6, S.biar + 0.1, 1); } },
      ],
      shots: [['potong', 0], [0, 0.6, 5.9, 14.5], [S.keren - 0.1, 0, 6.2, 17.4], [E.keren, 0, 6.1, 16.8], [E.bukan, 0.1, 5.9, 16], [S.kaget + 0.35, -2.3, 5.5, 8.6], [TO_STUDIO, -2.3, 5.6, 7.8],
        ['potong', TO_STUDIO], [TO_STUDIO, 0, 6.4, 19.2], [S.foley + 1, 0, 6.4, 18], [S.kuda + 0.3, 0.1, 6.4, 17.6], [E.salju, 0.2, 6.4, 17.4], [S.tahu + 0.15, -2.4, 4.0, 8.4], [E.tahu, -2.4, 4.0, 8.0], [S.jack + 0.5, 0, 6.4, 17.8], [TO_END, 0, 6.4, 17],
        ['potong', TO_END], [TO_END, 0.2, 6.2, 17.4], [S.langkah, 0.1, 5.9, 16], [E.biar, 0.4, 5.8, 15], [S.tawa, 0.2, 5.9, 15.6], [S.hal + 0.1, 0, 7.6, 19.5], [DURATION, 0, 7.7, 19.9]],
      overlay(t) {
        every(0.12, 0.9, 2).forEach((at, i) => stamp(i ? 'TAP!' : 'TEP!', i ? 780 : 420, 1480, 110, show(at, at + 0.35, t), TEAL, i ? 0.08 : -0.08));
        stamp('FOLEY ARTIST', W / 2, 1640, 112, show(S.foley + 1.0, S.nonton + 0.2, t), ORANGE); stamp('KLOTAK KLOTOK!', W / 2, 1640, 98, show(KUDA, S.salju - 0.1, t), RED, -0.04); stamp('KRES KRES!', 330, 1690, 92, show(SALJU, S.tahu - 0.2, t), TEAL, -0.04); stamp('KLOTAK KLOTOK!', W / 2, 1500, 98, show(TO_END + 0.35, S.langkah - 0.05, t), RED, -0.05);
      },
    };
  },
});
