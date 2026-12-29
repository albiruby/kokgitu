// Episode "Kok kita lupa mau ngapain saat masuk ruangan?".
import * as THREE from 'three';
import { mesh, toon } from './gitu.js';
import { box, board, text } from './toko.js';
import { kamar, pintu, gelas, hape, sepatu, amplop, jamDinding } from './sarana.js';
import { INK, RED, ORANGE, TEAL, GREEN, W, stamp, note, show } from './alat.js';
import { direct, label, P, V, ball, rod, lathe, place, every, floating, buildPanggung, mix, pop, smooth, clamp } from './episode.js';
export { canvas, W, H, FPS, sampleRate } from './episode.js';

const LINES = [
  ['ngapain', 'gitu', 2.0, 'Aku ke sini|*mau ngapain, ya?*', { baca: 'Bingung, garuk kepala', blok: 1 }],
  ['nanya', 'tara', 0.5, 'Kamu nanya *aku?*', { baca: 'Datar' }],
  ['kaget', 'gitu', 0.4, '', { tag: 'gasp' }], ['kokgitu', 'gitu', 0.05, '*Bentar, bongkar dulu!*', { baca: 'Frasa khas, paling ekspresif' }],
  ['adegan', 'gitu', 0.9, 'Pindah ruangan itu|kayak *ganti bab* di buku.', { baca: 'Mulai menjelaskan', blok: 2 }],
  ['bab', 'gitu', 0.5, 'Otak *nutup* bab lama,|terus *buka* bab baru.', { baca: 'Jelas, pelan' }],
  ['niat', 'gitu', 0.7, 'Niat yang tadi|bisa *ketinggalan.*', { baca: 'Pasrah' }],
  ['teliti', 'gitu', 0.9, 'Di sebuah penelitian, orang lebih|sering lupa habis *lewat pintu.*', { baca: 'Takjub' }],
  ['tahu', 'gitu', 1.0, 'Tapi, *tahu nggak?*', { tag: 'whispers', baca: 'Berbisik', blok: 3 }],
  ['ulang', 'gitu', 0.5, 'Waktu diulang peneliti lain,|efeknya *nggak selalu muncul!*', { tag: 'surprised', baca: 'Heran' }],
  ['penuh', 'gitu', 0.7, 'Lebih kerasa kalau otaknya|*lagi penuh.*', { baca: 'Menjelaskan' }],
  ['minum', 'gitu', 1.2, 'Oh iya!|Aku mau *ambil minum!*', { baca: 'Akhirnya ingat, girang', blok: 4 }],
  ['mandi', 'tara', 0.9, 'Itu *kamar mandi.*', { baca: 'Datar' }],
  ['tawa', 'gitu', 0.8, '', { tag: 'laugh' }], ['hal', 'gitu', 0.15, 'Oke, *kebongkar!*', { baca: 'Hangat, penutup' }],
];
// potongan tiap kalimat dalam rekaman, [dari, sampai] detik
const CUT = {
  ngapain: [0.00, 1.34], nanya: [28.92, 30.34], kaget: [1.34, 1.44], kokgitu: [32.69, 34.05], adegan: [3.73, 5.77],
  bab: [5.98, 8.50], niat: [9.09, 10.86], teliti: [11.54, 14.56], tahu: [14.96, 16.69], ulang: [17.39, 21.28],
  penuh: [21.82, 23.51], minum: [24.12, 26.41], mandi: [30.38, 32.40], tawa: [26.65, 26.98], hal: [34.45, 36.01],
};
function buildRumah() { const s = kamar({ wall: '#CFE3DA', floor: '#C98F5A' }), masuk = pintu({ color: '#B9783F', dalam: '#F7D59A' }), wc = pintu({ color: '#8CC8EA', tanda: 'TOILET', dalam: '#E6F4F8' }); masuk.position.set(-2.7, 0, -4.15); wc.position.set(3.0, 0, -4.15); s.add(masuk, wc); const pot = new THREE.Group(); pot.position.set(0.15, 0, -3.5); s.add(pot); lathe(pot, ORANGE, [[0, 0], [0.42, 0], [0.55, 0.85], [0.45, 0.85], [0, 0.75]]); for (let i = 0; i < 7; i++) { const a = -1.1 + i * 0.37, c = new THREE.CatmullRomCurve3([V(0, 0.7), V(Math.sin(a) * 0.5, 1.7, 0.1), V(Math.sin(a) * 1.05, 2.2 + 0.9 * Math.cos(a), 0.2)]); mesh(new THREE.TubeGeometry(c, 16, 0.09, 8), toon(i % 2 ? '#4E9A57' : '#6DBB63', 0.003), pot); } const j = jamDinding(0.75); j.position.set(0.15, 8.4, -4.1); s.add(j); j.userData.jam(3.2); s.userData = { masuk, wc }; return s; }
/** Dua ruangan dipotong, dipisah dinding berpintu, dengan niat (gelas air) di atas kepala. */
function buildDua() {
  const s = buildPanggung('#E7D3B4'), g = new THREE.Group(); s.add(g); box(g, '#C98F5A', -2.35, -0.15, 0, 4.7, 0.3, 3.4, 0.03); box(g, '#D9E4E8', 2.35, -0.15, 0, 4.7, 0.3, 3.4, 0.03); box(g, '#F2A283', -2.35, 2.2, -1.6, 4.7, 4.4, 0.2, 0.03); box(g, '#9FD3C7', 2.35, 2.2, -1.6, 4.7, 4.4, 0.2, 0.03); // kusen di tengah, menghadap samping
  box(g, '#FFFFFF', 0, 2.2, -1.25, 0.28, 4.4, 0.7, 0.05); box(g, '#FFFFFF', 0, 4.1, 0.1, 0.28, 0.6, 3.2, 0.05); box(g, '#FFFFFF', 0, 2.2, 1.45, 0.28, 4.4, 0.35, 0.05);
  box(g, '#4A7FC1', -3.55, 0.55, -0.85, 1.7, 0.6, 1.1, 0.18); box(g, '#4A7FC1', -3.55, 1.2, -1.3, 1.7, 1.2, 0.35, 0.18); box(g, '#FFFFFF', 3.6, 1.25, -0.95, 1.35, 2.5, 1.0, 0.12); box(g, '#C9D3D2', 3.1, 1.5, -0.4, 0.08, 0.7, 0.08, 0.02); s.userData = { g }; return s;
}
function gelembung(isi, r = 0.95) { const o = new THREE.Group(); mesh(new THREE.SphereGeometry(r, 40, 24).scale(1.12, 1, 0.25), toon('#FFFFFF'), o, V(0, 0, -0.35)); ball(o, '#FFFFFF', -0.55, -r - 0.05, -0.3, 0.17, 0.17, 0.1); ball(o, '#FFFFFF', -0.75, -r - 0.4, -0.3, 0.1, 0.1, 0.07); if (isi) o.add(isi); return floating(o); }
/** Buku tebal: halaman membalik di engsel tengah. */
function buku() { const o = new THREE.Group(); for (const q of [-1, 1]) { box(o, TEAL, q * 1.95, 0, -0.32, 3.9, 4.9, 0.16, 0.08); box(o, '#FFF6E2', q * 1.85, 0, -0.1, 3.6, 4.55, 0.34, 0.05); } rod(o, '#17858A', [0, -2.45, -0.3], [0, 2.45, -0.3], 0.16); const isi = (parent, str, ink, x) => { const l = board(parent, 3.0, 3.7, 760, (c, w, h) => { c.fillStyle = '#FFF6E2'; c.fillRect(0, 0, w, h); text(c, 'BAB', w / 2, 190, 110, '#8A8496'); text(c, str, w / 2, 400, 150, ink); for (let i = 0; i < 4; i++) { c.fillStyle = '#D9CDB4'; c.fillRect(90, 590 + i * 80, i === 3 ? 330 : 580, 22); } }, { frame: '#FFF6E2', depth: 0.02, edge: 0.02 }); l.position.set(x, 0, 0.1); return l; }; isi(o, 'KAMAR', RED, -1.85); isi(o, 'DAPUR', TEAL, 1.85); const lembar = new THREE.Group(); o.add(lembar); lembar.position.z = 0.16; box(lembar, '#FFFDF6', 1.8, 0, 0, 3.55, 4.5, 0.05, 0.02, 0.003); const nama = isi(lembar, 'KAMAR', RED, 1.8); nama.position.z = 0.03; const balik = isi(lembar, '', RED, 1.8); balik.position.z = -0.03; balik.rotation.y = Math.PI; o.userData = { lembar }; return floating(o); }

export const { voice, renderAt, DURATION, CUES, LINES: SCRIPT } = await direct({
  lines: LINES, vo: 'audio/pintu.wav', cut: CUT,
  beeps: (S, E) => [[0.05, 300, 0.35, 480], ...every(0.35, 0.3, 4).map((t) => [t, 110, 0.05]), [S.bab + 0.45, 700, 0.4, 260], [S.niat + 1.0, 900, 0.18, 300], [S.teliti + 2.6, 420, 0.12], [S.ulang + 2.2, 1320, 0.1], ...every(S.penuh + 0.3, 0.22, 5).map((t, i) => [t, 600 + 90 * i, 0.07]), [S.minum - 0.05, 1320, 0.09], [S.minum + 0.08, 1760, 0.14], [E.minum + 0.35, 300, 0.35, 480]],
  build({ S, E, DURATION, actor, add, models, muka, press, grab }) {
    const TO_STUDIO = S.adegan - 0.4, TO_DUA = S.niat - 0.4, TO_OTAK = S.penuh - 0.35, TO_END = S.minum - 0.95, LUPA = S.niat + 1.0, BUKA = E.minum + 0.3;
    const rumah = add(buildRumah()), ruang = add(buildPanggung('#E7D3B4')), dua = add(buildDua()), bk = buku(), air = gelembung((() => { const g = gelas(); g.position.set(0, -0.55, 0); return g; })()), tanya = gelembung(label(new THREE.Group(), '?', 1.1, '#FFFFFF', RED, 1.2)); ruang.add(bk); dua.add(air, tanya);
    dua.traverse((m) => { m.receiveShadow = false; }); dua.userData.g.traverse((m) => { m.castShadow = false; m.receiveShadow = true; }); // rumah boneka melayang: bayangannya tidak jatuh ke lantai studio
    const pikir = [hape((c, w, h) => { c.fillStyle = '#BDE7F0'; c.fillRect(0, 0, w, h); }, 0.8, 1.35), amplop(), sepatu(), gelas(), jamDinding(0.62)].map((o, i) => { const g = gelembung(null, 0.98); o.scale.setScalar([1, 0.95, 0.75, 1.1, 1][i]); if (i === 3) o.position.y = -0.55; if (i === 2) o.position.set(0, -0.35, 0); g.add(o); floating(o); ruang.add(g); return g; });
    const garuk = { hands: { left: [1.05, 2.45, 0.1], right: [-1.15, 5.35, 0.45] }, poles: { left: [1, 0, -0.6], right: [-1, 0.1, 0] }, head: [0.06, 0.05, 0.14] };
    const intro = {
      gitu: actor('gitu', { at: [-2.55, -3.6, 0], walks: [[0.15, 1.6, -1.2, 0.9, 0.12]], turns: [[S.kaget - 0.05, 0.05, 13]], moves: [[1.75, garuk, 11, 0.72], [S.nanya, 'diam', 10, 0.8], [S.kaget, 'kaget', 15, 0.6, 0.1]], exprs: [[0, 'happy'], [1.65, 'confused'], [S.nanya + 0.5, 'surprised']], blinks: [1.7, 2.6, 4.6] }),
      tara: actor('tara', { at: [2.0, 0.2, -0.3], phase: 0.8, looks: [[1.4, [0, -0.15, 0]]], blinks: every(1.1, 2.4, 5) }),
    };
    const jelas = actor('gitu', { at: [0, 1.6, 0], scale: 0.72, moves: [[S.adegan, P.atas, 12, 0.7], [S.bab, P.angkat, 12, 0.7], [S.tahu - 0.1, P.bisik, 10, 0.8], [S.penuh, 'mikir', 11, 0.8], [S.penuh + 1.1, { hands: { left: [1.0, 5.4, 0.55], right: [-1.0, 5.4, 0.55] }, poles: { left: [1, 0, 0], right: [-1, 0, 0] }, head: [0.06, 0, 0] }, 12, 0.7]], exprs: [[0, 'curious'], [S.bab + 1.4, 'happy'], [S.tahu - 0.1, 'curious'], [S.penuh, 'confused'], [S.penuh + 1.1, 'panic']], blinks: every(S.adegan + 0.9, 2.6, 9) });
    const kecil = actor('gitu', { at: [-2.1, 0.35, 0.9], scale: 0.46, walks: [[S.niat + 0.15, S.niat + 1.9, 1.45, 0.35, 0.2], [S.teliti - 0.1, S.teliti + 0.0, -2.1, 0.35, 0.9], [S.teliti + 0.5, S.teliti + 2.3, 1.45, 0.35, 0.2], [S.ulang - 0.45, S.ulang - 0.35, -2.1, 0.35, 0.9], [S.ulang + 0.2, S.ulang + 2.0, 1.45, 0.35, 0.2]], moves: [[S.niat + 2.0, garuk, 11, 0.72], [S.teliti, 'diam', 11, 0.8], [S.teliti + 2.4, garuk, 11, 0.72], [S.ulang - 0.4, 'diam', 11, 0.8], [S.ulang + 2.1, P.sorak, 13, 0.62]], exprs: [[0, 'happy'], [S.niat + 1.9, 'confused'], [S.teliti - 0.05, 'happy'], [S.teliti + 2.3, 'confused'], [S.ulang - 0.4, 'curious'], [S.ulang + 2.0, 'eureka']], blinks: every(S.niat + 0.7, 2.4, 8) });
    const outro = {
      gitu: actor('gitu', { at: [-0.3, 1.2, 0.1], walks: [[E.minum - 0.35, E.minum + 0.75, 2.0, -1.9, 0.9]], moves: [[S.minum - 0.05, 'eureka', 14, 0.6], [E.minum + 0.7, { hands: { left: [1.05, 3.9, 1.35], right: [-1.05, 2.45, 0.1] }, poles: { left: [1, -0.4, 0], right: [-1, 0, -0.6] }, head: [0, 0, 0] }, 11, 0.75], [S.mandi + 0.55, 'kaget', 14, 0.6], [S.tawa, P.angkat, 12, 0.66]], turns: [[S.mandi + 0.5, 0.0, 10]], exprs: [[0, 'curious'], [S.minum - 0.05, 'eureka'], [S.mandi + 0.5, 'panic'], [S.tawa, 'laughing'], [S.hal - 0.05, 'happy'], [E.hal + 0.15, 'laughing']], blinks: [TO_END + 0.6] }),
    };
    outro.tara = actor('tara', { at: [-3.0, 0.3, 0.35], phase: 0.8, looks: [[S.mandi - 0.2, [0, 0.2, 0]], [S.tawa, [0, 0, 0]]], blinks: every(TO_END + 0.8, 2.4, 7) });
    const WALL = new THREE.Color('#CFE3DA'), KREM = new THREE.Color('#F6E6CC');
    return {
      cues: { TO_STUDIO, TO_DUA, TO_OTAK, TO_END, LUPA, BUKA },
      scenes: [
        { from: 0, set: rumah, bg: WALL, cast: intro, update(t) { rumah.userData.masuk.userData.buka(1); rumah.userData.wc.userData.buka(0); } },
        { from: TO_STUDIO, set: ruang, bg: KREM, cast: { gitu: jelas }, update(t) { pikir.forEach((g) => { g.visible = false; }); place(bk, 0.98 * pop(TO_STUDIO + 0.05, t)); bk.position.set(0, 8.35, 0); bk.rotation.set(-0.12, 0.06 * Math.sin(t * 1.2), 0); const u = smooth(S.bab + 0.4, S.bab + 1.5, t); bk.userData.lembar.rotation.y = -Math.PI * u; bk.userData.lembar.position.z = 0.16 + 0.02 * u; } },
        { from: TO_DUA, set: dua, wipe: false, bg: KREM, cast: { gitu: kecil }, update(t) { const { g } = dua.userData; g.position.set(0, 3.5, 0); g.rotation.set(0.1, 0, 0); g.scale.setScalar(1.0); },
          after(t) { const m = models.gitu; m.position.y += 3.52; const back = [S.niat, S.teliti + 0.02, S.ulang - 0.33], i = t >= back[2] ? 2 : t >= back[1] ? 1 : 0, x = m.position.x, ingat = i === 2 || x < 0.05, w = muka('gitu', 0, 1.5, 0), atas = [clamp(x + 0.55, -3.3, 3.2), 8.45, 0.4]; air.position.set(...atas); tanya.position.set(...atas); air.visible = ingat; tanya.visible = !ingat; const pt = ingat ? 1 : pop(back[i] + (i ? 1.45 : 1.05), t, 0.25); air.scale.setScalar(0.9 * (t < TO_DUA + 0.5 ? pop(TO_DUA + 0.1, t) : 1)); tanya.scale.setScalar(0.9 * Math.max(0.05, pt)); } },
        { from: TO_OTAK, set: ruang, wipe: false, bg: KREM, cast: { gitu: jelas }, update(t) { bk.visible = false; pikir.forEach((g, i) => { const a = i / 5 * Math.PI * 2 + (t - S.penuh) * 0.55; place(g, 0.92 * show(S.penuh + 0.15 + i * 0.2, TO_END + 1, t)); g.position.set(2.6 * Math.cos(a), 8.05 + 1.55 * Math.sin(a), 0.5 + 0.3 * Math.cos(a)); }); } },
        { from: TO_END, set: rumah, bg: WALL, cast: outro, update(t) { rumah.userData.masuk.userData.buka(0); rumah.userData.wc.userData.buka(smooth(BUKA + 0.35, BUKA + 0.9, t)); } },
      ],
      shots: [['potong', 0], [0, -1.6, 5.2, 16.6], [1.5, -0.6, 5.8, 14.4], [S.ngapain + 0.4, 0.1, 5.8, 15.4], [E.nanya, 0.1, 5.8, 15], [S.kaget + 0.35, -1.2, 5.5, 8.9], [TO_STUDIO, -1.2, 5.6, 8.0],
        ['potong', TO_STUDIO], [TO_STUDIO, 0, 6.5, 18.6], [TO_DUA, 0, 6.5, 17.6], ['potong', TO_DUA], [TO_DUA, 0, 6.3, 17.6], [S.teliti + 1.5, 0, 6.3, 16.8], [S.tahu, 0, 6.3, 16.8], [S.tahu + 0.35, 0.9, 6.5, 12.6], [S.ulang - 0.5, 0.9, 6.5, 12.3], ['potong', S.ulang - 0.4], [S.ulang - 0.4, 0, 6.3, 17.2], [TO_OTAK, 0, 6.3, 16.6], ['potong', TO_OTAK], [TO_OTAK, 0, 6.4, 18.4], [TO_END, 0, 6.4, 17],
        ['potong', TO_END], [TO_END, -0.4, 6.0, 15.6], [E.minum, 0, 5.8, 15.8], [S.mandi, 0.4, 5.8, 15.6], [S.tawa, 0.3, 5.9, 16], [S.hal + 0.1, 0, 7.6, 19.5], [DURATION, 0, 7.7, 19.9]],
      overlay(t) {
        stamp('BAB BARU', W / 2, 1610, 130, show(S.bab + 1.4, TO_DUA, t), TEAL); stamp('LUPA!', W / 2, 1560, 160, show(S.niat + 1.3, S.teliti - 0.1, t), RED, -0.08); stamp('LUPA LAGI!', W / 2, 1560, 130, show(S.teliti + 1.9, S.tahu - 0.1, t), RED, -0.08); stamp('INGAT!', W / 2, 1560, 150, show(S.ulang + 2.1, TO_OTAK, t), GREEN, -0.06); stamp('OTAK PENUH', W / 2, 1610, 120, show(S.penuh + 1.1, TO_END - 0.2, t), RED);
        if (t >= TO_DUA && t < TO_END) note([t < S.tahu ? 'Radvansky dkk., 2011' : 'McFadyen dkk., BMC Psychology 2021'], W / 2, 1765, t > S.tahu - 0.1 && t < S.ulang - 0.3 ? 0 : 1);
      },
    };
  },
});
