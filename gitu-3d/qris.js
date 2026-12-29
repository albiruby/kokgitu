// Episode "Kok pembayaran QRIS bisa langsung masuk?".
import * as THREE from 'three';
import { mesh, toon } from './gitu.js';
import { box, board, text } from './toko.js';
import { buildWarung } from './warung.js';
import { hape, amplop } from './sarana.js';
import { pola } from './ikon.js';
import { INK, RED, ORANGE, TEAL, GREEN, W, stamp, note, show } from './alat.js';
import { direct, label, P, V, ball, rod, lathe, place, every, rand, floating, buildPanggung, mix, pop, smooth, clamp } from './episode.js';
export { canvas, W, H, FPS, sampleRate } from './episode.js';

const LINES = [
  ['masuk', 'gitu', 1.5, 'Lho, udah masuk?|*Cepat banget!*', { tag: 'surprised', baca: 'Kaget senang', blok: 1 }],
  ['kabar', 'tara', 0.5, 'Itu baru *kabarnya.*', { baca: 'Datar' }],
  ['kaget', 'gitu', 0.4, '', { tag: 'gasp' }], ['kokgitu', 'gitu', 0.05, '*Bentar, bongkar dulu!*', { baca: 'Frasa khas, paling ekspresif' }],
  ['kode', 'gitu', 0.9, 'Kode QR itu semacam|*alamat* si penjual.', { baca: 'Mulai menjelaskan', blok: 2 }],
  ['saldo', 'gitu', 0.6, 'Begitu dibayar, aplikasimu ngecek:|*saldonya cukup?*', { baca: 'Agak deg-degan' }],
  ['switch', 'gitu', 0.7, 'Pesannya lewat *lembaga switching,*|semacam kantor pos pusat.', { say: 'Pesannya lewat lembaga switcing, semacam kantor pos pusat.', baca: '"Switching" dibaca "swicing"' }],
  ['ting', 'gitu', 0.6, 'Terus diterusin ke aplikasi|penjual, dan... *ting!*', { baca: 'Makin semangat, "ting" ceria' }],
  ['tahu', 'gitu', 1.0, 'Tapi, *tahu nggak?*', { tag: 'whispers', baca: 'Berbisik', blok: 3 }],
  ['duluan', 'gitu', 0.5, 'Yang sampai duluan itu|cuma *pesannya.*', { baca: 'Membuka rahasia' }],
  ['uang', 'gitu', 0.6, 'Uangnya bisa masuk rekening|belakangan, *misalnya besoknya.*', { baca: 'Heran' }],
  ['kosong', 'gitu', 1.2, 'Kalau *saldoku kosong?*', { baca: 'Penasaran polos', blok: 4 }],
  ['malu', 'tara', 0.6, 'Yang masuk *malunya.*', { baca: 'Datar' }],
  ['tawa', 'gitu', 0.8, '', { tag: 'laugh' }], ['hal', 'gitu', 0.15, 'Oke, *kebongkar!*', { baca: 'Hangat, penutup' }],
];
// potongan tiap kalimat dalam rekaman, [dari, sampai] detik
const CUT = {
  masuk: [0.00, 2.57], kabar: [28.87, 30.06], kaget: [2.87, 3.10], kokgitu: [32.71, 34.07], kode: [4.38, 7.12],
  saldo: [7.12, 10.57], switch: [11.11, 14.51], ting: [14.64, 17.51], tahu: [17.80, 18.38], duluan: [18.58, 20.95],
  uang: [20.95, 24.35], kosong: [24.40, 25.49], malu: [30.27, 32.51], tawa: [25.77, 26.83], hal: [34.47, 36.03],
};
function standee(s = 1) { const o = new THREE.Group(); const l = board(o, 1.5, 2.0, 600, (c, w, h) => { c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, w, h); c.fillStyle = RED; c.fillRect(0, 0, w, 130); text(c, 'BAYAR DI SINI', w / 2, 68, 62, '#FFFFFF'); pola(c, 90, 180, 420); text(c, 'WARUNG BU SARI', w / 2, 690, 50); text(c, 'contoh, bukan kode asli', w / 2, 755, 34, '#8A8496'); }, { frame: '#4A4750' }); l.position.y = 1.15; box(o, '#8F5A2E', 0, 0.08, 0, 1.7, 0.18, 0.8, 0.05); o.scale.setScalar(s); return o; }
const layarBayar = (c, w, h, { mode = 'pindai', k = 1 } = {}) => { c.fillStyle = mode === 'lunas' ? '#3FAE5A' : mode === 'kosong' ? RED : '#F4F8FA'; c.fillRect(0, 0, w, h); if (mode === 'pindai') { c.strokeStyle = TEAL; c.lineWidth = 16; c.strokeRect(w * 0.14, h * 0.24, w * 0.72, w * 0.72); pola(c, w * 0.2, h * 0.24 + w * 0.06, w * 0.6); c.fillStyle = RED; c.fillRect(w * 0.14, h * 0.24 + w * 0.72 * k, w * 0.72, 9); text(c, 'PINDAI', w / 2, h * 0.13, 64); } else if (mode === 'tunggu') { text(c, 'MENUNGGU', w / 2, h * 0.45, 58, '#8A8496'); text(c, '...', w / 2, h * 0.55, 90, '#8A8496'); } else if (mode === 'saldo') { text(c, 'SALDO', w / 2, h * 0.2, 60, '#8A8496'); text(c, 'Rp50.000', w / 2, h * 0.33, 72); text(c, 'BAYAR', w / 2, h * 0.52, 54, '#8A8496'); text(c, 'Rp5.000', w / 2, h * 0.64, 72, ORANGE); if (k > 0.5) { c.fillStyle = GREEN; c.beginPath(); c.roundRect(w * 0.15, h * 0.76, w * 0.7, h * 0.13, 26); c.fill(); text(c, 'CUKUP', w / 2, h * 0.828, 62, '#FFFFFF'); } } else if (mode === 'kosong') { text(c, 'SALDO', w / 2, h * 0.36, 72, '#FFFFFF'); text(c, 'Rp0', w / 2, h * 0.52, 120, '#FFFFFF'); } else { c.strokeStyle = '#FFFFFF'; c.lineWidth = 38; c.lineCap = c.lineJoin = 'round'; c.beginPath(); c.moveTo(w * 0.27, h * 0.42); c.lineTo(w * 0.44, h * 0.51); c.lineTo(w * 0.74, h * 0.3); c.stroke(); text(c, 'BERHASIL', w / 2, h * 0.68, 66, '#FFFFFF'); text(c, 'Rp5.000', w / 2, h * 0.79, 66, '#FFFFFF'); } };
/** Kantor pos pusat: gedung kecil dengan pintu masuk dan keluar untuk amplop. */
function kantor() { const o = new THREE.Group(); box(o, '#FFF1D6', 0, 1.05, 0, 2.7, 2.1, 1.3, 0.08); const a = new THREE.Shape(); a.moveTo(-1.6, 0); a.lineTo(1.6, 0); a.lineTo(0, 0.95); a.closePath(); mesh(new THREE.ExtrudeGeometry(a, { depth: 1.5, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04 }), toon(ORANGE), o, V(0, 2.1, -0.75)); for (const x of [-1.05, -0.62, 0.62, 1.05]) rod(o, '#FFFFFF', [x, 0.05, 0.75], [x, 2.05, 0.75], 0.12); box(o, '#4A3B52', 0, 0.75, 0.66, 0.85, 1.35, 0.06, 0.04); box(o, '#D9CDB4', 0, 0.05, 0.2, 3.2, 0.16, 2.0, 0.04); return o; }
function buildJalur() { const s = buildPanggung('#E7D3B4'), g = new THREE.Group(); s.add(g); const hp = hape(layarBayar, 1.75, 3.3), pos = kantor(), jual = hape(layarBayar, 1.75, 3.3); hp.position.set(-3.2, 8.6, 0); jual.position.set(3.2, 8.6, 0); pos.position.set(0, 7.1, 0); const titik = Array.from({ length: 9 }, (_, i) => ball(g, '#C9A36B', 0, 0, -0.4, 0.09, undefined, undefined, 0.002)); titik.forEach((d, i) => { const u = (i + 0.5) / 9; d.position.set(mix(-3.2, 3.2, u), 10.35 + 0.55 * Math.sin(Math.PI * u), -0.5); }); const nama = [['APLIKASIMU', -3.2], ['SWITCHING', 0], ['PENJUAL', 3.2]].map(([n, x]) => { const l = label(g, n, 2.5, TEAL, '#FFFFFF', 0.62); l.position.set(x, 6.4, 0.3); return l; }); const surat = amplop(); g.add(hp, pos, jual, surat); floating(g); s.userData = { g, hp, pos, jual, surat, nama, titik }; return s; }
function kalender() { return floating(board(new THREE.Group(), 3.0, 3.3, 820, (c, w, h, { hari = 0 }) => { c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, w, h); c.fillStyle = hari ? TEAL : RED; c.fillRect(0, 0, w, 210); text(c, hari ? 'BESOK' : 'HARI INI', w / 2, 110, 120, '#FFFFFF'); text(c, hari ? 'SELASA' : 'SENIN', w / 2, h * 0.62, 170, INK); })); }
function bank() { const o = new THREE.Group(); box(o, '#8A8496', 0, 1.1, 0, 2.6, 2.2, 1.4, 0.15); mesh(new THREE.CylinderGeometry(0.72, 0.72, 0.16, 40).rotateX(Math.PI / 2), toon('#C9D3D2'), o, V(0, 1.15, 0.75)); for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3; rod(o, '#4A4750', [-0.55 * Math.cos(a), 1.15 - 0.55 * Math.sin(a), 0.9], [0.55 * Math.cos(a), 1.15 + 0.55 * Math.sin(a), 0.9], 0.055); } ball(o, '#F7C65B', 0, 1.15, 0.92, 0.16); const l = label(o, 'REKENING', 2.2, '#FFFFFF', INK, 0.55); l.position.set(0, 2.55, 0.3); return floating(o); }

export const { voice, renderAt, DURATION, CUES, LINES: SCRIPT } = await direct({
  lines: LINES, vo: 'audio/qris.wav', cut: CUT,
  beeps: (S, E) => [[0.75, 1500, 0.07], [0.95, 1320, 0.1], [1.07, 1760, 0.22], [S.saldo + 1.7, 1200, 0.1], [S.switch + 0.2, 500, 0.35, 900], [S.ting + 0.2, 500, 0.35, 900], [E.ting - 0.35, 1320, 0.1], [E.ting - 0.23, 1760, 0.25], [S.uang + 1.5, 260, 0.08], ...every(E.uang - 0.3, 0.09, 4).map((t, i) => [t, 1500 + 160 * i, 0.06]), [S.kosong - 0.45, 1500, 0.07], [E.kosong + 0.15, 300, 0.3, 200]],
  build({ S, E, DURATION, actor, add, grab }) {
    const TO_STUDIO = S.kode - 0.4, TO_JALUR = S.saldo - 0.35, TO_UANG = S.duluan - 0.35, TO_END = S.kosong - 1.0, TING = E.ting - 0.35, BESOK = S.uang + 1.5;
    const warung = add(buildWarung()), studio = add(buildPanggung('#E7D3B4')), jalur = add(buildJalur()), besar = floating(standee(2.05)), hp = add(hape(layarBayar, 0.56, 1.08)), kal = kalender(), brankas = bank(), pin = new THREE.Group(); studio.add(besar, kal, brankas, pin);
    mesh(new THREE.ConeGeometry(0.55, 1.15, 32).rotateX(Math.PI), toon(RED), pin, V(0, 0.6)); ball(pin, RED, 0, 1.45, 0, 0.72); ball(pin, '#FFFFFF', 0, 1.45, 0.62, 0.3, 0.3, 0.14, 0.002); floating(pin);
    const koin = Array.from({ length: 5 }, (_, i) => { const k = new THREE.Group(); mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.1, 36).rotateX(Math.PI / 2), toon('#F7C65B'), k); mesh(new THREE.TorusGeometry(0.26, 0.03, 8, 36), toon('#C98F2A', 0), k, V(0, 0, 0.06)); studio.add(k); return floating(k); }), pesan = amplop(); studio.add(floating(pesan));
    const PINDAI = { hands: { left: [1.45, 3.75, 1.1], right: [-1.05, 2.45, 0.1] }, poles: { left: [1, -0.5, 0], right: [-1, 0, -0.6] }, head: [0.14, 0.22, 0] }, LIHAT = { hands: { left: [1.4, 3.7, 1.05], right: [-1.05, 2.45, 0.1] }, poles: { left: [1, -0.5, 0], right: [-1, 0, -0.6] }, head: [0.12, 0.12, 0] }, PAMER = { hands: { left: [1.6, 4.0, 1.0], right: [-1.6, 3.3, 0.8] }, poles: { left: [0.8, -1, 0], right: [-0.6, -1, -0.3] }, head: [-0.04, 0.1, 0.05] };
    const intro = {
      gitu: actor('gitu', { at: [-1.6, 1.5, 0.35], start: PINDAI, turns: [[1.15, 0.1, 9], [S.kaget - 0.05, 0.05, 13]], moves: [[1.2, LIHAT, 11, 0.72], [S.masuk + 0.6, PAMER, 12, 0.68], [S.kabar, LIHAT, 10, 0.8], [S.kaget, PAMER, 15, 0.6, 0.1]], exprs: [[0, 'curious'], [1.1, 'surprised'], [S.masuk + 0.7, 'happy'], [S.kabar + 0.6, 'surprised']], blinks: [0.5, 2.6] }),
      tara: actor('tara', { at: [2.0, 1.0, -0.3], phase: 0.8, looks: [[S.kabar - 0.2, [0, -0.15, 0]]], blinks: every(1.2, 2.4, 5) }),
    };
    const jelas = actor('gitu', { at: [0, 1.6, 0], scale: 0.72, moves: [[S.kode, P.atas, 12, 0.7], [S.saldo, P.kiri, 12, 0.7], [S.saldo + 1.7, P.angkat, 12, 0.7], [S.switch, P.atas, 12, 0.7], [TING, P.sorak, 14, 0.62], [S.tahu - 0.1, P.bisik, 10, 0.8], [S.duluan, P.kiri, 12, 0.7], [S.uang, P.angkat, 12, 0.7], [BESOK, 'eureka', 12, 0.7]], exprs: [[0, 'curious'], [S.saldo + 0.3, 'confused'], [S.saldo + 1.7, 'happy'], [TING, 'eureka'], [S.tahu - 0.1, 'curious'], [S.uang, 'surprised'], [BESOK + 0.4, 'happy']], blinks: every(S.kode + 0.9, 2.6, 10) });
    const outro = {
      gitu: actor('gitu', { at: [-1.6, 1.5, 0.3], start: LIHAT, moves: [[S.kosong + 0.1, PAMER, 11, 0.7], [E.kosong + 0.1, LIHAT, 12, 0.72], [S.tawa, PAMER, 12, 0.66]], exprs: [[0, 'curious'], [E.kosong + 0.15, 'panic'], [S.tawa, 'laughing'], [S.hal - 0.05, 'happy'], [E.hal + 0.15, 'laughing']], blinks: every(TO_END + 0.5, 2.1, 6) }),
      tara: actor('tara', { at: [2.0, 1.0, -0.3], phase: 0.8, looks: [[S.malu - 0.3, [0, -0.3, 0]], [S.tawa, [0, 0, 0]]], blinks: every(TO_END + 0.8, 2.4, 7) }),
    };
    const SKY = new THREE.Color('#BDE7F0'), KREM = new THREE.Color('#F6E6CC'), hide = () => { hp.visible = false; };
    const pegang = (mode, k, miring = [-0.1, -0.1, -0.06]) => { hp.userData.layar.userData.draw({ mode, k }); hp.visible = true; grab('gitu', 'L', hp, 'hp', 'side_hold', { rot: miring }); };
   
    return {
      cues: { TO_STUDIO, TO_JALUR, TO_UANG, TO_END, TING, BESOK },
      scenes: [
        { from: 0, set: warung, bg: SKY, cast: intro, update: hide, after(t) { pegang(t < 0.95 ? 'pindai' : 'lunas', Math.abs(Math.sin(t * 5))); } },
        { from: TO_STUDIO, set: studio, bg: KREM, cast: { gitu: jelas }, update(t) { hide(); kal.visible = brankas.visible = pesan.visible = false; koin.forEach((k) => { k.visible = false; }); const s = pop(TO_STUDIO + 0.05, t); besar.visible = true; besar.scale.setScalar(2.05 * s); besar.position.set(-0.9, 6.0, 0); const u = t - S.kode - 0.8, h = u < 0 ? 5 : Math.max(0, 5 - 21 * u * u), q = u > 0.49 ? Math.exp(-7 * (u - 0.49)) * Math.sin(22 * (u - 0.49)) : 0; pin.visible = u > 0; pin.position.set(2.3, 7.2 + h, 0.5); pin.scale.set(1 + 0.12 * q, 1 - 0.15 * q, 1); } },
        { from: TO_JALUR, set: jalur, wipe: false, bg: KREM, cast: { gitu: jelas }, update(t) { hide(); const { g, hp: a, pos, jual: b, surat, nama } = jalur.userData, up = 9 * smooth(S.tahu - 0.2, S.tahu + 0.25, t); g.position.y = up; a.scale.setScalar(pop(TO_JALUR + 0.05, t)); pos.scale.setScalar(pop(TO_JALUR + 0.2, t) * (1 + 0.06 * Math.sin(Math.min(Math.PI, Math.max(0, t - S.switch - 1.0) * 7)))); b.scale.setScalar(pop(TO_JALUR + 0.35, t) * (t > TING ? 1 + 0.12 * Math.exp(-5 * (t - TING)) * Math.cos(26 * (t - TING)) : 1)); a.userData.layar.userData.draw({ mode: 'saldo', k: t > S.saldo + 1.7 ? 1 : 0 }); b.userData.layar.userData.draw(t > TING ? { mode: 'lunas' } : { mode: 'tunggu' }); nama.forEach((l, i) => l.scale.setScalar(pop(TO_JALUR + 0.2 + 0.15 * i, t)));
            const u1 = smooth(S.switch + 0.2, S.switch + 1.2, t), u2 = smooth(TING - 0.95, TING, t), k = t < TING - 0.95 ? u1 / 2 : 0.5 + u2 / 2; surat.visible = t > S.switch + 0.1 && t < TING + 0.02; surat.position.set(mix(-3.2, 3.2, k), (k <= 0.5 ? mix(9.5, 8.0, smooth(0.36, 0.5, k)) : mix(8.0, 9.5, smooth(0.5, 0.64, k))) + 0.9 * Math.sin(Math.PI * k) * (Math.abs(k - 0.5) > 0.12 ? 1 : Math.abs(k - 0.5) / 0.12), 1.3); surat.rotation.z = 0.12 * Math.sin(t * 9); surat.scale.setScalar(0.95 * (k > 0.47 && k < 0.53 ? 0.55 : 1)); } },
        { from: TO_UANG, set: studio, wipe: false, bg: KREM, cast: { gitu: jelas }, update(t) { hide(); besar.visible = pin.visible = false; const s = pop(TO_UANG + 0.05, t), hari = t > BESOK ? 1 : 0, kedip = hari ? 1 + 0.12 * Math.exp(-6 * (t - BESOK)) * Math.cos(24 * (t - BESOK)) : 1; kal.visible = brankas.visible = true; kal.scale.setScalar(s * kedip); kal.position.set(-2.4, 8.6, 0); kal.userData.draw({ hari }); brankas.scale.setScalar(1.1 * s); brankas.position.set(2.3, 7.0, 0);
            const p = smooth(S.duluan + 0.5, S.duluan + 1.2, t) , pergi = smooth(S.uang - 0.2, S.uang + 0.1, t); pesan.visible = t > S.duluan + 0.45 && pergi < 0.99; pesan.position.set(mix(-5.2, 0.05, p), 6.6 + 0.8 * Math.sin(Math.PI * p), 1.5); pesan.scale.setScalar(1.3 * (1 - pergi)); koin.forEach((k, i) => { const a = E.uang - 0.75 + i * 0.09, u = clamp((t - a) / 0.45); k.visible = t > S.uang + 0.1 && u < 1; k.position.set(mix(-0.35 + 0.1 * i, 2.3, u), mix(6.5 + 0.13 * i, 9.6, u) + 2.0 * Math.sin(Math.PI * u) * 0.8 , 1.4 - 0.1 * i); k.rotation.set(u ? 0 : -1.1, u * 9, 0); k.scale.setScalar(pop(S.uang + 0.1 + 0.05 * i, t)); }); } },
        { from: TO_END, set: warung, bg: SKY, cast: outro, update: hide, after(t) { pegang(t > S.kosong - 0.45 ? 'kosong' : 'pindai', Math.abs(Math.sin(t * 5))); } },
      ],
      shots: [['potong', 0], [0, -1.1, 5.0, 9.4], [1.2, -1.1, 5.1, 9.0], [S.masuk + 0.8, 0, 5.9, 15.4], [E.kabar, 0, 5.9, 14.8], [S.kaget + 0.35, -1.6, 5.5, 8.8], [TO_STUDIO, -1.6, 5.6, 8.0],
        ['potong', TO_STUDIO], [TO_STUDIO, 0, 6.5, 18.6], [TO_JALUR, 0, 6.5, 17.4], ['potong', TO_JALUR], [TO_JALUR, 0, 6.5, 18.8], [S.tahu - 0.15, 0, 6.5, 17.8], [S.tahu + 0.25, 0, 4.0, 8.4], [TO_UANG, 0, 4.0, 8.0], ['potong', TO_UANG], [TO_UANG, 0, 6.5, 18.6], [TO_END, 0, 6.5, 17.2],
        ['potong', TO_END], [TO_END, 0, 6.0, 16.2], [E.kosong + 0.3, -0.9, 5.6, 11], [S.malu, 0.1, 5.8, 14.6], [S.tawa, 0, 5.9, 15.2], [S.hal + 0.1, 0, 7.6, 19.5], [DURATION, 0, 7.7, 19.9]],
      overlay(t) {
        stamp('TING!', W / 2, 1560, 180, show(0.95, S.masuk + 0.1, t), GREEN, -0.08); stamp('ALAMAT', W / 2, 1610, 140, show(S.kode + 1.3, TO_JALUR, t), RED); stamp('CUKUP!', W / 2, 1610, 140, show(S.saldo + 1.75, S.switch, t), GREEN); stamp('KANTOR POS', W / 2, 1610, 120, show(S.switch + 1.3, S.ting, t), ORANGE); stamp('TING!', W / 2, 1610, 170, show(TING, S.tahu - 0.2, t), GREEN, -0.08); stamp('PESAN DULU', W / 2, 1610, 120, show(S.duluan + 1.2, S.uang, t), ORANGE); stamp('UANG MENYUSUL', W / 2, 1610, 104, show(E.uang - 0.5, TO_END - 0.1, t), TEAL);
        if (t >= TO_STUDIO && t < TO_END) note([t < TO_UANG ? 'Alurnya disederhanakan. Sumber: Bank Indonesia' : 'Jadwalnya beda-beda. Contoh BRI: H+1'], W / 2, 1765, t > S.tahu - 0.1 && t < S.duluan - 0.3 ? 0 : 1);
      },
    };
  },
});
