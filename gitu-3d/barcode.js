// Episode "Kok bunyi 'tit' di kasir langsung tahu harganya?". Semua gerak dihitung dari waktu (renderAt).
import * as THREE from 'three';
import { buildGitu, CAST } from './gitu.js';
import { buildKasir, buildStudio, buildScanner, buildGum, FOUND } from './toko.js';
import { Actor, mix, pop, smooth } from './gerak.js';
import { W, H, FPS, RATE, buildStage, shadowed, timeline, mixVoice, mouths, frameCamera, buildCap, capLines, CAP, canvas, g, card, stamp, note, show, wipe, RED, ORANGE, TEAL } from './alat.js';

// [kunci, siapa, dari, sampai, jeda sebelum]; semua dari audio/barcode.wav
const PHRASES = [
  ['tara', 'gitu', 56.15, 57.84, 0.4], ['satu', 'gitu', 1.46, 2.54, 0.15], ['tiga', 'tara', 49.12, 49.86, 1.15],
  ['lho', 'gitu', 3.26, 3.54, 0.5], ['bunyi', 'gitu', 4.1, 4.8, 0.3], ['tit', 'gitu', 5.44, 5.68, 0.1], ['kok', 'gitu', 5.76, 6.16, 0.2], ['langsung', 'gitu', 6.6, 7.68, 0.1],
  ['kaget', 'gitu', 8.06, 8.46, 0.25], ['kokgitu', 'gitu', 52.43, 53.79, 0.05],
  ['harga', 'gitu', 9.88, 12.58, 0.9], ['nomor', 'gitu', 12.96, 13.94, 0.4], ['ktp', 'gitu', 14.26, 16.14, 0.35],
  ['scan', 'gitu', 16.64, 19.84, 0.55], ['ketemu', 'gitu', 20.24, 22.14, 0.35],
  ['pertama', 'gitu', 23.1, 25.84, 0.8], ['karet', 'gitu', 26.06, 26.9, 0.15], ['tahun', 'gitu', 27.14, 28.92, 0.25],
  ['tahu', 'gitu', 29.72, 31.06, 0.75], ['depan', 'gitu', 31.68, 34.02, 0.4], ['belum', 'gitu', 35.96, 38.34, 0.5], ['terbit', 'gitu', 38.96, 41.66, 0.4],
  ['aku', 'gitu', 42.46, 44.5, 1.0], ['nihil', 'tara', 51.06, 52.23, 1.0], ['tawa', 'gitu', 44.54, 45.06, 0.5], ['hal', 'gitu', 54.19, 55.75, 0.15],
];
const time = timeline(PHRASES), { S, E } = time, SILENT = new Set(['kaget', 'tawa']);
export const DURATION = time.DURATION;
const TIT = E.satu + 0.6, TO_STUDIO = S.harga - 0.4, READ = S.scan + 0.75, TO_PC = S.scan + 1.1, HIT = S.ketemu + 0.1, TO_END = S.aku - 0.45, FAIL = E.aku + 0.55;
export const voice = await mixVoice('audio/barcode.wav', PHRASES, time, SILENT, [[TIT, 2100, 0.11], [READ, 2100, 0.11], [FAIL, 420, 0.13], [FAIL + 0.19, 320, 0.22]]);
export const sampleRate = RATE;
export { canvas, W, H, FPS };
const mouthAt = mouths(voice, PHRASES, time, SILENT);

// ---------- panggung ----------
const { scene, camera, renderer, draw } = buildStage();
const kasir = shadowed(buildKasir()), studio = shadowed(buildStudio()), scanner = shadowed(buildScanner()), gum = shadowed(buildGum());
// papan yang melayang atau menggantung tidak ikut menggelapkan lantai dan rak
for (const o of [...['pack', 'label', 'card', 'pc', 'origin'].map((name) => studio.userData[name]), kasir.userData.sign]) o.traverse((m) => { m.castShadow = m.receiveShadow = false; }); // di VSM, penerima bayangan ikut memberi bayangan
const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.03, 1, 20), new THREE.MeshBasicMaterial({ color: new THREE.Color('#FF3B30').multiplyScalar(2.2), transparent: true, opacity: 0.5, depthWrite: false }));
scene.add(kasir, studio, scanner, gum, beam);
const models = { gitu: buildGitu(), tara: buildGitu({ look: CAST.tara }) };
for (const m of Object.values(models)) scene.add(shadowed(m, false));

const cap = await buildCap(scene, camera);

// ---------- pemeran ----------
const every = (from, gap, n) => Array.from({ length: n }, (_, i) => from + i * gap);
const OUT = { left: [1, 0, -0.6], right: [-1, 0, -0.6] }, DOWN = { left: [0.6, -1, -0.3], right: [-0.6, -1, -0.3] };
const P = {
  bawa: { hands: { left: [0.85, 3.3, 1.45], right: [-1.05, 2.45, 0.1] }, poles: { left: [1, -0.5, 0], right: OUT.right }, head: [0.02, 0.05, 0.05] },
  taruh: { hands: { left: [1.15, 3.1, 1.85], right: [-1.05, 2.45, 0.1] }, poles: { left: [1, -0.5, 0], right: OUT.right }, head: [0.06, 0.1, 0] },
  angkat: { hands: { left: [1.6, 3.15, 0.85], right: [-1.6, 3.15, 0.85] }, poles: DOWN, head: [0, 0, 0.1] },
  atas: { hands: { left: [1.55, 4.75, 0.75], right: [-1.05, 2.45, 0.1] }, poles: { left: [0.7, -1, 0], right: OUT.right }, head: [-0.12, 0.12, 0], point: 'left' },
  kiri: { hands: { left: [1.05, 2.45, 0.1], right: [-1.6, 4.55, 0.8] }, poles: { left: OUT.left, right: [-0.7, -1, 0] }, head: [-0.1, -0.15, 0], point: 'right' },
  sorak: { hands: { left: [1.5, 4.95, 0.55], right: [-1.5, 4.95, 0.55] }, poles: { left: [0.8, -1, 0], right: [-0.8, -1, 0] }, head: [-0.16, 0, 0] },
  bisik: { hands: { left: [1.05, 2.45, 0.1], right: [-1.05, 4.45, 1.05] }, poles: { left: OUT.left, right: [-1, -0.6, 0] }, head: [0.03, 0.12, -0.12], lean: 0.12 },
  diri: { hands: { left: [0.25, 3.75, 1.0], right: [-1.05, 2.45, 0.1] }, poles: { left: [1, -0.5, 0], right: OUT.right }, head: [0, 0, 0.1] },
  meja: { hands: { left: [0.75, 3.0, 1.15], right: [-0.75, 3.15, 1.15] }, poles: { left: [1, -0.2, 0], right: [-1, -0.2, 0] } },
  tembak: { hands: { left: [0.75, 3.0, 1.15], right: [-0.7, 3.75, 1.45] }, poles: { left: [1, -0.2, 0], right: [-1, -0.4, 0] }, head: [0.12, -0.15, 0] },
  bidik: { hands: { left: [0.75, 3.0, 1.15], right: [-1.5, 4.0, 1.3] }, poles: { left: [1, -0.2, 0], right: [-0.7, -1, 0] }, head: [0, -0.2, 0.05] },
};
const kasirCast = {
  tara: new Actor(models.tara, { at: [2.25, -1.55, -0.2], start: P.meja, phase: 0.8,
    moves: [[TIT - 0.4, P.tembak, 12, 0.75], [S.tiga + 0.1, P.meja, 10, 0.8], [FAIL - 0.45, P.bidik, 12, 0.75], [S.tawa - 0.1, P.meja, 9, 0.85]],
    looks: [[S.tiga - 0.1, [0, -0.12, 0]], [S.kaget, [0, -0.3, 0]], [S.nihil - 0.1, [0.05, 0.1, 0]], [S.tawa, [0, -0.25, 0.06]]], blinks: every(1.3, 2.6, 22) }),
  gitu: new Actor(models.gitu, { at: [-2.0, 0.75, 0.6], start: P.bawa,
    turns: [[S.kaget - 0.05, 0.05, 13], [TO_END, 0.55, 30], [S.tawa - 0.1, 0.1, 9]],
    moves: [[S.satu + 0.35, P.taruh, 11, 0.8], [TIT - 0.25, 'diam', 11, 0.8], [S.lho - 0.05, 'kaget', 14, 0.62], [S.bunyi, 'mikir', 11, 0.78], [S.langsung, P.angkat, 12, 0.66], [S.kaget, 'kaget', 15, 0.6, 0.1],
      [TO_END, 'diam', 20, 0.9, 0], [S.aku, P.diri, 12, 0.72], [FAIL + 0.15, 'kaget', 15, 0.6], [S.tawa, P.angkat, 12, 0.66]],
    exprs: [[0, 'happy'], [TIT + 0.12, 'surprised'], [S.tiga + 0.3, 'confused'], [S.kaget, 'surprised'], [TO_STUDIO, 'happy'], [S.aku - 0.1, 'curious'], [FAIL + 0.1, 'surprised'], [S.nihil + 0.6, 'confused'], [S.tawa, 'laughing'], [S.hal - 0.05, 'happy'], [E.hal + 0.15, 'laughing']],
    blinks: [0.9, E.satu + 0.25, S.bunyi + 0.4, S.aku + 1.2, S.hal + 1.1] }),
};
const SC = 0.72;
const studioCast = {
  gitu: new Actor(models.gitu, { at: [0, 1.2, 0], scale: SC, start: P.atas,
    moves: [[S.harga + 1.5, P.angkat, 13, 0.62], [S.nomor - 0.05, P.atas, 13, 0.66], [S.ktp + 0.05, P.kiri, 12, 0.7], [S.scan, 'mikir', 10, 0.8], [TO_PC + 0.4, P.atas, 11, 0.75], [HIT, P.sorak, 14, 0.6],
      [S.pertama - 0.1, P.kiri, 11, 0.75], [S.karet, P.sorak, 14, 0.6], [S.tahun, P.atas, 11, 0.75], [S.tahu - 0.1, P.bisik, 10, 0.8], [S.depan - 0.05, P.kiri, 12, 0.7], [S.belum, 'kaget', 14, 0.62], [S.terbit - 0.05, P.atas, 11, 0.75]],
    looks: [[TO_STUDIO, [-0.1, 0, 0]], [S.tahu - 0.1, [0, 0, 0]], [S.depan, [-0.1, 0, 0]]],
    exprs: [[0, 'curious'], [S.harga + 1.4, 'surprised'], [S.nomor, 'happy'], [S.scan, 'curious'], [HIT, 'happy'], [S.pertama, 'curious'], [S.karet, 'surprised'], [S.tahun, 'happy'], [S.tahu - 0.1, 'curious'], [S.belum, 'surprised'], [S.terbit, 'happy']],
    hops: [HIT + 0.05], blinks: every(S.harga + 1.0, 2.7, 12) }),
};

// ---------- kamera ----------
const SHOTS = [
  ['potong', 0], [0, 0.35, 6.3, 18.6], [TIT - 0.3, 0.45, 6.1, 17.4], [E.tiga, 0.5, 6.1, 17], [S.lho + 0.2, -0.6, 5.7, 14.2], [E.langsung, -0.8, 5.6, 13.4], [S.kaget + 0.35, -2.0, 5.5, 8.2], [TO_STUDIO, -2.0, 5.6, 7.4],
  ['potong', TO_STUDIO], [TO_STUDIO, 0, 6.4, 18.8], [S.harga + 1.2, 0, 6.5, 17.4], [E.ktp, 0, 6.5, 17], [TO_PC + 0.5, 0, 6.5, 17.4], [HIT + 0.5, 0, 6.8, 16.6], [S.pertama, 0, 6.5, 17.4], [E.tahun, 0, 6.5, 17],
  [S.tahu, 0, 4.0, 8.2], [E.tahu + 0.05, 0, 4.0, 7.6], [S.depan + 0.45, 0, 6.5, 17.4], [TO_END, 0, 6.5, 16.8],
  ['potong', TO_END], [TO_END, 0.35, 6.3, 18], [E.aku, 0.35, 6.1, 17], [S.nihil + 0.3, 0.6, 6.0, 16.6], [S.hal + 0.1, 0.4, 7.6, 19.5], [DURATION, 0.4, 7.7, 19.9],
];

// ---------- teks ----------
const SUBS = [ // [kalimat awal, kalimat akhir, baris]
  ['tara', 'satu', ['Nova, *permen karetnya* satu!']], ['tiga', 'tiga', ['*Tiga ribu.*']], ['lho', 'tit', ['Lho? Cuma bunyi *"tit"*,']], ['kok', 'langsung', ['kok langsung tahu', '*harganya?*']],
  ['harga', 'harga', ['Ternyata, barcode biasanya', '*nggak nyimpen harga.*']], ['nomor', 'nomor', ['Isinya cuma *nomor.*']], ['ktp', 'ktp', ['Kayak *nomor KTP*,', 'tapi buat barang.']],
  ['scan', 'scan', ['Begitu di-scan, komputer toko', 'nyari *nomor itu* di daftarnya.']], ['ketemu', 'ketemu', ['Ketemu, deh,', '*nama sama harganya!*']],
  ['pertama', 'pertama', ['Barang pertama yang barcode-nya', 'di-scan di supermarket itu,']], ['karet', 'karet', ['*permen karet!*']], ['tahun', 'tahun', ['Tahun *1974*, di Amerika.']],
  ['tahu', 'tahu', ['Tapi, *tahu nggak?*']], ['depan', 'depan', ['Angka depan *899* itu', 'kode Indonesia.']], ['belum', 'belum', ['Tapi, *belum tentu* barangnya', 'dibuat di Indonesia!']], ['terbit', 'terbit', ['Itu cuma tanda, *nomornya terbit*', 'lewat lembaga di Indonesia.']],
  ['aku', 'aku', ['Kalau *aku* yang di-scan,', 'harganya berapa?']], ['nihil', 'nihil', ['Barang *tidak ditemukan.*']],
];
function overlay(t) {
  if (t >= TO_STUDIO && t < TO_END) {
    note(['Sumber: GS1'], 900, 1420, smooth(S.harga, S.harga + 0.25, t) * (1 - smooth(S.tahu - 0.2, S.tahu, t)) + smooth(S.depan + 0.3, S.depan + 0.5, t));
    note(['Nomor dan harga', 'cuma contoh'], 180, 1405, smooth(S.nomor, S.nomor + 0.25, t) * (1 - smooth(S.pertama - 0.3, S.pertama, t)));
    const k = show(S.tahun + 0.1, S.tahu - 0.2, t);
    stamp('1974', W / 2, 1480, 170, k, ORANGE, -0.03); card(['26 Juni, Ohio, AS'], 1610, k, 44);
    stamp('BELUM TENTU!', W / 2, 1565, 116, show(S.belum + 0.45, S.terbit - 0.1, t), RED, -0.05);
  }
  for (const [a, b, lines] of SUBS) {
    const next = SUBS.find((s) => S[s[0]] > S[a]), end = Math.min(E[b] + 0.3, next ? S[next[0]] : Infinity);
    if (t >= S[a] && t < end) card(lines, 330, 0.85 + 0.15 * pop(S[a], t, 0.2), 50);
  }
  stamp('TIT!', 800, 1500, 140, show(TIT, TIT + 0.6, t), TEAL, -0.1);
  stamp('TET-TOT!', 610, 1480, 120, show(FAIL, FAIL + 0.7, t), RED, -0.08);
  if (t >= S.kokgitu - 0.03 && t < TO_STUDIO + 0.02) stamp('BONGKAR DULU!', W / 2, 1400, 170, pop(S.kokgitu - 0.03, t, 0.32), ORANGE);
  capLines(t, S.hal, W / 2, 440, 345);
  for (const at of [TO_STUDIO, TO_END]) wipe(at, t);
}

// ---------- adegan ----------
const place = (o, k) => { o.visible = k > 0.01; o.scale.setScalar(Math.max(0.01, k)); };
const WALL = new THREE.Color('#F6D9B0'), OLD = new THREE.Color('#D8C3A0'), WHITE = new THREE.Color('#DDEFED');
function studioAt(t) {
  const { at, pack, tag, label, laser, card: ktp, pc, screen, origin } = studio.userData;
  const float = 0.08 * Math.sin(t * 2);
  place(pack, show(TO_STUDIO + 0.05, S.nomor - 0.15, t) + show(S.pertama, S.tahu - 0.2, t));
  pack.position.y = at.y + float; pack.rotation.set(0.04 * Math.sin(t * 1.3), 0.3 * Math.sin(t * 1.5), 0.03 * Math.sin(t * 1.1));
  const drop = Math.min(0.88, Math.max(0, t - S.harga - 1.75)); // label harga copot dan jatuh
  place(tag, t < S.nomor ? pop(S.harga + 0.3, t) : 0);
  tag.position.set(-2.3 - drop * 0.9, at.y - 1.75 + float * (1 - drop / 0.88) + 1.5 * drop - 9 * drop * drop, 0.9); tag.rotation.z = -0.12 + 7.4 * drop;

  place(label, show(S.nomor - 0.1, S.ktp - 0.05, t) + show(S.scan - 0.1, TO_PC - 0.1, t) + show(S.depan - 0.1, S.belum - 0.1, t));
  label.position.y = at.y + float; label.rotation.y = 0.06 * Math.sin(t * 1.4);
  const r2 = (v) => Math.round(v * 20) / 20;
  label.userData.draw({ all: r2(t < S.ktp ? smooth(S.nomor + 0.35, S.nomor + 0.6, t) : 0), front: r2(t > S.depan - 0.2 ? smooth(S.depan + 0.45, S.depan + 0.7, t) : 0) });
  laser.visible = t > S.scan + 0.15 && t < READ + 0.15;
  laser.position.set(mix(-3.7, 3.7, smooth(S.scan + 0.2, READ, t)), at.y + float, 0.35);
  place(ktp, show(S.ktp, S.scan - 0.15, t)); ktp.position.y = at.y + float; ktp.rotation.set(0, 0.12 * Math.sin(t * 1.6), 0.02 * Math.sin(t * 2.1));
  place(pc, show(TO_PC, S.pertama - 0.1, t)); pc.position.y = at.y + 0.4;
  const u = smooth(TO_PC + 0.2, HIT - 0.05, t);
  screen.userData.draw({ scroll: Math.round((FOUND - 2) * u * 100) / 100, found: t >= HIT ? 1 : 0 });
  place(origin, show(S.belum - 0.05, TO_END + 1, t)); origin.position.y = at.y + float; origin.rotation.y = 0.06 * Math.sin(t * 1.4);
  origin.userData.draw({ where: r2(smooth(S.belum + 0.9, S.belum + 1.15, t)), issued: r2(smooth(S.terbit + 0.9, S.terbit + 1.15, t)) });
  scene.background = WALL.clone().lerp(OLD, smooth(S.pertama - 0.1, S.pertama + 0.3, t) * (1 - smooth(S.tahu - 0.2, S.tahu + 0.1, t)));
}

const palm = (name, side, v) => models[name].userData.bones[`elbow${side}`].children[0].localToWorld(v);
const REST = new THREE.Vector3(1.0, 2.74, 0.25), UP = new THREE.Vector3(0, 1, 0), NOSE = new THREE.Vector3(1, 0, 0);
function kasirProps(t) { // permen, alat scan, dan sinarnya; dihitung setelah pose
  const k = smooth(S.satu + 0.6, S.satu + 0.95, t), hand = palm('gitu', 'L', new THREE.Vector3(1.05, 2.3, 0.05));
  hand.y += 0.3; hand.z += 0.2;
  gum.position.lerpVectors(hand, REST, k); gum.position.y += 0.4 * Math.sin(Math.PI * k); gum.rotation.set(0, mix(-0.4, 0.1, k), 0);
  gum.visible = t < TO_STUDIO;
  scanner.position.copy(palm('tara', 'R', new THREE.Vector3(-1.05, 2.3, 0.05))); scanner.position.z += 0.25; scanner.position.y += 0.15;
  const target = t < TO_STUDIO ? REST : models.gitu.position.clone().add(new THREE.Vector3(0.6, 3.6, 0.5));
  const dir = target.clone().sub(scanner.position), len = dir.length(); dir.normalize();
  const aim = t < TO_STUDIO ? smooth(TIT - 0.4, TIT - 0.1, t) * (1 - smooth(S.tiga, S.tiga + 0.3, t)) : smooth(FAIL - 0.45, FAIL - 0.15, t) * (1 - smooth(S.tawa - 0.1, S.tawa + 0.2, t));
  scanner.quaternion.setFromUnitVectors(NOSE, new THREE.Vector3(-0.8, 0.15, 0.6).normalize().lerp(dir, aim).normalize());
  beam.visible = (t > TIT - 0.12 && t < TIT + 0.3) || (t > FAIL - 0.2 && t < FAIL + 0.5);
  const l = len - 0.55; beam.scale.set(1, l, 1);
  beam.position.copy(scanner.position).addScaledVector(dir, 0.55 + l / 2); beam.quaternion.setFromUnitVectors(UP, dir);
}

export function renderAt(t) {
  const busy = t >= TO_STUDIO && t < TO_END, cast = busy ? studioCast : kasirCast;
  kasir.visible = scanner.visible = !busy; studio.visible = busy;
  gum.visible = beam.visible = false;
  if (busy) studioAt(t);
  else {
    scene.background = WHITE;
    const d = kasir.userData.display.userData;
    if (t > TIT && t < TO_STUDIO) d.draw({ lines: ['Rp3.000'] });
    else if (t > FAIL) d.draw({ lines: ['TIDAK', 'ADA'], color: '#FF8A7A' });
    else d.draw({});
  }
  for (const name of Object.keys(models)) {
    const actor = cast[name];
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
  if (!busy) { kasirProps(t); for (const o of [gum, scanner, beam]) o.updateMatrixWorld(); }
  draw();
  g.drawImage(renderer.domElement, 0, 0);
  overlay(t);
}
export const CUES = { S, E, TIT, TO_STUDIO, READ, TO_PC, HIT, TO_END, FAIL };
