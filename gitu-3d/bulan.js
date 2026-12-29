// Episode "Andai Bulan tiba-tiba hilang?". Semua gerak dihitung dari waktu (renderAt).
import * as THREE from 'three';
import { merek } from './merek.js';
import { buildGitu, CAST } from './gitu.js';
import { buildPantai, buildStudio, buildPhone, EARTH, R } from './pantai.js';
import { Actor, clamp, mix, pop, smooth } from './gerak.js';

export const W = 1080, H = 1920, FPS = 30;

// ---------- suara ----------
// [kunci, siapa, dari, sampai, jeda sebelum]; semua dari audio/bulan.wav
const PHRASES = [
  ['bagus', 'gitu', 0.58, 1.76, 0.4], ['foto', 'gitu', 2.02, 2.76, 0.2],
  ['lho', 'gitu', 3.86, 4.16, 1.0], ['mana', 'gitu', 4.5, 5.42, 0.25],
  ['hapus', 'tara', 53.18, 54.82, 0.35], ['kaget', 'gitu', 6.0, 6.56, 0.3], ['kokgitu', 'gitu', 56.94, 58.3, 0.05],
  ['andai', 'gitu', 8.12, 10.5, 0.85], ['malam', 'gitu', 10.68, 12.5, 0.3], ['bintang', 'gitu', 12.72, 15.22, 0.4],
  ['laut', 'gitu', 15.9, 17.5, 0.5], ['utama', 'gitu', 17.78, 20.8, 0.45],
  ['hilang', 'gitu', 21.08, 23.28, 0.45], ['matahari', 'gitu', 23.44, 24.82, 0.15], ['setengah', 'gitu', 25.34, 28.1, 0.35],
  ['miring', 'gitu', 28.54, 31.3, 0.7], ['musim', 'gitu', 31.46, 33.3, 0.15], ['tenang', 'gitu', 34.0, 36.84, 0.5],
  ['tahu', 'gitu', 37.18, 38.3, 0.75], ['jauh', 'gitu', 38.76, 40.72, 0.45], ['empat', 'gitu', 40.92, 43.08, 0.2], ['kuku', 'gitu', 43.26, 45.3, 0.35],
  ['eh', 'gitu', 46.18, 47.26, 1.15], ['awan', 'gitu', 47.46, 49.0, 0.25], ['emang', 'tara', 58.7, 59.7, 0.5],
  ['tawa', 'gitu', 49.04, 50.12, 0.35], ['hal', 'gitu', 60.1, 61.66, 0.15],
];
const RATE = 48000;
const S = {}, E = {}; // awal dan akhir tiap kalimat di video
let clock = 0;
for (const [key, , from, to, gap] of PHRASES) { S[key] = clock + gap; clock = E[key] = S[key] + to - from; }
export const DURATION = Math.ceil((clock + 1.6) * FPS) / FPS;

const SILENT = new Set(['kaget', 'tawa']); // tarikan napas, bukan ucapan
async function mixVoice() {
  const ctx = new OfflineAudioContext(1, Math.round(RATE * DURATION), RATE), files = {};
  for (const name of ['bulan']) {
    files[name] = await ctx.decodeAudioData(await (await fetch(`audio/${name}.wav`)).arrayBuffer());
  }
  for (const [key, , from, to] of PHRASES) {
    const buffer = files.bulan, at = S[key], end = E[key];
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
const ambient = new THREE.AmbientLight('#ffffff', 0.55 * Math.PI), lamp = new THREE.DirectionalLight('#ffffff', 0.45 * Math.PI);
lamp.position.set(-4, 6, 8);
scene.add(ambient, lamp);
const pantai = buildPantai(), studio = buildStudio(), phone = buildPhone();
scene.add(pantai, studio, phone);
const C = (c) => new THREE.Color(c), WALL = C('#F6D9B0'), HOT = C('#F9A66C'), COLD = C('#BFE0F2');
const MOONLIT = C('#2B4A82'), DARK = C('#0F1A38');
const models = { gitu: buildGitu(), tara: buildGitu({ look: CAST.tara }) }, shadows = {};
for (const [name, m] of Object.entries(models)) {
  shadows[name] = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16), new THREE.MeshBasicMaterial());
  scene.add(m, shadows[name]);
}
export const gitu = models.gitu;
const camera = new THREE.PerspectiveCamera(30, W / H, 0.1, 200);
export const canvas = document.createElement('canvas');
canvas.width = W; canvas.height = H;
const g = canvas.getContext('2d');

// ---------- babak ----------
const FLASH = E.foto + 0.28, TO_ANDAI = S.andai - 0.38, GONE = S.andai + 1.72, TO_STUDIO = S.utama - 0.2;
const REAL = S.tahu - 0.3, TO_END = S.eh - 0.6, REVEAL = S.eh - 0.15;
const inStudio = (t) => t >= TO_STUDIO && t < TO_END;
const every = (from, gap, n) => Array.from({ length: n }, (_, i) => from + i * gap);
const P = {
  takjub: { hands: { left: [0.5, 3.5, 1.05], right: [-0.5, 3.5, 1.05] }, poles: { left: [1, -0.5, 0], right: [-1, -0.5, 0] }, head: [-0.14, 0, 0.05] },
  foto: { hands: { left: [0.95, 2.6, 0.35], right: [-0.45, 4.45, 1.4] }, poles: { left: [1, 0, -0.6], right: [-1, -0.8, 0] }, head: [-0.1, -0.05, 0] },
  lihat: { hands: { left: [0.95, 2.6, 0.35], right: [-0.4, 3.5, 1.3] }, poles: { left: [1, 0, -0.6], right: [-1, -0.6, 0] }, head: [0.12, -0.1, 0.05] },
  cari: { hands: { left: [1.45, 3.5, 0.75], right: [-0.95, 2.9, 1.0] }, poles: { left: [0.7, -1, -0.2], right: [-1, -0.4, 0] }, head: [-0.12, 0, 0.1] },
  angkat: { hands: { left: [1.6, 3.15, 0.85], right: [-1.6, 3.15, 0.85] }, poles: { left: [0.6, -1, -0.3], right: [-0.6, -1, -0.3] }, head: [0, 0, 0.1] },
  sorak: { hands: { left: [1.5, 4.95, 0.55], right: [-1.5, 4.95, 0.55] }, poles: { left: [0.8, -1, 0], right: [-0.8, -1, 0] }, head: [-0.16, 0, 0] },
  atas: { hands: { left: [1.55, 4.75, 0.75], right: [-1.05, 2.45, 0.1] }, poles: { left: [0.7, -1, 0], right: [-1, 0, -0.6] }, head: [-0.12, 0.12, 0], point: 'left' },
  kiri: { hands: { left: [1.05, 2.45, 0.1], right: [-1.6, 4.55, 0.8] }, poles: { left: [1, 0, -0.6], right: [-0.7, -1, 0] }, head: [-0.1, -0.15, 0], point: 'right' },
  ragu: { hands: { left: [0.42, 3.4, 1.1], right: [-0.42, 3.4, 1.1] }, poles: { left: [1, -0.5, 0], right: [-1, -0.5, 0] }, head: [0.02, 0, 0.08] },
  lega: { hands: { left: [1.05, 2.45, 0.1], right: [-0.2, 3.45, 1.0] }, poles: { left: [1, 0, -0.6], right: [-1, -0.5, 0] }, head: [0.05, 0, -0.08] },
  bisik: { hands: { left: [1.05, 2.45, 0.1], right: [-1.05, 4.45, 1.05] }, poles: { left: [1, 0, -0.6], right: [-1, -0.6, 0] }, head: [0.03, 0.12, -0.12], lean: 0.12 },
  pangku: { hands: { left: [0.55, 2.55, 1.0], right: [-0.55, 2.55, 1.0] }, poles: { left: [1, 0, 0], right: [-1, 0, 0] } },
};
const pantaiCast = {
  tara: new Actor(models.tara, { at: [-2.75, 1.75, 0.25], start: P.pangku, sinks: [[-9, 0.98]], phase: 0.8,
    looks: [[S.hapus - 0.15, [0.04, -0.12, 0.05]], [E.hapus + 0.2, [0, 0, 0]], [S.bintang + 0.5, [-0.18, 0, 0]], [TO_STUDIO, [0, 0, 0]], [S.emang - 0.1, [0.03, 0, -0.08]]],
    exprs: [[0, 'happy']], blinks: every(1.2, 2.7, 24) }),
  gitu: new Actor(models.gitu, { at: [1.35, 1.1, 0.75], start: P.takjub,
    turns: [[FLASH + 0.75, 0.45, 10], [S.kaget - 0.05, 0, 13], [TO_ANDAI, 0.6, 30], [S.laut - 0.1, 0.1, 10], [TO_END, 0.55, 30], [S.emang + 0.15, 0, 9]],
    moves: [[S.foto - 0.35, P.foto, 12, 0.75], [FLASH + 0.35, P.lihat, 11, 0.8], [S.mana - 0.1, P.cari, 13, 0.66], [S.kaget, 'kaget', 15, 0.6, 0.1],
      [TO_ANDAI, P.takjub, 20, 0.9, 0], [GONE + 0.1, 'kaget', 14, 0.62], [S.malam + 0.5, P.ragu, 10, 0.8], [S.bintang + 0.25, P.sorak, 12, 0.62], [S.laut - 0.1, P.atas, 11, 0.75],
      [TO_END, 'diam', 20, 0.9, 0], [S.eh - 0.05, P.atas, 14, 0.62], [S.emang - 0.1, 'diam', 10, 0.8], [S.tawa, P.angkat, 12, 0.66]],
    looks: [[S.eh - 0.4, [-0.1, 0, 0]], [S.emang, [0, 0, 0]], [E.emang - 0.3, [0, -0.35, 0]], [S.tawa + 0.1, [0, 0, 0]]],
    exprs: [[0, 'happy'], [FLASH + 0.55, 'confused'], [S.mana - 0.1, 'surprised'], [S.hapus + 0.6, 'confused'], [S.kaget, 'surprised'], [TO_ANDAI, 'happy'], [GONE + 0.08, 'surprised'],
      [S.malam + 0.4, 'confused'], [S.bintang + 0.2, 'happy'], [S.laut, 'curious'], [TO_END, 'confused'], [S.eh - 0.05, 'surprised'], [S.awan, 'happy'], [S.tawa, 'laughing'], [S.hal - 0.05, 'happy'], [E.hal + 0.15, 'laughing']],
    blinks: [1.1, E.hapus + 0.1, S.andai + 0.9, S.malam + 1.2, S.awan + 0.9, S.hal + 1.1] }),
};
const SC = 0.72;
const studioCast = {
  gitu: new Actor(models.gitu, { at: [0, 1.2, 0], scale: SC, start: P.atas,
    turns: [[S.tahu - 0.1, 0.12], [S.kuku - 0.2, 0.35, 10]],
    moves: [[S.hilang + 0.75, 'kaget', 15, 0.6, 0.1], [S.matahari - 0.1, P.kiri, 12, 0.68], [S.setengah + 0.2, 'mikir', 10, 0.8], [S.setengah + 1.5, P.angkat, 13, 0.62],
      [S.miring, P.ragu, 11, 0.75], [S.musim + 0.1, 'kaget', 14, 0.62], [S.tenang, P.lega, 9, 0.85], [S.tahu - 0.1, P.bisik, 10, 0.8], [S.jauh - 0.05, P.atas, 12, 0.7],
      [S.empat - 0.05, 'mikir', 10, 0.8], [S.kuku - 0.05, P.atas, 13, 0.64]],
    looks: [[S.utama + 0.4, [-0.12, 0.1, 0]], [S.hilang, [-0.14, 0, 0]], [S.setengah, [0, 0, 0]], [S.miring + 0.2, [-0.16, 0, 0]], [S.tenang, [0, 0, 0]], [S.jauh, [-0.1, 0.1, 0]], [S.kuku - 0.1, [0, 0.2, 0]]],
    exprs: [[0, 'curious'], [S.hilang + 0.75, 'surprised'], [S.matahari, 'curious'], [S.setengah + 1.4, 'surprised'], [S.miring, 'curious'], [S.musim, 'panic'], [S.tenang + 0.1, 'happy'], [S.tahu - 0.1, 'curious'], [S.jauh, 'surprised'], [S.empat, 'curious'], [S.kuku, 'happy']],
    blinks: [S.utama + 1.3, S.hilang + 0.4, S.setengah + 0.9, S.miring + 1.1, S.tenang + 0.5, S.tenang + 1.9, S.jauh + 1.2, S.kuku + 1.2] }),
};

// ---------- kamera ----------
// [detik, x, y, tinggi yang terlihat]; baris "potong" = pindah gambar tanpa gerakan
const SHOTS = [
  ['potong', 0], [0, -0.2, 6.6, 18.4], [S.foto, -0.2, 6.5, 17], [FLASH + 0.5, -0.3, 6.4, 16.2],
  [S.hapus - 0.1, -0.3, 6.3, 15.8], [S.hapus + 0.5, -1.0, 5.2, 12], [S.kaget - 0.1, -0.9, 5.2, 11.6], [S.kaget + 0.35, 1.35, 5.5, 8.2], [TO_ANDAI, 1.35, 5.6, 7.4],
  ['potong', TO_ANDAI], [TO_ANDAI, -0.3, 6.6, 19], [S.malam, -0.3, 6.6, 18.2], [S.bintang, -0.3, 7.2, 18.6], [E.bintang, -0.3, 8.2, 20], [S.laut + 0.1, -0.2, 8.0, 19.4], [TO_STUDIO, 1.6, 5.8, 14],
  ['potong', TO_STUDIO], [TO_STUDIO, 0, 6.0, 19.2], [S.utama + 1.2, 0, 6.6, 17.6], [E.hilang, 0, 6.4, 17.8], [S.matahari + 0.9, -0.4, 6.2, 17.6], [S.setengah, 0, 6.0, 18.4], [S.setengah + 0.6, 0, 6.0, 15.8], [S.miring - 0.1, 0, 6.0, 15.4],
  [S.miring + 0.6, -0.2, 6.6, 16.4], [E.musim, -0.2, 6.5, 16.8], [S.tenang + 0.5, 0, 4.4, 12.5], [E.tenang, 0, 4.4, 12],
  [S.tahu, 0, 4.0, 8.2], [E.tahu + 0.1, 0, 4.0, 7.6], [S.jauh + 0.6, 0.6, 6.4, 18], [S.empat, 0.8, 6.8, 17.4], [E.empat, 0.9, 6.9, 17.2], [S.kuku + 0.35, 1.1, 3.9, 12], [TO_END, 1.1, 3.9, 11.6],
  ['potong', TO_END], [TO_END, -0.2, 6.6, 18], [E.awan, -0.2, 6.5, 17.2], [S.emang + 0.25, -0.8, 5.6, 13.4], [E.emang, -0.7, 5.6, 13.2], [S.hal, -0.4, 6.7, 17.6], [DURATION, -0.4, 6.8, 18.2],
];
function frameCamera(t) {
  let from = 0;
  SHOTS.forEach((s, i) => { if (s[0] === 'potong' && t >= s[1]) from = i + 1; });
  let i = from;
  while (SHOTS[i + 1] && SHOTS[i + 1][0] !== 'potong' && t >= SHOTS[i + 1][0]) i++;
  const a = SHOTS[i], next = SHOTS[i + 1], b = next && next[0] !== 'potong' ? next : a, k = b === a ? 0 : smooth(a[0], b[0], t);
  const [x, y, h] = [1, 2, 3].map((n) => mix(a[n], b[n], k)), z = 0;
  const dist = h / 2 / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  camera.position.set(x, y + dist * 0.05, z + dist);
  camera.lookAt(x, y, z);
}

// ---------- teks dan efek (2D di atas render) ----------
for (const weight of ['700', '900']) {
  const face = new FontFace('Montserrat', `url(https://cdn.jsdelivr.net/npm/@fontsource/montserrat@5/files/montserrat-latin-${weight}-normal.woff2)`, { weight });
  document.fonts.add(await face.load());
}
const FONT = 'Montserrat, sans-serif', INK = '#1A1519', RED = '#E8533F';
const SUBS = [ // [kalimat awal, kalimat akhir, baris]
  ['bagus', 'foto', ['Bulannya *bagus banget.*', 'Foto, ah!']], ['lho', 'mana', ['Lho? *Bulannya mana?!*']], ['hapus', 'hapus', ['Kamu *pencet hapus*, kali.']],
  ['andai', 'andai', ['Andai Bulan', '*beneran hilang*,']], ['malam', 'malam', ['nggak ada lagi', '*malam terang bulan.*']], ['bintang', 'bintang', ['Tapi *bintangnya* malah', 'lebih kelihatan!']],
  ['laut', 'laut', ['Yang paling berasa', 'itu *laut.*']], ['utama', 'utama', ['Soalnya, Bulan itu penarik', 'utama *pasang surut.*']],
  ['hilang', 'hilang', ['Kalau dia hilang,', 'pasang surut *tetap ada*,']], ['matahari', 'matahari', ['karena *Matahari*', 'juga ikut narik.']], ['setengah', 'setengah', ['Tapi tarikan pasangnya', '*nggak sampai setengah* Bulan!']],
  ['miring', 'miring', ['Lama-lama, kemiringan Bumi', 'juga bisa *lebih goyah*,']], ['musim', 'musim', ['dan *musim* ikut berubah.']], ['tenang', 'tenang', ['Tenang, itu butuh waktu', '*jutaan tahun.*']],
  ['tahu', 'tahu', ['Tapi, *tahu nggak?*']], ['jauh', 'jauh', ['Bulan memang *lagi ngejauh*', 'dari kita,']], ['empat', 'empat', ['*hampir empat senti*', 'tiap tahun.']], ['kuku', 'kuku', ['Secepat *kuku kita tumbuh!*']],
  ['eh', 'eh', ['Eh, *itu dia!*']], ['awan', 'awan', ['Cuma *ketutupan awan.*']], ['emang', 'emang', ['*Biasa aja.*']],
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

function card(lines, y, scale, size = 52) {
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

const show = (a, b, t) => (t < a || t >= b + 0.15 ? 0 : t < b ? pop(a, t) : 1 - smooth(b, b + 0.15, t)); // muncul lalu mengecil

function stat(big, small, a, b, t, color, y = 1425) { // angka besar di bawah
  const k = show(a, b, t);
  stamp(big, W / 2, y, 160, k, color, -0.03);
  card([small], y + 128, k, 44);
}

function andaiFrame(t) { // Gelembung Andai: tepi awan di sekeliling layar
  const k = t >= REAL + 0.25 ? 0 : t < REAL ? smooth(TO_ANDAI + 0.05, TO_ANDAI + 0.45, t) : 1 - smooth(REAL, REAL + 0.25, t);
  if (t < TO_ANDAI || k <= 0) return;
  const spots = [];
  for (let i = 0; i <= 9; i++) for (const y of [0, H]) spots.push([i * W / 9, y, 74 + 14 * Math.sin(i * 2.4 + y)]);
  for (let i = 1; i < 16; i++) for (const x of [0, W]) spots.push([x, i * H / 16, 60 + 12 * Math.sin(i * 1.9 + x)]);
  for (const [color, extra] of [[INK, 9], ['#FFFFFF', 0]]) {
    g.fillStyle = color;
    spots.forEach(([x, y, r], i) => { g.beginPath(); g.arc(x, y, (r + extra + 4 * Math.sin(t * 2 + i)) * k, 0, 7); g.fill(); });
  }
  stamp('ANDAI...', W / 2, 200, 84, pop(TO_ANDAI + 0.25, t) * k, '#20A6AB', -0.03);
}

function bars(t) { // pembanding tarikan pasang
  const k = show(S.setengah + 0.25, S.miring - 0.15, t);
  if (k <= 0) return;
  g.save(); g.translate(W / 2, 785); g.scale(k, k);
  g.beginPath(); g.roundRect(-400, -270, 800, 480, 44); g.fillStyle = '#FFFFFF'; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
  words('Tarikan pasang', 0, -215, 46);
  const rows = [['Bulan', 1, '#F2C94C', S.setengah + 0.45], ['Matahari', 0.46, '#FC6A01', S.setengah + 1.0]];
  rows.forEach(([name, v, color, at], i) => {
    const y = -140 + i * 168, w = 700 * v * smooth(at, at + 0.7, t);
    g.textAlign = 'left'; g.font = `900 40px ${FONT}`; g.fillStyle = INK; g.fillText(name, -350, y);
    if (w > 4) { g.beginPath(); g.roundRect(-350, y + 34, w, 76, 20); g.fillStyle = color; g.fill(); g.lineWidth = 7; g.stroke(); }
  });
  g.setLineDash([16, 14]); g.lineWidth = 6; g.beginPath(); g.moveTo(0, -112); g.lineTo(0, 150); g.stroke(); g.setLineDash([]);
  g.textAlign = 'center'; g.font = `900 34px ${FONT}`; g.fillStyle = '#6B6570'; g.fillText('setengah', 0, 182);
  g.restore();
}

function note(lines, x, k) {
  if (k <= 0) return;
  g.globalAlpha = k; g.font = `700 26px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = '#5A4632'; lines.forEach((l, i) => g.fillText(l, x, 1370 + i * 34)); g.globalAlpha = 1;
}

function overlay(t) {
  if (inStudio(t)) {
    bars(t);
    const wide = (a, b) => smooth(a, a + 0.25, t) * (1 - smooth(b, b + 0.2, t));
    const k = wide(TO_STUDIO + 0.25, S.setengah - 0.2) + wide(S.miring + 0.3, S.tenang - 0.1) + wide(S.jauh + 0.4, S.empat - 0.1);
    note(['Ukuran & jarak', 'tidak sesuai skala'], 215, k); note(['Sumber:', 'NASA, NOAA'], 875, k);
    stat('jutaan', '*tahun*, bukan besok', S.tenang + 1.3, REAL, t, '#3E9B4F', 1480);
    stat('3,8 cm', 'per tahun', S.empat + 0.1, S.kuku - 0.1, t, RED, 1500);
  }
  andaiFrame(t);
  for (const [a, b, lines] of SUBS) {
    const next = SUBS.find((s) => S[s[0]] > S[a]), end = Math.min(E[b] + 0.3, next ? S[next[0]] : Infinity);
    if (t >= S[a] && t < end) card(lines, t >= TO_ANDAI && t < REAL ? 385 : 330, 0.85 + 0.15 * pop(S[a], t, 0.2));
  }
  if (t >= FLASH - 0.05 && t < FLASH + 0.6) {
    g.fillStyle = `rgba(255,255,255,${t < FLASH ? 0 : 1 - smooth(FLASH + 0.1, FLASH + 0.5, t)})`; g.fillRect(0, 0, W, H);
    stamp('CEKREK!', W / 2, 1420, 130, show(FLASH - 0.05, FLASH + 0.42, t), '#20A6AB', -0.08);
  }
  if (t >= S.kokgitu - 0.03 && t < TO_ANDAI + 0.02) stamp('BONGKAR DULU!', W / 2, 1400, 170, pop(S.kokgitu - 0.03, t, 0.32), '#FC6A01');
  if (t >= S.hal) {
    merek(g, W / 2, 330, 720, pop(S.hal, t, 0.3));
    card(['Oke, *kebongkar!*'], 500, pop(S.hal + 0.2, t), 50);
  }
  for (const at of [TO_ANDAI, TO_STUDIO, TO_END]) wipe(at, t);
}

function wipe(at, t) { // transisi Mode Bongkar: lingkaran oranye menutup lalu membuka
  const d = 0.3, far = Math.hypot(W, H) / 2;
  if (t < at - d || t > at + d) return;
  g.fillStyle = '#FC6A01'; g.beginPath();
  if (t < at) g.arc(W / 2, H / 2, far * smooth(at - d, at - 0.03, t), 0, Math.PI * 2);
  else { g.rect(0, 0, W, H); g.arc(W / 2, H / 2, Math.max(0.01, far * smooth(at + 0.03, at + d, t)), 0, Math.PI * 2, true); }
  g.fill();
}

function pantaiAt(t) {
  const { moon, halos, shine, cloud, stars, waves, foam, leaves } = pantai.userData;
  const andai = t >= TO_ANDAI && t < TO_STUDIO, end = t >= TO_END;
  const reveal = smooth(REVEAL, REVEAL + 1.5, t);
  const light = andai ? 1 - smooth(GONE, GONE + 0.7, t) : end ? 0.45 + 0.55 * reveal : t < FLASH ? 1 : 0.45; // 1 = terang bulan
  const size = andai ? 1 - smooth(GONE - 0.05, GONE + 0.18, t) + 0.15 * Math.sin(Math.PI * clamp((t - GONE + 0.25) / 0.25)) : 1;
  const covered = (t >= FLASH && t < TO_ANDAI) || (end && t < REVEAL + 0.15);
  moon.visible = size > 0.01 && !covered; moon.scale.setScalar(Math.max(0.01, size));
  halos.forEach((h, i) => { h.material.opacity = (i ? 0.16 : 0.1) * light; });
  cloud.visible = !andai && t >= FLASH;
  cloud.position.set(moon.position.x + 0.2 - (end ? 10.5 * reveal : 0), moon.position.y - 0.1, -16);
  shine.forEach((s, i) => { s.material.opacity = Math.max(0, light - 0.45) * 1.1; s.position.y = -0.08; s.scale.x = 1 + 0.25 * Math.sin(t * 2.4 + i * 1.7); });
  waves.forEach((w, i) => { w.position.y = -0.14 + 0.06 * Math.sin(t * 1.5 + i); w.scale.x = 1 + 0.2 * Math.sin(t * 0.9 + i * 2.1); });
  foam.position.z = -9.3 + 0.7 * Math.sin(t * 1.1); leaves.rotation.z = 0.03 * Math.sin(t * 1.2);
  for (const s of stars) {
    const { size: r, few, at, phase } = s.userData;
    const k = few ? 1 : andai ? pop(S.bintang + 0.15 + at * 1.3, t) : 0;
    s.visible = k > 0.01; s.scale.setScalar(Math.max(0.001, r * k * (1 + 0.25 * Math.sin(t * 3 + phase))));
  }
  scene.background = DARK.clone().lerp(MOONLIT, light);
  ambient.color.set('#B4BCE2').lerp(C('#DCE1FF'), light); ambient.intensity = Math.PI * mix(0.44, 0.58, light);
  lamp.color.set('#C9D6FF'); lamp.intensity = Math.PI * mix(0.2, 0.42, light);
}

const DIR = new THREE.Vector2(3.7, 2.2), LUNAR = Math.atan2(DIR.y, DIR.x), SOLAR = Math.atan2(EARTH[1] - 6.4, EARTH[0] + 4.1);
function studioAt(t) {
  const { toys, tilt, globe, ocean, moon, sun, rays, dots, laser, finger, tip } = studio.userData;
  ambient.color.set('#ffffff'); ambient.intensity = 0.55 * Math.PI; lamp.color.set('#ffffff'); lamp.intensity = 0.45 * Math.PI;
  const gone = smooth(S.hilang + 0.55, S.hilang + 0.8, t), back = pop(REAL + 0.1, t, 0.4), drift = smooth(S.jauh + 0.5, E.empat + 0.4, t);
  const size = t < REAL ? 1 - gone : back, far = 0.9 + 0.2 * drift;
  toys.position.y = 9 * (smooth(S.setengah - 0.05, S.setengah + 0.4, t) * (1 - smooth(S.miring - 0.1, S.miring + 0.5, t)) + smooth(S.tenang - 0.05, S.tenang + 0.5, t) * (1 - smooth(S.jauh - 0.2, S.jauh + 0.4, t)) + smooth(S.kuku - 0.2, S.kuku + 0.2, t));
  toys.visible = toys.position.y < 8.9;
  const at = new THREE.Vector3(EARTH[0] + DIR.x * far, EARTH[1] + DIR.y * far, 0);
  moon.visible = size > 0.01; moon.scale.setScalar(Math.max(0.01, size)); moon.position.copy(at); moon.rotation.y = 0.15 * Math.sin(t);
  const sunIn = pop(S.matahari - 0.15, t, 0.4) * (1 - smooth(S.miring - 0.1, S.miring + 0.2, t));
  sun.visible = sunIn > 0.01; sun.scale.setScalar(Math.max(0.01, sunIn)); rays.rotation.z = t * 0.5;
  // tonjolan laut sengaja dilebihkan; tarikan Matahari 0,46 kali Bulan
  const shift = smooth(S.hilang + 0.7, S.hilang + 1.5, t), fill = smooth(TO_STUDIO + 0.3, S.utama + 1.4, t), calm = 1 - smooth(S.miring - 0.2, S.miring + 0.3, t);
  const b = 0.42 * mix(fill, 0.46, shift) * (1 + 0.06 * Math.sin(t * 4)) * calm;
  ocean.visible = calm > 0.01; ocean.scale.set(1.03 + b, 1.03 - b * 0.12, 1.03); ocean.rotation.z = mix(LUNAR, SOLAR, shift);
  const wob = smooth(S.miring + 0.5, E.miring, t) * (1 - smooth(S.tenang, S.tenang + 1.2, t));
  tilt.rotation.set(0.5 * wob * Math.sin(t * 3.4), 0, -0.41 + 0.55 * wob * Math.cos(t * 3.4)); globe.rotation.y = 2.2 + t * 0.55;
  const pullMoon = t < S.hilang + 0.5 && t > S.utama + 0.7, pullSun = t > S.matahari + 0.35 && t < S.miring - 0.2;
  dots.forEach((d, i) => { // titik mengalir dari Bumi ke penariknya
    d.visible = (pullMoon && i < 4) || (pullSun && i < 4);
    if (!d.visible) return;
    const u = (i / 4 + t * 0.7) % 1, to = pullMoon ? at : sun.position, r0 = pullMoon ? 2.05 : 1.75, r1 = pullMoon ? 0.95 : 2.4;
    const v = new THREE.Vector3(to.x - EARTH[0], to.y - EARTH[1], 0), len = v.length();
    v.setLength(mix(r0, len - r1, u)); d.position.set(EARTH[0] + v.x, EARTH[1] + v.y, 0.3); d.scale.setScalar(Math.sin(Math.PI * u) * 0.8 + 0.3);
  });
  const beam = smooth(S.jauh + 0.4, S.jauh + 0.9, t);
  laser.visible = t >= REAL && beam > 0;
  if (laser.visible) {
    const v = new THREE.Vector3(at.x - EARTH[0], at.y - EARTH[1], 0), len = v.length(), n = v.clone().normalize(), l = (len - R - 0.7) * beam;
    laser.position.set(EARTH[0], EARTH[1], 0).addScaledVector(n, R + l / 2); laser.scale.y = l; laser.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n);
  }
  const up = pop(S.kuku - 0.15, t, 0.4);
  finger.visible = t >= S.kuku - 0.15; finger.position.set(3.0, mix(-3, 3.2, up), 1.6); finger.rotation.z = -0.08;
  tip.position.y = 1.55 + 0.62 * smooth(S.kuku + 0.5, S.kuku + 1.9, t);
  const season = smooth(S.musim, S.musim + 0.35, t) * (1 - smooth(S.tenang, S.tenang + 0.5, t)), s = 0.5 + 0.5 * Math.sin((t - S.musim) * 4.2);
  scene.background = WALL.clone().lerp(HOT.clone().lerp(COLD, smooth(0.2, 0.8, s)), season);
}

export function renderAt(t) {
  const busy = inStudio(t), cast = busy ? studioCast : pantaiCast;
  pantai.visible = !busy; studio.visible = busy;
  if (busy) studioAt(t); else pantaiAt(t);
  for (const name of Object.keys(models)) {
    const actor = cast[name];
    models[name].visible = shadows[name].visible = !!actor;
    if (!actor) continue;
    const mouth = mouthAt(t, name, name === 'tara' ? 'flat' : 'smile') || (name === 'tara' ? 'flat' : undefined);
    const laugh = name === 'gitu' && ((t > S.tawa && t < E.tawa) || t > E.hal + 0.15) ? Math.sin(t * 25) : 0;
    const { x, z } = actor.update(t, { mouth, shake: laugh });
    const k = busy ? SC : 1;
    shadows[name].material.color.set(busy ? '#C79C68' : '#A98C5E');
    shadows[name].position.set(x, 0.02, z); shadows[name].scale.set(1.3 * k, 0.05, 0.7 * k);
  }
  phone.visible = !busy && t >= S.foto - 0.3 && t < S.kaget + 0.02;
  frameCamera(t);
  scene.updateMatrixWorld();
  if (phone.visible) { // menempel di telapak kanan
    models.gitu.userData.bones.elbowR.children[0].localToWorld(phone.position.set(-1.05, 2.3, 0.05));
    const turn = models.gitu.rotation.y;
    phone.position.y += 0.4; phone.position.x += 0.12 * Math.sin(turn); phone.position.z += 0.12 * Math.cos(turn) + 0.12;
    phone.rotation.set(0, turn, 0); phone.scale.setScalar(pop(S.foto - 0.3, t)); phone.updateMatrixWorld();
  }
  renderer.render(scene, camera);
  g.drawImage(renderer.domElement, 0, 0);
  overlay(t);
}
export const CUES = { S, E, FLASH, TO_ANDAI, GONE, TO_STUDIO, REAL, TO_END };
