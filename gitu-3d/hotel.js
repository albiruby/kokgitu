// Episode "Ada orang yang kerjanya tidur di hotel?".
import * as THREE from 'three';
import { mesh, toon } from './gitu.js';
import { box, board, text } from './toko.js';
import { kamar, ranjang, selimut, sepatu, rebah, kaca, jamDinding } from './sarana.js';
import { INK, RED, ORANGE, TEAL, GREEN, W, stamp, note, show } from './alat.js';
import { direct, label, P, V, ball, rod, lathe, place, every, floating, mix, pop, smooth } from './episode.js';
export { canvas, W, H, FPS, sampleRate } from './episode.js';

const LINES = [
  ['tidur', 'gitu', 0.9, 'Dia tidur,|terus *dibayar?!*', { tag: 'surprised', baca: 'Nggak percaya', blok: 1 }],
  ['iri', 'tara', 0.5, 'Jangan *iri.*', { baca: 'Datar' }],
  ['kaget', 'gitu', 0.4, '', { tag: 'gasp' }], ['kokgitu', 'gitu', 0.05, '*Bentar, bongkar dulu!*', { baca: 'Frasa khas, paling ekspresif' }],
  ['nama', 'gitu', 0.9, 'Namanya *inspektur hotel,*|atau tamu misterius.', { baca: 'Sok misterius', blok: 2 }],
  ['diam', 'gitu', 0.5, 'Dia nginap *diam-diam,*|kayak tamu biasa.', { baca: 'Pelan' }],
  ['sambut', 'gitu', 0.6, 'Yang dicatat: *disambutnya*|cepat nggak?', { baca: 'Serius' }],
  ['bersih', 'gitu', 0.5, 'Kamarnya bersih nggak?|*Rambut di seprai* juga dicari!', { baca: 'Agak geli' }],
  ['tahu', 'gitu', 1.0, 'Tapi, *tahu nggak?*', { tag: 'whispers', baca: 'Berbisik', blok: 3 }],
  ['acak', 'gitu', 0.5, 'Ada yang sengaja|*ngacak sepatunya* sendiri.', { baca: 'Membuka rahasia' }],
  ['rapi', 'gitu', 0.6, 'Buat ngecek: *dirapiin,*|atau dibiarin?', { baca: 'Penasaran' }],
  ['bisa', 'gitu', 2.5, 'Aku juga bisa|*tidur seharian!*', { baca: 'Yakin banget', blok: 4 }],
  ['mana', 'tara', 0.6, '*Laporannya* mana?', { baca: 'Datar' }],
  ['tawa', 'gitu', 0.8, '', { tag: 'laugh' }], ['hal', 'gitu', 0.15, 'Oke, *kebongkar!*', { baca: 'Hangat, penutup' }],
];
// potongan tiap kalimat dalam rekaman, [dari, sampai] detik
const CUT = {
  tidur: [0.00, 3.54], iri: [37.22, 38.21], kaget: [3.80, 4.07], kokgitu: [39.86, 41.22], nama: [5.99, 10.25],
  diam: [10.95, 12.98], sambut: [13.79, 16.36], bersih: [17.26, 20.86], tahu: [21.87, 22.95], acak: [23.88, 26.22],
  rapi: [26.92, 29.45], bisa: [30.15, 32.29], mana: [38.97, 39.66], tawa: [33.06, 33.27], hal: [41.62, 43.18],
};
function buildHotel() { const s = kamar({ wall: '#D8E4E0', floor: '#A8744A', jendela: [-3.1, 8.6], malam: true }); box(s, '#C96F4A', 0, 0.03, 1.4, 13, 0.08, 7, 0.03, 0); const l = board(s, 2.6, 1.7, 700, (c, w, h) => { c.fillStyle = '#F7C65B'; c.fillRect(0, 0, w, h); text(c, 'KAMAR 107', w / 2, h / 2, 92); }, { frame: '#8F5A2E' }); l.position.set(2.6, 9.2, -4.1); const kasur = ranjang({ kain: '#FFFFFF' }), sel = selimut('#4DA3D9', -1.0, 3.3, 1.85); kasur.position.z = sel.position.z = 1.7; s.add(kasur, sel); s.userData = { kasur, sel }; return s; }
function buildLobi() { const s = kamar({ wall: '#F2D6B0', floor: '#8F6A4A', lis: '#8F5A2E' }); const b = board(s, 5.2, 1.2, 1300, (c, w, h) => { c.fillStyle = TEAL; c.fillRect(0, 0, w, h); text(c, 'HOTEL MIMPI', w / 2, h * 0.54, 160, '#FFFFFF'); }); b.position.set(0.8, 9.35, -4.0); const meja = new THREE.Group(); s.add(meja); meja.position.set(2.3, 0, -0.9); box(meja, '#8F5A2E', 0, 1.45, 0, 4.6, 2.9, 1.5, 0.12); box(meja, '#FFF1D6', 0, 3.0, 0, 5.0, 0.25, 1.9, 0.08); lathe(meja, '#F7C65B', [[0, 3.15], [0.36, 3.15], [0.34, 3.25], [0.3, 3.4], [0.12, 3.53], [0, 3.55]]).position.set(-1.5, 0, 0.3); ball(meja, '#F7C65B', -1.5, 3.6, 0.3, 0.07); const jam = jamDinding(0.95); jam.position.set(-3.2, 9.3, -3.95); s.add(jam); s.userData = { jam }; return s; }
function koper() { const o = new THREE.Group(); box(o, '#E8533F', 0, 1.0, 0, 1.5, 1.9, 0.75, 0.2); for (const x of [-0.4, 0, 0.4]) box(o, '#C43F2E', x, 1.0, 0.39, 0.08, 1.6, 0.04, 0.02, 0); for (const x of [-0.3, 0.3]) rod(o, '#4A4750', [x, 1.9, 0], [x, 2.75, 0], 0.045); rod(o, '#4A4750', [-0.34, 2.75, 0], [0.34, 2.75, 0], 0.08); for (const x of [-0.5, 0.5]) ball(o, '#2D292E', x, 0.08, 0.2, 0.12); return o; }
function papanCek() { const o = new THREE.Group(); box(o, '#B9783F', 0, 0, 0, 1.5, 2.0, 0.09, 0.08); box(o, '#FFFFFF', 0, -0.07, 0.06, 1.28, 1.7, 0.03, 0.02, 0.002); box(o, '#8A8496', 0, 0.92, 0.09, 0.6, 0.2, 0.12, 0.05); for (let i = 0; i < 4; i++) { box(o, GREEN, -0.42, 0.5 - i * 0.38, 0.09, 0.18, 0.18, 0.03, 0.03, 0); box(o, '#BFC9C8', 0.14, 0.5 - i * 0.38, 0.09, 0.7, 0.08, 0.02, 0.01, 0); } return o; }
/** Seprai dari dekat dengan sehelai rambut, dilihat lewat kaca pembesar. */
function seprai() { const o = new THREE.Group(); box(o, '#FFFFFF', 0, 0, -0.3, 8.6, 4.6, 0.3, 0.25); for (let i = -5; i <= 5; i++) box(o, '#E4ECEE', i * 0.78, 0, -0.13, 0.05, 4.4, 0.02, 0.01, 0); const garis = new THREE.CatmullRomCurve3([V(-0.75, -0.35, 0), V(-0.3, 0.3, 0.02), V(0.2, -0.15, 0), V(0.55, 0.4, 0.02), V(0.8, 0.05, 0)]); const kecil = mesh(new THREE.TubeGeometry(garis, 60, 0.028, 8), toon('#2D292E', 0), o), k = kaca(1.35); o.add(k); o.userData = { k, kecil }; return floating(o); }

export const { voice, renderAt, DURATION, CUES, LINES: SCRIPT } = await direct({
  lines: LINES, vo: 'audio/hotel.wav', cut: CUT,
  beeps: (S, E) => [...every(0.1, 1.0, 1).map((t) => [t, 130, 0.7, 90]), [S.sambut + 0.5, 1760, 0.35], ...every(S.sambut + 0.8, 0.4, 3).map((t) => [t, 1000, 0.035]), [S.bersih + 1.9, 1320, 0.12], [S.acak + 0.95, 140, 0.09], [S.acak + 1.15, 120, 0.09], [E.rapi - 0.15, 500, 0.2, 900], [E.rapi + 0.15, 1320, 0.1], [E.rapi + 0.3, 1760, 0.14], [S.mana + 0.7, 300, 0.12]],
  build({ S, E, DURATION, actor, add, models, muka, grab }) {
    const TO_LOBI = S.nama - 0.4, TO_SEPRAI = S.bersih - 0.3, TO_SEPATU = S.acak - 0.35, TO_END = S.bisa - 1.0, RAPI = E.rapi - 0.2;
    const hotel = add(buildHotel()), lobi = add(buildLobi()), dekat = add(kamar({ wall: '#D8E4E0', floor: '#A8744A' })), kain = seprai(), alas = new THREE.Group(), S1 = sepatu(), S2 = sepatu(), tas = add(koper()), papan = add(papanCek()), zz = add(new THREE.Group()); dekat.add(kain, alas); box(alas, '#4DA3D9', 0, 0.06, 0, 7.6, 0.12, 4.2, 0.05); box(alas, '#8CC8EA', 0, 0.13, 0, 6.9, 0.03, 3.5, 0.02, 0); alas.add(S1, S2); add(alas); dekat.add(alas); S1.scale.setScalar(1.9); S2.scale.set(1.9, 1.9, -1.9);
    const Z = [0, 1, 2].map((i) => { const l = label(zz, 'Z', 0.8, '#FFFFFF', '#4DA3D9', 0.8); return floating(l); });
    const tidur = (n, t, k = 0.72) => { rebah(models[n], 1.95, 2.45 + 0.035 * Math.sin(t * 1.9), 1.7); };
    const napas = (t) => hotel.userData.sel.scale.set(1, 1 + 0.03 * Math.sin(t * 1.9), 1), zzz = (t, on) => { Z.forEach((l, i) => { const v = (t * 0.42 + i / 3) % 1; l.visible = on; l.position.set(-3.0 + 0.3 * v + 0.2 * Math.sin(v * 9), 4.2 + 2.2 * v, 2.3); l.rotation.z = 0.25 * Math.sin(v * 7); l.scale.setScalar(Math.max(0.01, (0.5 + 0.6 * v) * Math.min(1, 5 * v, 4 * (1 - v)))); }); };
    const hide = () => { tas.visible = papan.visible = false; Z.forEach((l) => { l.visible = false; }); };
    const intro = {
      kakak: actor('kakak', { at: [0, 0, 0], scale: 0.7, exprs: [[0, 'blink']] }),
      gitu: actor('gitu', { at: [-0.35, -1.4, 0.0], turns: [[S.kaget - 0.05, 0.05, 13]], moves: [[S.tidur - 0.3, P.angkat, 12, 0.7], [S.iri, 'diam', 10, 0.8], [S.kaget, 'kaget', 15, 0.6, 0.1]], looks: [[0.05, [0.3, -0.3, 0]], [S.tidur + 0.8, [0, 0.1, 0]]], exprs: [[0, 'curious'], [S.tidur - 0.1, 'surprised'], [S.iri + 0.5, 'confused'], [S.kaget, 'surprised']], blinks: [0.6, 3.1] }),
      tara: actor('tara', { at: [2.45, -1.4, -0.25], phase: 0.8, looks: [[0.05, [0.15, 0, 0]], [S.iri - 0.2, [0, -0.15, 0]]], blinks: every(1.1, 2.4, 5) }),
    };
    const TAS = { hands: { left: [1.05, 2.45, 0.1], right: [-1.35, 2.75, 0.35] }, poles: { left: [1, 0, -0.6], right: [-1, 0, -0.6] }, head: [0, 0, 0] };
    const nginap = {
      kakak: actor('kakak', { at: [-5.2, 0.6, 0.6], start: TAS, walks: [[S.nama + 0.2, S.nama + 1.9, -0.35, 0.6, 0.55]], turns: [[S.diam + 0.2, 0.05, 9], [S.sambut - 0.1, 0.6, 9]], exprs: [[0, 'happy'], [S.diam + 0.3, 'confused'], [S.sambut, 'curious']], blinks: every(S.nama + 0.7, 2.2, 5) }),
      ibu: actor('ibu', { at: [2.4, -2.4, -0.2], phase: 0.4, moves: [[S.sambut + 0.75, P.sorak, 13, 0.66], [S.sambut + 1.9, P.angkat, 11, 0.75]], exprs: [[0, 'happy'], [S.sambut + 0.7, 'eureka']], blinks: every(S.nama + 1.1, 2.5, 5) }),
      gitu: actor('gitu', { at: [-3.4, 2.2, 0.5], scale: 0.72, moves: [[S.nama, P.tunjukL, 12, 0.7], [S.diam, P.bisik, 11, 0.75], [S.sambut, P.tunjukL, 12, 0.7]], exprs: [[0, 'curious'], [S.sambut, 'happy']], blinks: every(S.nama + 1, 2.6, 4) }),
    };
    const jelas = actor('gitu', { at: [0, 1.6, 0], scale: 0.72, moves: [[S.bersih, P.atas, 12, 0.7], [S.bersih + 1.8, 'kaget', 14, 0.62], [S.tahu - 0.1, P.bisik, 10, 0.8], [S.acak, P.atas, 12, 0.7], [S.rapi, 'mikir', 11, 0.8], [RAPI + 0.2, P.sorak, 14, 0.62]], exprs: [[0, 'curious'], [S.bersih + 1.7, 'panic'], [S.tahu - 0.1, 'curious'], [S.acak + 0.9, 'surprised'], [S.rapi, 'confused'], [RAPI + 0.2, 'eureka']], blinks: every(S.bersih + 0.9, 2.6, 8) });
    const outro = {
      gitu: actor('gitu', { at: [0, 0, 0], scale: 0.7, exprs: [[0, 'happy'], [E.bisa + 0.25, 'blink'], [S.mana + 0.75, 'panic'], [S.tawa, 'laughing'], [S.hal - 0.05, 'happy'], [E.hal + 0.15, 'laughing']], blinks: [TO_END + 0.7] }),
      tara: actor('tara', { at: [2.0, -1.4, -0.15], phase: 0.8, start: { hands: { left: [1.05, 2.45, 0.1], right: [-1.5, 3.55, 0.95] }, poles: { left: [1, 0, -0.6], right: [-1, -0.6, 0] }, head: [0.12, -0.2, 0] }, looks: [[S.tawa, [0, 0.1, 0]]], blinks: every(TO_END + 0.5, 2.4, 7) }),
    };
    const BG = new THREE.Color('#D8E4E0'), LB = new THREE.Color('#F2D6B0');
    return {
      cues: { TO_LOBI, TO_SEPRAI, TO_SEPATU, TO_END, RAPI },
      scenes: [
        { from: 0, set: hotel, bg: BG, cast: intro, update(t) { hide(); napas(t); zzz(t, true); }, after(t) { tidur('kakak', t); }, mulut: (n) => (n === 'kakak' ? 'smile' : undefined) },
        { from: TO_LOBI, set: lobi, bg: LB, cast: nginap, mulut: (n) => (n === 'gitu' ? undefined : 'smile'), update(t) { hide(); lobi.userData.jam.userData.jam(9 + Math.max(0, t - S.sambut) * 0.12); }, after() { tas.visible = true; grab('kakak', 'R', tas, 'koper', 'wrap_grip'); tas.updateMatrixWorld(true); const q = tas.localToWorld(V(0, 2.75, 0)); tas.rotation.set(0, 0.4, 0); tas.position.set(q.x, Math.max(0, q.y - 2.75), q.z); } },
        { from: TO_SEPRAI, set: dekat, wipe: false, bg: BG, cast: { gitu: jelas }, update(t) { hide(); alas.visible = false; kain.visible = true; const up = 9 * smooth(S.tahu - 0.2, S.tahu + 0.25, t); kain.scale.setScalar(pop(TO_SEPRAI + 0.05, t)); kain.position.set(0, 8.3 + up, 0); const u = smooth(S.bersih + 0.3, S.bersih + 1.8, t), { k, kecil } = kain.userData; k.position.set(mix(-2.6, 1.15, u) , mix(-0.9, 0.35, u) + 0.35 * Math.sin(u * Math.PI * 2), 0.45); kecil.position.set(1.15, 0.3, -0.08); const z = 1 + 0.9 * smooth(0.8, 1, u); kecil.scale.set(z, z, 1); kecil.position.z = -0.08 + 0.1 * smooth(0.8, 1, u); } },
        { from: TO_SEPATU, set: dekat, wipe: false, bg: BG, cast: { gitu: jelas }, update(t) { hide(); kain.visible = false; alas.visible = true; const s = pop(TO_SEPATU + 0.05, t); alas.scale.setScalar(s); alas.position.set(0, 7.0, 0); alas.rotation.set(0.62, 0, 0);
            const T = S.acak + 0.95, r = smooth(RAPI, RAPI + 0.45, t), jatuh = (at) => { const u = t - at + 0.35; return u < 0 ? 5 : t < at ? 5 - 41 * u * u : 0.45 * Math.exp(-8 * (t - at)) * Math.abs(Math.sin(15 * (t - at))); }, hop = 0.9 * Math.sin(Math.PI * r);
            S1.position.set(mix(-1.9, -0.1, r), 0.14 + jatuh(T) + hop + mix(0.0, 0, r), mix(0.7, 0.62, r)); S1.rotation.set(mix(0, 0, r), mix(2.4, 0, r) + (t < T ? 4 * (T - t) : 0), t < T ? 3 * (T - t) : 0); S2.position.set(mix(1.7, -0.1, r), 0.14 + jatuh(T + 0.2) + hop + mix(0.55, 0, r), mix(-0.55, -0.55, r)); S2.rotation.set(mix(1.5, 0, r), mix(-0.9, 0, r) + (t < T + 0.2 ? 4 * (T + 0.2 - t) : 0), 0); } },
        { from: TO_END, set: hotel, bg: BG, cast: outro, update(t) { hide(); napas(t); zzz(t, t > E.bisa + 0.4 && t < S.mana + 0.7); }, after(t) { tidur('gitu', t); const b = t > S.mana + 0.7 ? 0.12 * Math.exp(-4 * (t - S.mana - 0.7)) * Math.sin(26 * (t - S.mana - 0.7)) : 0; models.gitu.position.y += b; papan.visible = true; grab('tara', 'R', papan, 'papan_cek', 'side_hold', { rot: [0, -0.1, 0.05] }); }, mulut: (n, t) => (n === 'gitu' && t > E.bisa + 0.2 && t < S.mana + 0.7 ? 'smile' : undefined) },
      ],
      shots: [['potong', 0], [0, -1.6, 3.4, 9.6], [0.75, -1.4, 3.5, 9.6], [S.tidur + 0.1, 0, 5.4, 17], [E.iri, 0, 5.4, 16], [S.kaget + 0.35, -0.35, 5.5, 9.6], [TO_LOBI, -0.35, 5.6, 8.8],
        ['potong', TO_LOBI], [TO_LOBI, -0.2, 5.7, 18], [E.diam, -0.4, 5.6, 16.4], [S.sambut + 0.6, 0.5, 5.6, 16.4], [TO_SEPRAI, 0.6, 5.6, 15.6],
        ['potong', TO_SEPRAI], [TO_SEPRAI, 0, 6.5, 18.6], [E.bersih, 0, 6.6, 17], [S.tahu - 0.1, 0, 6.5, 17.2], [S.tahu + 0.25, 0, 4.0, 8.4], [TO_SEPATU, 0, 4.0, 8.0], ['potong', TO_SEPATU], [TO_SEPATU, 0, 6.3, 18.4], [TO_END, 0, 6.3, 17],
        ['potong', TO_END], [TO_END, -0.2, 4.9, 15.6], [E.bisa, -0.5, 4.8, 14.6], [S.mana, 0, 5.2, 15], [S.tawa, 0, 5.2, 15.6], [S.hal + 0.1, 0, 7.6, 19.5], [DURATION, 0, 7.7, 19.9]],
      overlay(t) {
        stamp('ZZZZ...', W / 2, 1560, 170, show(0.1, S.tidur - 0.1, t), '#4DA3D9', -0.08); stamp('TAMU MISTERIUS', W / 2, 1610, 104, show(S.nama + 1.2, S.diam + 0.2, t), TEAL); stamp('TING!', 700, 1000, 120, show(S.sambut + 0.45, S.sambut + 1.1, t), ORANGE, 0.08); stamp('ADA RAMBUT!', W / 2, 1610, 118, show(S.bersih + 1.9, S.tahu - 0.2, t), RED); stamp('BUK!', W / 2, 1610, 140, show(S.acak + 0.95, S.acak + 1.5, t), '#8F5A2E', -0.08); stamp('DIRAPIIN!', W / 2, 1610, 130, show(RAPI + 0.35, TO_END - 0.25, t), GREEN);
        if (t >= TO_LOBI && t < TO_END) note([t < TO_SEPRAI ? 'Sumber: AFAR, wawancara mantan inspektur hotel' : t < TO_SEPATU ? 'Sumber: Which?' : 'Sumber: AFAR'], W / 2, 1765, t > S.tahu - 0.1 && t < S.acak - 0.3 ? 0 : 1, t < TO_SEPRAI || t > TO_SEPATU ? '#FFFFFF' : '#FFFFFF');
      },
    };
  },
});
