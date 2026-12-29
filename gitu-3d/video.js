// Episode "Kok manusia suka ikut-ikutan?". Semua gerak dihitung dari waktu (renderAt), bukan dari jam komputer.
import * as THREE from 'three';
import { merek } from './merek.js';
import { buildGitu, CAST, toon } from './gitu.js';
import { buildWarung } from './warung.js';
import { buildRuang } from './ruang.js';
import { Actor, clamp, mix, pop, smooth } from './gerak.js';

export const W = 1080, H = 1920, FPS = 30;

// ---------- suara ----------
// [kunci, berkas, dari, sampai, jeda sebelum]; waktu dibaca dari rekaman, jeda panjang dipangkas
const PHRASES = [
  ['wih', 'gitu', 0.0, 0.28, 0.35], ['panjang', 'gitu', 0.59, 1.82, 0.08], ['pasti', 'gitu', 2.21, 3.19, 0.2],
  ['eh', 'gitu', 3.6, 3.83, 0.75], ['antre', 'gitu', 3.98, 5.11, 0.1],
  ['taktahu', 'tara', 0.0, 0.75, 0.4], ['ikutan', 'tara', 1.0, 2.39, 0.15],
  ['kaget', 'gitu', 5.6, 5.9, 0.4], ['kokgitu', 'gitu', 73.51, 74.87, 0.12],
  ['dulu', 'gitu', 7.47, 9.54, 0.85], ['gampang', 'gitu', 9.88, 10.97, 0.3], ['garis', 'gitu', 11.1, 12.61, 0.15],
  ['tapi', 'gitu', 12.98, 13.6, 0.9], ['aktor', 'gitu', 13.77, 15.67, 0.05], ['kompak', 'gitu', 15.94, 17.26, 0.25], ['satu', 'gitu', 17.67, 19.06, 0.45],
  ['hasil', 'gitu', 19.93, 20.52, 0.7], ['sepertiga', 'gitu', 20.85, 23.11, 0.3], ['sendiri', 'gitu', 23.66, 25.08, 0.55], ['keliru', 'gitu', 25.23, 26.42, 0.1],
  ['tahu', 'gitu', 27.13, 28.94, 0.75], ['beda', 'gitu', 29.25, 30.93, 0.35],
  ['nah', 'gitu', 60.1, 62.03, 0.85], ['lima', 'gitu', 62.2, 64.81, 0.2], // pengulangan yang lebih jelas
  ['lho', 'gitu', 37.58, 37.82, 1.0], ['sandal', 'gitu', 38.09, 40.34, 0.3],
  ['hal', 'gitu', 75.27, 76.83, 2.1],
];
const RATE = 48000;
const S = {}, E = {}; // awal dan akhir tiap kalimat di video
let clock = 0;
for (const [key, , from, to, gap] of PHRASES) { S[key] = clock + gap; clock = E[key] = S[key] + to - from; }
export const DURATION = Math.ceil((clock + 1.6) * FPS) / FPS;

const SILENT = new Set(['kaget']); // tarikan napas, bukan ucapan
async function mixVoice() {
  const ctx = new OfflineAudioContext(1, Math.round(RATE * DURATION), RATE), files = {};
  for (const name of ['gitu', 'tara']) {
    files[name] = await ctx.decodeAudioData(await (await fetch(`audio/${name}.wav`)).arrayBuffer());
  }
  for (const [key, name, from, to] of PHRASES) {
    const buffer = files[name], at = S[key], end = E[key];
    // ratakan kerasnya tiap kalimat, tapi yang pelan tetap terdengar sedikit lebih pelan
    const part = buffer.getChannelData(0).subarray(Math.round(from * RATE), Math.round(to * RATE));
    let peak = 0, sum = 0;
    for (const v of part) { peak = Math.max(peak, Math.abs(v)); sum += v * v; }
    const level = SILENT.has(key) ? 0.5 / peak : Math.min(0.92 / peak, 0.15 * (Math.sqrt(sum / part.length) / 0.15) ** 0.3 / Math.sqrt(sum / part.length));
    const node = ctx.createBufferSource(), gain = ctx.createGain();
    node.buffer = buffer;
    gain.gain.setValueAtTime(0, at);
    gain.gain.linearRampToValueAtTime(level, at + 0.015);
    gain.gain.setValueAtTime(level, end - 0.02);
    gain.gain.linearRampToValueAtTime(0, end);
    node.connect(gain).connect(ctx.destination);
    node.start(at, from, to - from);
  }
  return (await ctx.startRendering()).getChannelData(0);
}
export const voice = await mixVoice();
export const sampleRate = RATE;

// kerasnya suara tiap 1/15 detik; mulut tidak berganti lebih cepat dari itu supaya tidak berkedip
const BEAT = 15;
const loud = Array.from({ length: Math.ceil(DURATION * BEAT) }, (_, i) => {
  const a = Math.round(i / BEAT * RATE), b = a + RATE / BEAT;
  let sum = 0;
  for (let k = a; k < b; k++) sum += (voice[k] || 0) ** 2;
  return Math.sqrt(sum / (b - a));
});
const loudest = [...loud].sort((a, b) => a - b)[Math.floor(loud.length * 0.97)];
function mouthAt(t, who, rest = 'smile') {
  const line = PHRASES.find(([key, name]) => name === who && !SILENT.has(key) && t >= S[key] && t < E[key]);
  if (!line) return undefined;
  const level = loud[Math.floor(t * BEAT)] / loudest;
  return level < 0.1 ? rest : level < 0.4 ? 'half' : 'open';
}

// ---------- panggung ----------
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1);
renderer.setSize(W, H);
const scene = new THREE.Scene();
scene.add(new THREE.AmbientLight('#ffffff', 0.55 * Math.PI));
const sun = new THREE.DirectionalLight('#ffffff', 0.45 * Math.PI);
sun.position.set(-4, 6, 8);
scene.add(sun);
const warung = buildWarung(), ruang = buildRuang();
scene.add(warung, ruang);
const SKY = new THREE.Color('#BDE7F0'), WALL = new THREE.Color('#F6D9B0');

const models = { gitu: buildGitu() };
for (const name of ['tara', 'bapak', 'ibu', 'mas', 'kakak']) models[name] = buildGitu({ look: CAST[name] });
const shadows = {};
for (const [name, m] of Object.entries(models)) {
  shadows[name] = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16), new THREE.MeshBasicMaterial({ color: '#B59F86' }));
  scene.add(m, shadows[name]);
}
export const gitu = models.gitu;

const camera = new THREE.PerspectiveCamera(30, W / H, 0.1, 200);
export const canvas = document.createElement('canvas');
canvas.width = W; canvas.height = H;
const g = canvas.getContext('2d');

// ---------- babak ----------
const TO_ROOM = S.dulu - 0.38, TO_WARUNG = S.lho - 0.5;
const inRoom = (t) => t >= TO_ROOM && t < TO_WARUNG;
const every = (from, gap, n) => Array.from({ length: n }, (_, i) => from + i * gap);

const P = { // pose tambahan
  angkat: { hands: { left: [1.6, 3.15, 0.85], right: [-1.6, 3.15, 0.85] }, poles: { left: [0.6, -1, -0.3], right: [-0.6, -1, -0.3] }, head: [0, 0, 0.12] },
  tanya: { hands: { left: [1.05, 2.42, 0.1], right: [-1.45, 3.5, 1.05] }, poles: { left: [1, 0, -0.6], right: [-0.6, -1, -0.3] }, head: [0, 0.1, -0.08], lean: 0.06 },
  seru: { hands: { left: [0.95, 2.7, 0.4], right: [-1.35, 4.75, 0.75] }, poles: { left: [1, 0, -0.6], right: [-0.8, -1, 0] }, head: [-0.05, 0, 0.06] },
  jawab: { hands: { left: [1.05, 2.38, 0.02], right: [-1.5, 4.85, 0.7] }, poles: { left: [1, 0, -0.6], right: [-0.7, -1, 0] }, point: 'right' },
  ragu: { hands: { left: [0.35, 3.3, 1.05], right: [-0.35, 3.45, 1.05] }, poles: { left: [1, -0.5, 0], right: [-1, -0.5, 0] }, head: [0.06, 0, 0.06] },
  sandal: { hands: { left: [0.5, 2.35, 1.0], right: [0.05, 2.3, 1.05] }, poles: { left: [1, 0, 0], right: [-1, 0, 0] }, head: [-0.12, 0, 0], lean: 0.55 },
  intip: { hands: { left: [1.2, 2.6, 0.3], right: [-1.1, 4.0, 1.0] }, poles: { left: [1, 0, -0.6], right: [-1, -0.6, 0] }, head: [0, 0.15, -0.14], lean: 0.12 },
  dadah: { hands: { left: [1.5, 4.9, 0.6], right: [-1.05, 2.4, 0.1] }, poles: { left: [0.7, -1, 0], right: [-1, 0, -0.6] }, head: [0, 0, 0.08] },
};

const Q = 1.15; // arah hadap antrean: ke kanan, wajah tetap terlihat
const ask = S.eh, reply = S.taktahu, shock = S.kaget, bubar = E.sandal + 0.15;
const queue = {
  bapak: new Actor(models.bapak, { at: [4.5, 1.7, 0.45], start: P.sandal, sinks: [[-9, 1.0], [bubar, 0]],
    moves: [[bubar + 0.05, 'diam', 10, 0.75], [bubar + 0.55, P.dadah]], exprs: [[0, 'curious'], [bubar + 0.1, 'happy']],
    walks: [[bubar + 1.0, bubar + 3.6, 13, 1.7, 1.15]], blinks: every(1.3, 2.7, 20) }),
  ibu: new Actor(models.ibu, { at: [1.5, 1.6, Q], phase: 1.1, looks: [[1.6, [0, -0.25, 0]], [2.8, [0, 0, 0]], [S.sandal + 0.7, [0.15, -0.3, 0]]],
    exprs: [[0, 'happy'], [S.sandal + 0.5, 'surprised'], [bubar + 0.9, 'confused']], turns: [[bubar + 0.4, 0.3]], moves: [[bubar + 0.5, P.angkat]], blinks: every(2.1, 3.1, 18) }),
  mas: new Actor(models.mas, { at: [-0.5, 2.0, Q], phase: 2.3, looks: [[0.9, [0, 0.2, 0.08]], [2.2, [0, 0, 0]]],
    exprs: [[0, 'happy'], [S.sandal + 0.6, 'surprised'], [bubar + 1.0, 'confused']], turns: [[bubar + 0.5, 0.1]], blinks: every(0.8, 2.9, 19) }),
  kakak: new Actor(models.kakak, { at: [-2.5, 2.4, Q], phase: 3.2, looks: [[1.2, [0.05, -0.35, 0]], [2.4, [0, 0, 0]]],
    exprs: [[0, 'happy'], [TO_WARUNG, 'confused']], blinks: every(1.7, 3.3, 17) }),
  tara: new Actor(models.tara, { at: [-4.5, 2.8, Q], phase: 0.6,
    turns: [[ask + 0.35, -0.55, 9], [shock + 0.9, 0.3], [bubar + 0.35, -0.35]], exprs: [[0, 'confused'], [TO_WARUNG, 'confused'], [S.hal, 'happy']],
    moves: [[reply - 0.05, P.angkat], [E.ikutan + 0.25, 'diam', 10, 0.8], [bubar + 0.5, P.angkat], [bubar + 1.7, 'diam', 10, 0.8]],
    looks: [[S.ikutan + 0.2, [0.02, 0.12, -0.1]], [E.ikutan, [0, 0, 0]]], blinks: every(1.1, 2.6, 21) }),
  gitu: new Actor(models.gitu, { at: [-12.6, 3.2, Q], walks: [[-1.2, 1.35, -7.8, 3.2, Q]],
    turns: [[S.pasti - 0.1, 0.55, 8], [ask - 0.1, 0.8, 9], [shock - 0.05, 0, 13], [S.lho - 0.1, 0.6, 12], [S.hal - 0.25, 0, 9]],
    moves: [[S.pasti - 0.05, P.seru, 12, 0.65, 0.1], [ask - 0.05, P.tanya], [reply + 0.2, 'diam', 10, 0.8], [shock, 'kaget', 15, 0.6, 0.1],
      [TO_WARUNG - 0.1, 'diam'], [S.lho - 0.05, P.intip, 11, 0.75], [S.hal - 0.2, 'diam', 10, 0.8], [S.hal + 0.9, P.angkat, 12, 0.7]],
    exprs: [[0, 'happy'], [ask - 0.1, 'curious'], [reply + 0.45, 'confused'], [shock, 'surprised'], [TO_WARUNG, 'confused'], [S.sandal + 0.9, 'surprised'], [S.hal - 0.15, 'happy'], [E.hal + 0.15, 'laughing']],
    blinks: [2.5, ask + 0.9, reply + 1.3, E.hal - 0.9] }),
};

// ruang eksperimen: empat aktor dan satu peserta asli (dibayangkan sebagai Gitu)
const SC = 0.85, SEAT = { bapak: -4.6, ibu: -2.3, mas: 0, gitu: 2.3, tara: 4.6 }, ORDER = ['bapak', 'ibu', 'mas', 'tara'];
const say = Object.fromEntries(ORDER.map((n, i) => [n, S.kompak + 0.15 + i * 0.27]));
const again = Object.fromEntries(ORDER.map((n, i) => [n, S.tahu + 0.35 + i * 0.14]));
const follow = S.sepertiga + 1.15, alone = S.sendiri - 0.15, back = S.tahu - 0.3, giveUp = S.beda + 0.65;
const brave = S.nah + 1.05, right = S.lima + 0.35;
const room = {};
ORDER.forEach((name, i) => {
  room[name] = new Actor(models[name], { at: [SEAT[name], 0.2, 0], scale: SC, phase: i * 1.3,
    moves: [[say[name], P.jawab, 13, 0.66], [E.satu + 0.2, 'diam', 9, 0.85], [again[name], P.jawab, 13, 0.66],
      ...(name === 'mas' ? [[S.nah + 0.2, 'diam', 10, 0.8], [brave, P.jawab, 14, 0.6]] : [])],
    looks: [[S.gampang + i * 0.12, [-0.16, 0, 0]], [S.tapi, [0, 0, 0]], [S.satu + 0.1, [0, SEAT[name] < 2.3 ? 0.55 : -0.55, 0]], [S.hasil, [0, 0, 0]],
      [brave + 0.25 + i * 0.05, name === 'mas' ? [0, 0, 0] : [0, SEAT[name] < 0 ? 0.5 : -0.6, 0]]],
    exprs: [[0, 'happy'], [S.gampang, 'curious'], [say[name] - 0.2, 'happy'], ...(name === 'mas' ? [] : [[brave + 0.3, 'surprised'], [right + 0.6, 'confused']])],
    blinks: every(S.dulu + 0.7 + i * 0.6, 2.8, 12) });
});
room.gitu = new Actor(models.gitu, { at: [SEAT.gitu, 0.2, 0], scale: SC,
  moves: [[S.garis, 'mikir', 10, 0.8, 0.05], [S.tapi, 'diam', 10, 0.8], [S.satu, P.ragu, 11, 0.75], [follow, P.jawab, 8, 0.85], [alone + 0.1, 'diam', 11, 0.8],
    [S.sendiri + 0.75, 'eureka', 14, 0.6], [back, P.ragu, 11, 0.75], [giveUp, P.jawab, 7, 0.9], [S.nah, 'diam', 10, 0.8], [right, 'eureka', 14, 0.58, 0.12]],
  looks: [[S.gampang + 0.2, [-0.16, 0, 0]], [S.tapi, [0, 0, 0]], [say.bapak + 0.1, [0, -0.6, 0]], [say.tara + 0.15, [0, 0.6, 0]], [S.satu + 0.25, [0, 0, 0]],
    [S.hasil + 0.1, [0.05, -0.45, 0]], [follow - 0.2, [0.06, 0, 0]], [alone, [0, 0, 0]], [S.tahu + 0.8, [0, -0.5, 0]], [S.tahu + 1.5, [0, 0.5, 0]], [S.beda + 0.2, [0.05, 0, 0]],
    [brave + 0.15, [0, -0.6, 0]], [right, [0, 0, 0]]],
  exprs: [[0, 'happy'], [S.gampang, 'curious'], [S.garis + 0.8, 'happy'], [say.bapak + 0.1, 'surprised'], [S.satu, 'confused'], [S.hasil, 'panic'], [alone, 'curious'], [S.sendiri + 0.75, 'eureka'],
    [back, 'confused'], [S.beda, 'panic'], [brave + 0.1, 'surprised'], [right, 'eureka']],
  blinks: [S.dulu + 1.1, S.garis + 1.2, S.satu + 1.0, S.sepertiga + 0.4, S.keliru + 0.8, S.beda + 0.3, S.lima + 1.7] });

// ---------- kamera ----------
// [detik, x, y, tinggi yang terlihat]; baris "potong" = pindah gambar tanpa gerakan
const SHOTS = [
  ['potong', 0], [0, -2.4, 4.9, 17.8], [1.4, -5.2, 4.7, 15.4], [ask, -5.6, 4.7, 14], [ask + 0.6, -6.1, 5.0, 11.6],
  [E.ikutan, -6.0, 5.1, 11], [shock + 0.35, -7.7, 5.7, 7.6], [TO_ROOM, -7.7, 5.8, 6.8],
  ['potong', TO_ROOM], [TO_ROOM, 0, 6.9, 24], [S.dulu + 1.0, 0, 6.7, 21.5], [S.gampang, 0, 6.7, 21.3], [S.gampang + 0.8, 0, 10.0, 15.6], [E.garis + 0.5, 0, 10.1, 15],
  [S.tapi + 0.2, 0, 6.7, 21.3], [S.satu - 0.15, 0, 6.6, 21], [S.satu + 0.55, 2.3, 5.1, 9.6], [E.satu + 0.2, 2.3, 5.1, 9],
  [S.hasil + 0.5, 0, 6.7, 21.3], [alone, 0, 6.6, 21], [alone + 0.7, 1.4, 7.2, 19], [E.keliru + 0.2, 1.5, 7.2, 18.6],
  ['potong', back - 0.1], [back - 0.1, 0.9, 5.6, 14], [E.tahu, 1.6, 5.4, 11.5], [S.beda + 0.4, 2.3, 5.1, 9.4], [E.beda + 0.2, 2.3, 5.1, 8.8],
  [S.nah + 0.6, 0, 6.7, 21.3], [TO_WARUNG, 0, 6.6, 20.6],
  ['potong', TO_WARUNG], [TO_WARUNG, -7.2, 5.4, 10.5], [E.lho + 0.35, -7.0, 5.4, 10], [E.lho + 0.95, 3.9, 4.5, 12.6], [E.sandal, 4.3, 4.0, 11], [bubar + 0.5, 3.6, 4.9, 13], [S.hal - 0.22, 3.4, 4.9, 13.4],
  ['potong', S.hal - 0.22], [S.hal - 0.22, -6.2, 5.7, 13.6], [DURATION, -6.2, 5.8, 14.6],
];
function frameCamera(t) {
  let from = 0;
  SHOTS.forEach((s, i) => { if (s[0] === 'potong' && t >= s[1]) from = i + 1; });
  let i = from;
  while (SHOTS[i + 1] && SHOTS[i + 1][0] !== 'potong' && t >= SHOTS[i + 1][0]) i++;
  const a = SHOTS[i], next = SHOTS[i + 1], b = next && next[0] !== 'potong' ? next : a, k = b === a ? 0 : smooth(a[0], b[0], t);
  const [x, y, h] = [1, 2, 3].map((n) => mix(a[n], b[n], k)), z = inRoom(t) ? 0 : 2.4;
  const dist = h / 2 / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  camera.position.set(x, y + dist * 0.05, z + dist);
  camera.lookAt(x, y, z);
}

// ---------- teks dan efek (2D di atas render) ----------
const FONT = '"Arial Rounded MT Bold", "Segoe UI Black", sans-serif', INK = '#1A1519', RED = '#E8533F', GREEN = '#3E9B4F';
const SUBS = [ // [kalimat awal, kalimat akhir, baris]
  ['wih', 'panjang', ['Wih, *antre panjang!*']], ['pasti', 'pasti', ['Pasti *enak*, nih.']],
  ['eh', 'antre', ['Eh, ini *antre apa*, sih?']],
  ['taktahu', 'taktahu', ['Nggak tahu.']], ['ikutan', 'ikutan', ['Aku juga *cuma ikutan.*']],
  ['dulu', 'dulu', ['Ternyata dulu ada', '*eksperimennya.*']], ['gampang', 'gampang', ['Soalnya *gampang banget:*']], ['garis', 'garis', ['garis mana yang', '*sama panjang?*']],
  ['tapi', 'aktor', ['Tapi semua orang di', 'ruangan itu *aktor*,']], ['kompak', 'kompak', ['dan *kompak jawab salah.*']], ['satu', 'satu', ['Peserta aslinya', '*cuma satu.*']],
  ['hasil', 'hasil', ['Hasilnya?']], ['sepertiga', 'sepertiga', ['Sekitar *sepertiga*', 'jawabannya *ikut salah!*']],
  ['sendiri', 'sendiri', ['Padahal kalau', 'jawab *sendirian*,']], ['keliru', 'keliru', ['hampir *nggak ada*', 'yang keliru.']],
  ['tahu', 'tahu', ['Banyak yang sebenarnya', '*tahu itu salah.*']], ['beda', 'beda', ['Cuma, nggak enak', '*beda sendiri.*']],
  ['nah', 'nah', ['Begitu ada *satu orang* aja', 'yang jawab *benar*,']], ['lima', 'lima', ['yang ikut-ikutan turun', 'jadi *lima persen!*']],
  ['lho', 'lho', ['Lho...']], ['sandal', 'sandal', ['yang paling depan cuma', '*benerin sandal?*']],
];

function words(line, x, y, size) { // bagian di antara *...* berwarna oranye
  g.font = `900 ${size}px ${FONT}`;
  g.textAlign = 'left'; g.textBaseline = 'middle';
  const parts = line.split('*');
  let cursor = x - g.measureText(parts.join('')).width / 2;
  parts.forEach((part, i) => {
    g.fillStyle = i % 2 ? '#FC6A01' : INK;
    g.fillText(part, cursor, y);
    cursor += g.measureText(part).width;
  });
}

function card(lines, y, scale, size = 60) {
  if (scale <= 0) return;
  g.save();
  g.translate(W / 2, y); g.scale(scale, scale);
  g.font = `900 ${size}px ${FONT}`;
  const w = Math.max(...lines.map((l) => g.measureText(l.replaceAll('*', '')).width)) + 90;
  const h = lines.length * size * 1.3 + 46;
  g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 40);
  g.fillStyle = '#FFFFFF'; g.fill();
  g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
  lines.forEach((l, i) => words(l, 0, (i - (lines.length - 1) / 2) * size * 1.3 + 3, size));
  g.restore();
}

function stamp(str, x, y, size, scale, color, angle = -0.06) {
  if (scale <= 0) return;
  g.save();
  g.font = `900 ${size}px ${FONT}`; const muat = 2 * (Math.min(x, W - x) - 48) / (g.measureText(str).width + size * 0.24); if (muat < 1) size *= muat; // selalu menyisakan tepi 48px
  g.translate(x, y); g.rotate(angle); g.scale(scale, scale);
  g.font = `900 ${size}px ${FONT}`;
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  g.lineWidth = size * 0.24; g.strokeStyle = INK; g.strokeText(str, 0, 0);
  g.lineWidth = size * 0.09; g.strokeStyle = '#FFFFFF'; g.strokeText(str, 0, 0);
  g.fillStyle = color; g.fillText(str, 0, 0);
  g.restore();
}

function onScreen(name, local) { // titik relatif kepala ke piksel
  const p = models[name].userData.head.localToWorld(new THREE.Vector3(...local)).project(camera);
  return [(p.x + 1) / 2 * W, (1 - p.y) / 2 * H];
}
const unit = () => H / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z); // piksel per satuan dunia

function bubble(name, str, color, scale, fill = '#FFFFFF', size = 0.62) { // balon jawaban di atas kepala
  if (scale <= 0) return;
  const k = unit() * SC, r = k * size;
  const p = models[name].position, v = new THREE.Vector3(p.x, 7.6 * SC, p.z).project(camera);
  g.save();
  g.translate((v.x + 1) / 2 * W, (1 - v.y) / 2 * H); g.scale(scale, scale);
  g.font = `900 ${r * 1.35}px ${FONT}`;
  const w = Math.max(r * 2, g.measureText(str).width + r * 0.9);
  g.lineWidth = Math.max(5, k * 0.07); g.strokeStyle = INK; g.lineJoin = 'round'; g.fillStyle = fill;
  g.beginPath(); g.moveTo(-r * 0.35, r * 0.7); g.lineTo(0, r * 1.5); g.lineTo(r * 0.35, r * 0.7); g.closePath(); g.stroke(); g.fill();
  g.beginPath(); g.roundRect(-w / 2, -r, w, r * 1.9, r * 0.6); g.stroke(); g.fill();
  g.beginPath(); g.rect(-r * 0.27, r * 0.6, r * 0.54, r * 0.42); g.fill();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = color; g.fillText(str, 0, r * 0.02);
  g.restore();
}

function tag(name, str, color, scale) { // label di depan badan, menempel di meja
  if (scale <= 0) return;
  const v = new THREE.Vector3(models[name].position.x, 1.25, 2.45).project(camera), k = unit();
  g.save();
  g.translate((v.x + 1) / 2 * W, (1 - v.y) / 2 * H); g.scale(scale, scale);
  g.font = `900 ${k * 0.42}px ${FONT}`;
  const w = g.measureText(str).width + k * 0.45, h = k * 0.78;
  g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, h * 0.35);
  g.fillStyle = color; g.fill(); g.lineWidth = Math.max(4, k * 0.06); g.strokeStyle = INK; g.stroke();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#FFFFFF'; g.fillText(str, 0, 2);
  g.restore();
}

const show = (a, b, t) => (t < a || t >= b + 0.15 ? 0 : t < b ? pop(a, t) : 1 - smooth(b, b + 0.15, t)); // muncul lalu mengecil

function stat(big, small, a, b, t, color) { // angka besar di bawah
  const k = show(a, b, t);
  stamp(big, W / 2, 1425, 160, k, color, -0.03);
  card([small], 1560, k, 44);
}

function overlay(t) {
  const busy = inRoom(t);
  if (busy) {
    ORDER.forEach((name) => {
      tag(name, 'AKTOR', '#6B6570', show(S.aktor + 0.75 + ORDER.indexOf(name) * 0.12, S.satu - 0.1, t));
      bubble(name, 'C', RED, show(say[name] + 0.12, E.satu + 0.1, t));
      bubble(name, 'C', RED, show(again[name] + 0.12, name === 'mas' ? S.nah + 0.2 : TO_WARUNG + 1, t));
    });
    bubble('gitu', 'PESERTA ASLI', '#FFFFFF', show(S.satu + 0.35, S.hasil + 0.1, t), '#FC6A01', 0.42);
    bubble('gitu', '...', INK, show(S.hasil + 0.3, follow, t));
    bubble('gitu', 'C', RED, show(follow + 0.15, alone, t));
    bubble('gitu', 'B', GREEN, show(S.sendiri + 0.85, back - 0.15, t));
    bubble('gitu', 'B?', '#9A959C', show(back + 0.5, giveUp - 0.05, t), '#FFFFFF', 0.55);
    bubble('gitu', 'C', RED, show(giveUp + 0.2, S.nah + 0.1, t));
    bubble('mas', 'B', GREEN, show(brave + 0.1, TO_WARUNG + 1, t), '#E6F6E4');
    bubble('gitu', 'B', GREEN, show(right + 0.12, TO_WARUNG + 1, t), '#E6F6E4');
    stat('32%', 'jawaban *ikut salah*', S.sepertiga + 0.25, alone - 0.1, t, RED);
    stat('< 1%', 'salah kalau *sendirian*', S.keliru, back - 0.2, t, GREEN);
    if (t >= S.lima - 0.1) {
      const n = Math.round(mix(32, 5, smooth(S.lima + 0.5, S.lima + 1.5, t)));
      stat(`${n}%`, 'jawaban *ikut salah*', S.lima - 0.1, TO_WARUNG + 1, t, n > 15 ? RED : GREEN);
    }
    if (t < E.dulu + 0.25) card(['Eksperimen Asch, 1951', '50 mahasiswa laki-laki di AS'], 1480, show(S.dulu + 0.5, E.dulu + 0.1, t), 44);
  }
  for (const [a, b, lines] of SUBS) {
    const next = SUBS.find((s) => S[s[0]] > S[a]), end = Math.min(E[b] + 0.3, next ? S[next[0]] : Infinity);
    if (t >= S[a] && t < end) card(lines, busy || t > S.sandal ? 250 : 340, 0.85 + 0.15 * pop(S[a], t, 0.2));
  }
  if (t >= S.kokgitu - 0.03 && t < TO_ROOM + 0.02) stamp('BONGKAR DULU!', W / 2, 1400, 170, pop(S.kokgitu - 0.03, t, 0.32), '#FC6A01');
  if (t >= S.hal) {
    merek(g, W / 2, 330, 720, pop(S.hal, t, 0.3));
    card(['Oke, *kebongkar!*'], 500, pop(S.hal + 0.2, t), 50);
  }
  wipe(TO_ROOM, t); wipe(TO_WARUNG, t);
}

function wipe(at, t) { // transisi Mode Bongkar: lingkaran oranye menutup lalu membuka
  const d = 0.3, far = Math.hypot(W, H) / 2;
  if (t < at - d || t > at + d) return;
  g.fillStyle = '#FC6A01'; g.beginPath();
  if (t < at) g.arc(W / 2, H / 2, far * smooth(at - d, at - 0.03, t), 0, Math.PI * 2);
  else { g.rect(0, 0, W, H); g.arc(W / 2, H / 2, Math.max(0.01, far * smooth(at + 0.03, at + d, t)), 0, Math.PI * 2, true); }
  g.fill();
}

function boardAt(t) {
  const { bars, guide, board } = ruang.userData, paint = (n, c) => { bars[n].material = toon(c, 0); };
  paint('contoh', t >= S.gampang + 0.6 ? '#FC6A01' : INK);
  const beat = Math.floor((t - S.garis) / 0.45); // A, B, C disorot bergantian saat ditanya
  ['A', 'B', 'C'].forEach((n, i) => paint(n, t >= S.garis && t < E.garis && beat === i ? '#20A6AB' : INK));
  if (t >= say.bapak) paint('C', RED);
  if (t >= alone && t < back || t >= brave) { paint('C', INK); paint('B', GREEN); }
  // papan terangkat saat close-up supaya tidak bertabrakan dengan subtitle
  board.position.y = 10.2 + 7 * (smooth(S.satu - 0.1, S.satu + 0.4, t) * (1 - smooth(S.hasil, S.hasil + 0.5, t)) + (t >= back - 0.1 ? 1 - smooth(S.nah, S.nah + 0.6, t) : 0));
  const k = smooth(S.kompak - 0.1, S.kompak + 0.5, t);
  guide.visible = k > 0;
  guide.children.forEach((c, i) => { c.visible = i / guide.children.length < k; });
}

export function renderAt(t) {
  const busy = inRoom(t), cast = busy ? room : queue;
  warung.visible = !busy; ruang.visible = busy;
  scene.background = busy ? WALL : SKY;
  for (const name of Object.keys(models)) {
    const actor = cast[name], away = busy && name !== 'gitu' && t >= alone + 0.05 && t < back - 0.1; // Gitu menjawab sendirian
    models[name].visible = shadows[name].visible = !!actor && !away;
    if (!actor || away) continue;
    const mouth = busy ? undefined : mouthAt(t, name, name === 'gitu' && t > TO_WARUNG && t < S.hal ? 'flat' : name === 'tara' ? 'flat' : 'smile');
    const laugh = name === 'gitu' && t > E.hal + 0.15 ? Math.sin((t - E.hal) * 25) * smooth(E.hal + 0.15, E.hal + 0.3, t) : 0;
    const { x, z } = actor.update(t, { mouth, shake: laugh });
    const k = busy ? SC : 1;
    shadows[name].position.set(x, 0.02, z);
    shadows[name].scale.set(1.3 * k, 0.05, 0.7 * k);
  }
  boardAt(t);
  frameCamera(t);
  scene.updateMatrixWorld();
  renderer.render(scene, camera);
  g.drawImage(renderer.domElement, 0, 0);
  overlay(t);
}
export const CUES = { S, E, TO_ROOM, TO_WARUNG };
