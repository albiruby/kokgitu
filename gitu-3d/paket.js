// Episode "Kok paket bisa sampai secepat itu?".
import * as THREE from 'three';
import { mesh, toon } from './gitu.js';
import { box, board, text } from './toko.js';
import { buildWarung } from './warung.js';
import { buildPaket, kausKaki } from './cokelat.js';
import { INK, RED, ORANGE, TEAL, GREEN, W, stamp, note, show } from './alat.js';
import { direct, jatuh, label, P, V, ball, rod, place, every, rand, floating, buildPanggung, clamp, mix, pop, smooth } from './episode.js';
export { canvas, W, H, FPS, sampleRate } from './episode.js';

const LINES = [
  ['cepat', 'gitu', 1.3, 'Hah? Baru pesan kemarin,|*udah sampai?*', { tag: 'surprised', baca: 'Kaget senang', blok: 1 }],
  ['antar', 'tara', 0.5, 'Kan ada yang *nganter.*', { baca: 'Datar' }],
  ['cuma', 'gitu', 0.4, 'Tapi kan *jauh banget!*', { baca: 'Nggak terima' }],
  ['kaget', 'gitu', 0.3, '', { tag: 'gasp' }], ['kokgitu', 'gitu', 0.05, '*Bentar, bongkar dulu!*', { baca: 'Frasa khas, paling ekspresif' }],
  ['jemput', 'gitu', 0.9, 'Paketmu dijemput, terus dikumpulin|di gudang besar, namanya *hub.*', { say: 'Paketmu dijemput, terus dikumpulin di gudang besar, namanya hab.', baca: '"Hub" dibaca "hab"', blok: 2 }],
  ['sortir', 'gitu', 0.5, 'Di situ, paket *disortir*|sesuai tujuan.', { baca: 'Jelas' }],
  ['bareng', 'gitu', 0.6, 'Terus berangkat *bareng-bareng*|ke hub berikutnya.', { say: 'Terus berangkat bareng-bareng ke hab berikutnya.', baca: 'Semangat' }],
  ['kurir', 'gitu', 0.4, 'Terakhir, *kurir* nganter ke rumah.', { baca: 'Tuntas' }],
  ['tahu', 'gitu', 0.7, 'Tapi, *tahu nggak?*', { tag: 'whispers', baca: 'Berbisik', blok: 3 }],
  ['mampir', 'gitu', 0.5, 'Paketmu bisa *mampir* ke kota|yang *nggak searah!*', { tag: 'surprised', baca: 'Heran' }],
  ['soal', 'gitu', 0.5, 'Soalnya, dikumpulin di satu titik|bisa *lebih efisien.*', { baca: 'Menjelaskan, pelan' }],
  ['beda', 'gitu', 0.5, 'Alurnya *beda-beda*|tiap ekspedisi, ya.', { baca: 'Santai' }],
  ['isi', 'gitu', 1.3, 'Akhirnya! Isinya...|*kaus kaki bayi?!*', { baca: 'Girang, lalu bingung', blok: 4 }],
  ['lagi', 'tara', 0.5, '*Lagi?*', { baca: 'Sangat datar' }],
  ['tawa', 'gitu', 0.4, '', { tag: 'laugh' }], ['hal', 'gitu', 0.15, 'Oke, *kebongkar!*', { baca: 'Hangat, penutup' }],
];
// potongan tiap kalimat dalam rekaman, [dari, sampai] detik
const CUT = {
  cepat: [0.00, 2.91], antar: [42.11, 43.57], cuma: [3.46, 4.43], kaget: [4.96, 5.26], kokgitu: [44.78, 46.14],
  jemput: [6.84, 11.34], sortir: [11.85, 14.42], bareng: [15.08, 17.37], kurir: [18.16, 19.93], tahu: [20.78, 21.96],
  mampir: [22.56, 25.28], soal: [25.96, 29.07], beda: [29.92, 31.59], isi: [32.24, 36.86], lagi: [43.85, 44.58],
  tawa: [36.86, 37.62], hal: [46.54, 48.1],
};
const KOTA = [['A', '#E8533F'], ['B', '#20A6AB'], ['C', '#F7C65B']], CARD = '#D9A066';
function kardus(i, s = 1) { const b = new THREE.Group(), [n, c] = KOTA[i]; box(b, CARD, 0, 0.5 * s, 0, 1.15 * s, s, s, 0.05); box(b, '#F1E2C4', 0, 0.5 * s, 0, 0.2 * s, 1.01 * s, 1.01 * s, 0.01, 0); const l = label(b, n, 0.62 * s, c, '#FFFFFF', 0.55 * s); l.position.set(0.2 * s, 0.5 * s, 0.56 * s); return b; }

function buildHub() { // ban berjalan dan tiga keranjang tujuan
  const s = buildPanggung('#C9CFD2');
  const belt = new THREE.Group(); belt.position.set(0, 9.6, -0.6); s.add(belt);
  box(belt, '#4A4750', 0, -0.2, 0, 14, 0.36, 1.7, 0.15); const marks = Array.from({ length: 16 }, () => box(belt, '#6B6570', 0, 0, 0, 0.1, 0.03, 1.6, 0.01, 0));
  for (let i = -3; i <= 3; i++) ball(belt, '#B9C2C6', i * 1.9, -0.2, 0.86, 0.15, 0.15, 0.04);
  const bins = KOTA.map(([n, c], i) => { const b = new THREE.Group(); b.position.set(-3.1 + i * 3.1, 6.35, 0); s.add(b); box(b, c, 0, 0, -0.75, 2.5, 1.5, 0.12, 0.04); box(b, c, 0, -0.7, 0, 2.5, 0.12, 1.6, 0.04); for (const x of [-1.2, 1.2]) box(b, c, x, 0, 0, 0.12, 1.5, 1.6, 0.04); box(b, c, 0, -0.1, 0.75, 2.5, 1.3, 0.12, 0.04); const l = label(b, `KOTA ${n}`, 2.0, '#FFFFFF', INK, 0.7); l.position.set(0, -0.1, 0.9); return b; });
  const boxes = Array.from({ length: 14 }, (_, i) => { const b = kardus([1, 0, 2, 0, 1, 2, 1, 2, 0, 0, 1, 2, 0, 1][i], 1); s.add(b); return b; }); s.userData = { belt, marks, bins, boxes, order: [1, 0, 2, 0, 1, 2, 1, 2, 0, 0, 1, 2, 0, 1] };
  floating(s); s.children[0].receiveShadow = true; return s;
}
const lerp2 = (pts, k) => { const n = pts.length - 1, q = clamp(k) * n, i = Math.min(n - 1, Math.floor(q)), f = q - i; return [mix(pts[i][0], pts[i + 1][0], f), mix(pts[i][1], pts[i + 1][1], f)]; };
const NODES = { toko: [190, 830], hub1: [520, 620], hub2: [1110, 480], rumah: [1365, 780], jauh: [820, 210] };
const peta = () => floating(board(new THREE.Group(), 8.4, 5.6, 1600, (c, w, h, { k = 0, jauh = 0, step = 0 }) => {
  c.fillStyle = '#BFE3F2'; c.fillRect(0, 0, w, h); c.fillStyle = '#CFE6B4'; c.beginPath(); c.moveTo(40, 760); c.bezierCurveTo(60, 380, 480, 420, 620, 160); c.bezierCurveTo(820, 0, 1120, 120, 1220, 300); c.bezierCurveTo(1580, 380, 1600, 760, 1500, 930); c.bezierCurveTo(1100, 1080, 500, 940, 240, 990); c.closePath(); c.fill(); c.lineWidth = 10; c.strokeStyle = '#8FB673'; c.stroke();
  const path = jauh ? [NODES.toko, NODES.hub1, NODES.jauh, NODES.hub2, NODES.rumah] : [NODES.toko, NODES.hub1, NODES.hub2, NODES.rumah];
  c.lineCap = c.lineJoin = 'round'; c.lineWidth = 16; c.strokeStyle = '#FFFFFF'; c.setLineDash([4, 34]); c.beginPath(); path.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); c.setLineDash([]);
  c.lineWidth = 20; c.strokeStyle = ORANGE; c.beginPath(); c.moveTo(...path[0]); for (let i = 1; i <= 60 * k; i++) c.lineTo(...lerp2(path, i / 60)); c.stroke();
  const pin = ([x, y], str, col, on) => { c.fillStyle = on ? col : '#A9B5B3'; c.beginPath(); c.arc(x, y, 46, 0, 7); c.fill(); c.lineWidth = 10; c.strokeStyle = '#FFFFFF'; c.stroke(); c.lineWidth = 16; c.strokeStyle = '#FFFFFF'; c.font = '900 66px Montserrat, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.strokeText(str, x, y + 92); text(c, str, x, y + 92, 66); };
  const n = path.length - 1; pin(NODES.toko, 'TOKO', TEAL, 1); pin(NODES.hub1, 'HUB', RED, k * n > 0.9); if (jauh) pin(NODES.jauh, 'KOTA LAIN', '#C96FB5', k * n > 1.9); pin(NODES.hub2, 'HUB', RED, k * n > n - 1.1); pin(NODES.rumah, 'RUMAH', GREEN, k > 0.97);
}, { frame: '#FFFFFF' }));
function truk() { const s = new THREE.Group(); box(s, '#FFFFFF', -0.35, 0.75, 0, 1.6, 1.05, 0.9, 0.06); box(s, ORANGE, -0.35, 0.6, 0.46, 1.6, 0.25, 0.02, 0.01, 0); box(s, ORANGE, 0.85, 0.6, 0, 0.75, 0.75, 0.88, 0.12); box(s, '#BDE7F0', 1.02, 0.75, 0.45, 0.35, 0.3, 0.03, 0.02, 0.002); for (const x of [-0.75, 0.75]) { mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.2, 24).rotateX(Math.PI / 2), toon(INK, 0.003), s, V(x, 0.2, 0.42)); ball(s, '#C9D3D2', x, 0.2, 0.53, 0.1, 0.1, 0.03, 0); } return floating(s); }

export const { voice, renderAt, DURATION, CUES, LINES: SCRIPT } = await direct({
  lines: LINES, vo: 'audio/paket.wav', cut: CUT,
  beeps: (S, E) => [[0.35, 1320, 0.12], [0.55, 1050, 0.25], ...every(S.sortir + 0.3, 0.55, 4).map((t) => [t, 520, 0.06]), [S.bareng + 0.3, 240, 0.25], [E.kurir - 0.2, 1320, 0.1], [S.mampir + 1.6, 420, 0.14], [S.isi + 0.5, 700, 0.08]],
  build({ S, E, DURATION, actor, add, palm, grab, press }) {
    const TO_STUDIO = S.jemput - 0.4, TO_PETA = S.bareng - 0.3, TO_END = S.isi - 0.95;
    const warung = add(buildWarung()), hub = add(buildHub()), studio = add(buildPanggung()), map = peta(), truck = truk(), sock = [add(kausKaki()), add(kausKaki())], held = add(kardus(1, 1.25)), open = add(buildPaket());
    studio.add(map, truck);
    const bawa = { ...P.pegang, hands: { left: [0.85, 3.05, 1.4], right: [-0.85, 3.05, 1.4] } };
    const intro = {
      mas: actor('mas', { at: [-0.4, 1.2, 0.0], start: bawa, phase: 1.7, walks: [], turns: [[0.3, -0.7, 9], [E.cepat + 0.3, 0.9, 9]], moves: [[S.cepat - 0.15, 'diam', 11, 0.8], [E.cepat - 0.3, { hands: { left: [1.5, 4.9, 0.6], right: [-1.05, 2.4, 0.1] }, poles: { left: [0.7, -1, 0], right: [-1, 0, -0.6] } }, 12, 0.7]], exprs: [[0, 'happy']], blinks: every(0.9, 2.2, 5) }),
      gitu: actor('gitu', { at: [-3.1, 1.5, 0.75], turns: [[S.kaget - 0.05, 0.1, 13]], moves: [[S.cepat - 0.35, bawa, 12, 0.72], [S.kaget, 'kaget', 15, 0.6, 0.1]], hops: [S.cepat + 0.1], exprs: [[0, 'happy'], [S.cepat - 0.1, 'surprised'], [S.antar + 0.5, 'confused'], [S.cuma, 'curious'], [S.kaget, 'surprised']], blinks: every(1.8, 2.6, 5) }),
      tara: actor('tara', { at: [2.6, 1.0, -0.35], phase: 0.8, looks: [[S.antar - 0.2, [0, -0.2, 0]]], blinks: every(1.1, 2.4, 6) }),
    };
    const hubG = actor('gitu', { at: [0, 1.7, 0], scale: 0.72, moves: [[S.jemput, P.atas, 12, 0.7], [S.jemput + 2, 'eureka', 13, 0.65], [S.sortir, P.kiri, 12, 0.7], [S.sortir + 1.2, P.atas, 12, 0.7]], exprs: [[0, 'curious'], [S.jemput + 2, 'happy'], [S.sortir + 1, 'surprised']], blinks: every(S.jemput + 1, 2.5, 5) });
    const petaG = actor('gitu', { at: [0, 1.7, 0], scale: 0.72, moves: [[S.bareng, P.sorak, 13, 0.65], [S.kurir, P.atas, 12, 0.7], [S.tahu - 0.1, P.bisik, 10, 0.8], [S.mampir, P.kiri, 12, 0.7], [S.mampir + 1.5, 'kaget', 14, 0.62], [S.soal, 'eureka', 13, 0.65], [S.beda, P.angkat, 12, 0.7]], exprs: [[0, 'happy'], [S.tahu - 0.1, 'curious'], [S.mampir + 1.4, 'surprised'], [S.soal, 'happy'], [S.beda, 'curious']], blinks: every(S.bareng + 1, 2.6, 9) });
    const outro = {
      tara: actor('tara', { at: [2.4, 1.0, -0.3], phase: 0.8, looks: [[S.lagi - 0.4, [0.1, -0.25, 0]], [S.tawa, [0, 0, 0]]], blinks: every(TO_END + 0.7, 2.4, 7) }),
      gitu: actor('gitu', { at: [-1.7, 1.1, 0.35], start: { hands: { left: [1.0, 2.9, 1.2], right: [-0.4, 2.6, 1.2] }, poles: { left: [1, 0, 0], right: [-1, 0, 0] }, head: [0.2, 0.1, 0] }, moves: [[S.isi + 0.35, { hands: { left: [1.05, 2.45, 0.1], right: [-1.05, 4.3, 1.4] }, poles: { left: [1, 0, -0.6], right: [-1, 0.1, 0] } }, 12, 0.7], [S.tawa, P.angkat, 12, 0.66]], exprs: [[0, 'happy'], [S.isi + 1.0, 'surprised'], [S.lagi + 0.2, 'confused'], [S.tawa, 'laughing'], [S.hal - 0.05, 'happy'], [E.hal + 0.15, 'laughing']], blinks: every(TO_END + 0.5, 2.1, 6) }),
    };
    const SKY = new THREE.Color('#BDE7F0'), WALL = new THREE.Color('#F6D9B0'), GUDANG = new THREE.Color('#DDE6EA'), hide = () => { for (const o of [...sock, held, open]) o.visible = false; };
    const speed = 2.1, gap = 1.75;
    return {
      cues: { TO_STUDIO, TO_PETA, TO_END },
      scenes: [
        { from: 0, set: warung, bg: SKY, cast: intro, update: hide, after(t) { held.visible = true; const mid = (n) => palm(n, 'L').add(palm(n, 'R')).multiplyScalar(0.5), k = smooth(S.cepat - 0.3, S.cepat + 0.1, t); held.position.lerpVectors(mid('mas'), mid('gitu'), k); held.position.y -= 0.5; held.position.z += 0.2; held.rotation.y = mix(models_turn('mas'), models_turn('gitu'), k);
          held.updateMatrixWorld(true); // telapak kedua orang menempel di sisi kardus
          for (const [n, k2] of [['mas', 1 - smooth(S.cepat + 0.02, S.cepat + 0.25, t)], ['gitu', smooth(S.cepat - 0.35, S.cepat - 0.08, t) * (1 - smooth(S.kaget, S.kaget + 0.1, t))]]) for (const [side, s] of [['L', 1], ['R', -1]]) {
            const a = models_turn(n), x = V(Math.cos(a), 0, -Math.sin(a)); press(n, side, held.position.clone().add(V(0, 0.5)).addScaledVector(x, s * 0.7), { telapak: x.clone().multiplyScalar(-s).toArray(), jari: [Math.sin(a), 0, Math.cos(a)], k: k2 });
          }
          if (t > S.kaget) { const u = t - S.kaget; const h0 = held.position.y, land = Math.sqrt(2 * h0 / 42), go = Math.min(1, u / (land * 1.5)); held.position.y = jatuh(h0, u) + 0.25 * Math.sin(Math.PI * Math.min(1, u / land)); held.position.x += 0.4 * go; held.position.z += 0.9 * go; held.rotation.x = 0.22 * Math.sin(Math.PI * Math.min(1, u / (land * 1.6))); } } },
        { from: TO_STUDIO, set: hub, bg: GUDANG, cast: { gitu: hubG }, update(t) { hide(); const { marks, bins, boxes, order } = hub.userData, run = t - TO_STUDIO;
          marks.forEach((m, i) => { m.position.x = ((i * 0.9 + run * speed) % 14.4) - 7.2; });
          boxes.forEach((b, i) => { const x0 = -1.5 - i * gap + run * speed, bx = bins[order[i]].position.x, late = Math.max(0, x0 - bx) / speed; b.visible = x0 > -6.5; const fall = Math.min(1, late / 0.43), pile = order.slice(0, i).filter((q) => q === order[i]).length;
            b.position.set(Math.min(x0, bx) + (pile % 2 ? 0.45 : -0.45) * fall, late > 0 ? mix(9.6, 5.75 + 0.3 * pile, fall * fall) : 9.6, mix(-0.6, late > 0 ? 0.0 : -0.6, Math.min(1, late * 4)) + (late > 0 ? 1.1 * Math.sin(Math.PI * fall) : 0)); b.rotation.set(0, 0.3 * fall * (pile % 2 ? 1 : -1), 0); b.scale.setScalar(mix(1, 0.8, fall)); }); } },
        { from: TO_PETA, wipe: false, set: studio, bg: WALL, cast: { gitu: petaG }, update(t) { hide(); const far = t > S.mampir - 0.2, k = far ? smooth(S.mampir + 0.3, S.soal + 0.6, t) : 0.02 + 0.98 * smooth(S.bareng + 0.1, E.kurir - 0.1, t), up = 6 * smooth(S.tahu - 0.2, S.tahu + 0.2, t) * (1 - smooth(S.mampir - 0.25, S.mampir + 0.25, t));
          place(map, pop(TO_PETA, t)); map.position.set(0, 8.25 + up + 0.06 * Math.sin(t * 2), 0); map.userData.draw({ k: Math.round(k * 60) / 60, jauh: far ? 1 : 0 });
          const path = far ? [NODES.toko, NODES.hub1, NODES.jauh, NODES.hub2, NODES.rumah] : [NODES.toko, NODES.hub1, NODES.hub2, NODES.rumah], [x, y] = lerp2(path, k), [x2] = lerp2(path, Math.min(1, k + 0.02)); truck.position.set((x / 1600 - 0.5) * 8.4, map.position.y + (0.5 - y / 1067) * 5.6 + 0.25 + 0.05 * Math.abs(Math.sin(t * 12)), 0.7); truck.rotation.y = x2 < x - 0.5 ? Math.PI : 0; truck.scale.setScalar(0.72 * Math.max(0.01, pop(TO_PETA + 0.1, t))); } },
        { from: TO_END, set: warung, bg: SKY, cast: outro, update() { hide(); open.visible = true; open.position.set(0.2, 0, 2.1); }, after(t) { sock.forEach((s, i) => { s.scale.setScalar(1.0); if (t > S.isi + 0.3) grab('gitu', 'R', s, 'kaus_kaki', 'top_pinch', { rot: [0, i ? 0.25 : -0.25, i ? 0.13 : -0.11], gerak: [S.isi + 0.2, S.isi + 0.45], fase: i }); }); } },
      ],
      shots: [['potong', 0], [0, -0.3, 6.4, 18.8], [E.cepat, -0.4, 6.2, 17.2], [E.antar, 0, 6.1, 16.8], [S.cuma + 0.4, -1.6, 5.8, 13.5], [S.kaget, -1.8, 5.8, 13], [S.kaget + 0.35, -3.0, 5.5, 8.6], [TO_STUDIO, -3.0, 5.6, 7.8],
        ['potong', TO_STUDIO], [TO_STUDIO, 0, 6.6, 19.2], [S.jemput + 1, 0, 6.6, 18.2], [TO_PETA, 0, 6.6, 17.6], ['potong', TO_PETA], [TO_PETA, 0, 6.5, 18.6], [E.kurir, 0, 6.5, 17.8], [S.tahu + 0.15, 0, 4.0, 8.4], [E.tahu, 0, 4.0, 8.0], [S.mampir + 0.5, 0, 6.5, 18], [TO_END, 0, 6.5, 17.2],
        ['potong', TO_END], [TO_END, 0.1, 6.2, 17.4], [E.isi, 0, 5.7, 14.8], [S.tawa, 0.1, 5.8, 15.4], [S.hal + 0.1, 0, 7.6, 19.5], [DURATION, 0, 7.7, 19.9]],
      overlay(t) {
        stamp('PAKET!', 540, 1620, 150, show(0.35, S.cepat - 0.1, t), ORANGE, -0.08); stamp('HUB', W / 2, 1610, 170, show(E.jemput - 0.4, S.sortir, t), TEAL); stamp('MUTER DULU!', W / 2, 1610, 120, show(S.mampir + 1.5, S.soal, t), RED);
        if (t >= TO_STUDIO && t < TO_END) note(['Rute cuma ilustrasi. Sumber: detikFinance, GNFI'], W / 2, 1765, t > S.tahu - 0.1 && t < S.mampir + 0.4 ? 0 : smooth(TO_STUDIO + 0.3, TO_STUDIO + 0.6, t));
      },
    };
    function models_turn(n) { return intro[n].model.rotation.y; }
  },
});
