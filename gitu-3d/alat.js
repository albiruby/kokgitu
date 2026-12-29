// Alat bersama untuk episode: urutan suara, mulut, kamera, teks, dan transisi.
import * as THREE from 'three';
import { merek as pita } from './merek.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { clamp, mix, pop, smooth } from './gerak.js';
import { mesh, toon } from './gitu.js';

export const W = 1080, H = 1920, FPS = 30, RATE = 48000;

// ---------- suara ----------
/** phrases: [kunci, siapa, dari, sampai, jeda sebelum]. Hasil: awal (S) dan akhir (E) tiap kalimat di video. */
export function timeline(phrases, tail = 1.6) {
  const S = {}, E = {};
  let clock = 0;
  for (const [key, , from, to, gap] of phrases) { S[key] = clock + gap; clock = E[key] = S[key] + to - from; }
  return { S, E, DURATION: Math.ceil((clock + tail) * FPS) / FPS };
}

/** url null = belum ada rekaman, hanya bunyi efek. silent: kunci yang berisi napas atau tawa. beeps: [detik, frekuensi, lama], atau [detik, frekuensi, lama, frekuensi akhir] untuk desis. */
export async function mixVoice(url, phrases, { S, E, DURATION }, silent, beeps = []) {
  const ctx = new OfflineAudioContext(1, Math.round(RATE * DURATION), RATE);
  const buffer = url && await ctx.decodeAudioData(await (await fetch(url)).arrayBuffer());
  const fade = (at, end, level, ease) => {
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, at); gain.gain.linearRampToValueAtTime(level, at + ease);
    gain.gain.setValueAtTime(level, end - ease); gain.gain.linearRampToValueAtTime(0, end);
    gain.connect(ctx.destination);
    return gain;
  };
  for (const [key, , from, to] of url ? phrases : []) {
    // ratakan kerasnya tiap kalimat, tapi yang pelan tetap terdengar sedikit lebih pelan
    const part = buffer.getChannelData(0).subarray(Math.round(from * RATE), Math.round(to * RATE));
    let peak = 0, sum = 0;
    for (const v of part) { peak = Math.max(peak, Math.abs(v)); sum += v * v; }
    const rms = Math.sqrt(sum / part.length);
    const level = silent.has(key) ? 0.5 / peak : Math.min(0.92 / peak, 0.15 * (rms / 0.15) ** 0.3 / rms);
    const node = ctx.createBufferSource();
    node.buffer = buffer; node.connect(fade(S[key], E[key], level, 0.015)); node.start(S[key], from, to - from);
  }
  const hiss = beeps.some((b) => b[3]) && ctx.createBuffer(1, RATE, RATE); // desis untuk seruput, kunyahan, dan embusan
  if (hiss) { const d = hiss.getChannelData(0); let v = 1; for (let i = 0; i < d.length; i++) { v = (v * 16807) % 2147483647; d[i] = v / 1073741824 - 1; } }
  for (const [at, freq, len, noise] of beeps) {
    if (noise) { // [detik, frekuensi, lama, frekuensi akhir]
      const src = ctx.createBufferSource(), band = ctx.createBiquadFilter(); src.buffer = hiss; src.loop = true;
      band.type = 'bandpass'; band.Q.value = 1.6; band.frequency.setValueAtTime(freq, at); band.frequency.linearRampToValueAtTime(noise, at + len);
      src.connect(band); band.connect(fade(at, at + len, 0.5, Math.min(0.06, len / 3))); src.start(at); src.stop(at + len); continue;
    }
    const tone = ctx.createOscillator();
    tone.type = 'triangle'; tone.frequency.value = freq;
    tone.connect(fade(at, at + len, 0.32, 0.006)); tone.start(at); tone.stop(at + len);
  }
  return (await ctx.startRendering()).getChannelData(0);
}

/** Bentuk mulut dari kerasnya suara tiap 1/15 detik, supaya tidak berkedip. */
export function mouths(voice, phrases, { S, E, DURATION }, silent) {
  const BEAT = 15, loud = Array.from({ length: Math.ceil(DURATION * BEAT) }, (_, i) => {
    const a = Math.round(i / BEAT * RATE), b = a + RATE / BEAT;
    let sum = 0;
    for (let k = a; k < b; k++) sum += (voice[k] || 0) ** 2;
    return Math.sqrt(sum / (b - a));
  });
  const loudest = [...loud].sort((a, b) => a - b)[Math.floor(loud.length * 0.97)];
  return (t, who, rest) => {
    if (!phrases.some(([key, name]) => name === who && !silent.has(key) && t >= S[key] && t < E[key])) return undefined;
    const level = loud[Math.floor(t * BEAT)] / loudest;
    return level < 0.1 ? rest : level < 0.4 ? 'half' : 'open';
  };
}

// ---------- panggung: bayangan lembut, ambient occlusion, bloom ----------
/** Hasil: { scene, camera, renderer, draw }. Yang menyala (bloom) hanya warna yang lebih terang dari putih. */
export function buildStage() {
  const renderer = new THREE.WebGLRenderer({ preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.setSize(W, H);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.VSMShadowMap;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(30, W / H, 5, 120);
  const lamp = new THREE.DirectionalLight('#ffffff', 0.45 * Math.PI);
  lamp.position.set(-6, 15, 13); lamp.castShadow = true;
  lamp.shadow.mapSize.set(2048, 2048); lamp.shadow.radius = 7; lamp.shadow.blurSamples = 20; lamp.shadow.bias = -0.0006; lamp.shadow.normalBias = 0.04;
  Object.assign(lamp.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 1, far: 55 });
  scene.add(new THREE.AmbientLight('#ffffff', 0.55 * Math.PI), lamp);

  const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: 4 }));
  const ao = new GTAOPass(scene, camera, W, H, undefined, { radius: 0.7, distanceExponent: 1.2, thickness: 1, scale: 1.1, samples: 16, screenSpaceRadius: false }, { lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 8, rings: 2, samples: 16 });
  ao.blendIntensity = 0.55;
  ao._overrideVisibility = () => scene.traverse((o) => { // outline, wajah, dan sinar tidak ikut menghasilkan bayangan sudut
    if (o.isMesh && o.visible && (o.material.transparent || o.material.isShaderMaterial)) { o.visible = false; ao._visibilityCache.push(o); }
  });
  composer.addPass(new RenderPass(scene, camera));
  composer.addPass(ao);
  composer.addPass(new UnrealBloomPass(new THREE.Vector2(W, H), 0.32, 0.45, 1.02));
  composer.addPass(new OutputPass());
  return { scene, camera, renderer, draw: () => composer.render(0) };
}
/** Latar menerima dan memberi bayangan; pemeran hanya memberi, supaya wajahnya tetap bersih. */
export function shadowed(root, receive = true) {
  root.traverse((o) => { if (o.isMesh && o.material.isMeshToonMaterial) { o.castShadow = true; o.receiveShadow = receive; } });
  return root;
}

// ---------- kamera ----------
/** shots: [detik, x, y, tinggi yang terlihat]; baris ['potong', detik] = pindah gambar tanpa gerakan. */
export function frameCamera(camera, shots, t) {
  let i = 0;
  shots.forEach((s, n) => { if (s[0] === 'potong' && t >= s[1]) i = n + 1; });
  while (shots[i + 1] && shots[i + 1][0] !== 'potong' && t >= shots[i + 1][0]) i++;
  const a = shots[i], next = shots[i + 1], b = next && next[0] !== 'potong' ? next : a, k = b === a ? 0 : smooth(a[0], b[0], t);
  const [x, y, h] = [1, 2, 3].map((n) => mix(a[n], b[n], k)), dist = h / 2 / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  camera.position.set(x, y + dist * 0.05, dist);
  camera.lookAt(x, y, 0);
}

// ---------- teks (2D di atas render) ----------
for (const weight of ['700', '900']) {
  const face = new FontFace('Montserrat', `url(https://cdn.jsdelivr.net/npm/@fontsource/montserrat@5/files/montserrat-latin-${weight}-normal.woff2)`, { weight });
  document.fonts.add(await face.load());
}
export const FONT = 'Montserrat, sans-serif', INK = '#1A1519', RED = '#E8533F', ORANGE = '#FC6A01', TEAL = '#20A6AB', GREEN = '#3E9B4F';
export const canvas = document.createElement('canvas');
canvas.width = W; canvas.height = H;
export const g = canvas.getContext('2d');
/** polos = true: gambar 3D saja, tanpa tulisan 2D dan transisi. Dipakai saat adegan episode lain diputar di dalam teaser. */
export const mode = { polos: false };

export function words(line, x, y, size) { // bagian di antara *...* berwarna oranye
  g.font = `900 ${size}px ${FONT}`;
  g.textAlign = 'left'; g.textBaseline = 'middle';
  const parts = line.split('*');
  let cursor = x - g.measureText(parts.join('')).width / 2;
  parts.forEach((part, i) => {
    g.fillStyle = i % 2 ? ORANGE : INK;
    g.fillText(part, cursor, y);
    cursor += g.measureText(part).width;
  });
}

export function card(lines, y, scale, size = 52) {
  if (scale <= 0 || mode.polos) return;
  g.save();
  g.translate(W / 2, y); g.scale(scale, scale);
  const wide = () => { g.font = `900 ${size}px ${FONT}`; return Math.max(...lines.map((l) => g.measureText(l.replaceAll('*', '')).width)) + 90; };
  if (wide() > 970) size *= 880 / (wide() - 90); // selalu ada jarak dari tepi layar
  const w = wide(), h = lines.length * size * 1.3 + 46;
  g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 40);
  g.fillStyle = '#FFFFFF'; g.fill();
  g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
  lines.forEach((l, i) => words(l, 0, (i - (lines.length - 1) / 2) * size * 1.3 + 3, size));
  g.restore();
}

export function stamp(str, x, y, size, scale, color, angle = -0.06) {
  if (scale <= 0 || mode.polos) return;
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

export function note(lines, x, y, k, color = '#5A4632') {
  if (k <= 0 || mode.polos) return;
  g.globalAlpha = k; g.font = `700 26px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = color; lines.forEach((l, i) => g.fillText(l, x, y + i * 34)); g.globalAlpha = 1;
}

// ---------- stempel penutup ----------
const V2 = (x, y) => new THREE.Vector2(x, y);
/** Kertas bulat muncul, stempel 3D menghantamnya, lalu terangkat dan meninggalkan logo. Menempel pada kamera.
 *  update(t, at): at = kertas muncul; stempel mengenai kertas di at + CAP. */
export const CAP = 0.78;
export async function buildCap(scene, camera, { y = 2.9, size = 3.85 } = {}) {
  const root = new THREE.Group(), spot = new THREE.Group(), tool = new THREE.Group(), r = size / 2;
  scene.add(root); root.add(spot); spot.position.set(0, y, -20);
  mesh(new THREE.CylinderGeometry(r, r, 0.1, 96).rotateX(Math.PI / 2), toon('#FFF4EA', 0), spot);
  mesh(new THREE.CircleGeometry(r + 0.04, 96), new THREE.MeshBasicMaterial({ color: INK }), spot, new THREE.Vector3(0, 0, -0.06)); // garis tepi
  const map = await new THREE.TextureLoader().loadAsync('logo.png');
  map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8;
  const flat = (radius, z, opt) => mesh(new THREE.CircleGeometry(radius, 96), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, ...opt }), spot, new THREE.Vector3(0, 0, z));
  const ink = flat(r, 0.06, { map }), shade = flat(r * 0.98, 0.07, { color: '#1A1519' });
  // alat stempel: karet, piringan kayu, leher, dan gagang bulat; muka karet di z = 0, gagang ke arah kamera
  const lathe = (color, pts) => mesh(new THREE.LatheGeometry(pts.map(([a, b]) => V2(a, b)), 64).rotateX(Math.PI / 2), toon(color, 0.006), tool);
  lathe(TEAL, [[0, 0], [r * 0.97, 0], [r * 0.97, 0.22], [0, 0.22]]);
  lathe('#C98A4B', [[0, 0.22], [r, 0.22], [r * 1.02, 0.3], [r * 1.02, 0.52], [r * 0.96, 0.62], [0.8, 0.74], [0.48, 0.98], [0.36, 1.6], [0.38, 2.3], [0, 2.3]]);
  lathe(ORANGE, [[0, 2.25], [0.5, 2.25], [0.5, 2.5], [0, 2.5]]);
  lathe('#A8662F', Array.from({ length: 25 }, (_, i) => { const a = -1.1 + (Math.PI / 2 + 1.1) * i / 24; return [Math.max(0, 0.84 * Math.cos(a)), 3.2 + 0.82 * Math.sin(a)]; }));
  spot.add(tool);
  const FAR = [2.6, -9.5, 4.5, 1.2], HOVER = [0.35, -1.5, 2.0, 0.95], BACK = [0.5, -2.3, 2.7, 1.12], DOWN = [0, 0, 0.06, 0];
  const move = (a, b, k) => a.map((v, i) => mix(v, b[i], k));
  return (t, at) => {
    const u = t - at, after = u - CAP;
    root.visible = u >= 0;
    if (!root.visible) return;
    root.position.copy(camera.position); root.quaternion.copy(camera.quaternion);
    const jolt = after > 0 ? Math.exp(-9 * after) * Math.cos(30 * after) : 0;
    spot.scale.setScalar(Math.max(0.01, pop(at, t, 0.28)) * (1 - 0.07 * jolt)); spot.rotation.z = -0.03 * jolt;
    let p = move(FAR, HOVER, smooth(0.12, 0.46, u));
    p = move(p, BACK, smooth(0.44, 0.63, u)); // ancang-ancang
    p = move(p, DOWN, clamp((u - 0.63) / (CAP - 0.63)) ** 2);
    p = move(p, FAR, smooth(CAP + 0.16, CAP + 0.62, u));
    tool.position.set(p[0], p[1], p[2]); tool.rotation.set(p[3], p[3] * 0.4, 0); // gagang condong ke bawah supaya terlihat
    tool.scale.set(1, 1, 1 - 0.16 * Math.max(0, jolt)); // tertekan saat menghantam
    tool.visible = u > 0.12 && u < CAP + 0.62;
    ink.visible = after >= 0;
    const near = tool.visible ? clamp(1 - p[2] / 2.4) : 0;
    shade.material.opacity = 0.32 * near; shade.position.x = -0.05 * p[0]; shade.scale.setScalar(mix(0.7, 1, near)); shade.visible = near > 0.01;
  };
}
/** Garis hentakan di sekeliling cap, sesaat setelah stempel mengenai kertas. */
export function capLines(t, at, x, y, r) {
  const u = (t - at - CAP) / 0.34;
  if (u < 0 || u > 1 || mode.polos) return;
  g.save(); g.translate(x, y); g.lineCap = 'round'; g.lineWidth = 14 * (1 - u); g.strokeStyle = INK;
  for (let i = 0; i < 14; i++) {
    const a = i * Math.PI / 7 + 0.2, from = r + 26 + 70 * smooth(0.1, 1, u), to = r + 40 + 90 * Math.sqrt(u);
    g.beginPath(); g.moveTo(Math.cos(a) * from, Math.sin(a) * from); g.lineTo(Math.cos(a) * to, Math.sin(a) * to); g.stroke();
  }
  g.restore();
}

/** Tulisan merek (pita UNPACK) berpusat di (x, y). */
export const merek = (x, y, lebar, scale) => pita(g, x, y, lebar, scale);

export const show = (a, b, t) => (t < a || t >= b + 0.15 ? 0 : t < b ? pop(a, t) : 1 - smooth(b, b + 0.15, t)); // muncul lalu mengecil

export function wipe(at, t) { // transisi Mode Bongkar: lingkaran oranye menutup lalu membuka
  const d = 0.3, far = Math.hypot(W, H) / 2;
  if (t < at - d || t > at + d || mode.polos) return;
  g.fillStyle = ORANGE; g.beginPath();
  if (t < at) g.arc(W / 2, H / 2, far * smooth(at - d, at - 0.03, t), 0, Math.PI * 2);
  else { g.rect(0, 0, W, H); g.arc(W / 2, H / 2, Math.max(0.01, far * smooth(at + 0.03, at + d, t)), 0, Math.PI * 2, true); }
  g.fill();
}
