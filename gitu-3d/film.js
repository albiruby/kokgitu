// Layar film berisi adegan 3D sungguhan, dirender ke tekstur: kaki berjalan, kuda berlari, jalan di salju.
import * as THREE from 'three';
import { buildGitu, CAST, toon, mesh, ellipsoid } from './gitu.js';
import { box } from './toko.js';
import { Actor } from './gerak.js';
import { shadowed } from './alat.js';
import { buildKuda } from './kuda.js';

const V = (x, y = 0, z = 0) => new THREE.Vector3(x, y, z), rand = (i, k = 1) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
const STEP = 0.34, wrap = (x, w) => ((x % w) + w) % w;

/** Pejalan yang dilihat dari pinggang ke bawah; langkah ke-n mendarat tepat di detik `first + n * gap`. */
function walker(scene, look, floor) {
  const world = new THREE.Group(); scene.add(world);
  box(world, floor, 0, -0.4, 0, 400, 0.8, 14, 0.01, 0);
  const model = shadowed(buildGitu({ look: { ...CAST.bapak, shorts: look.long, ...look } }), false); world.add(model);
  const n = 200, speed = 2.0, T = 0.3 + n * STEP, actor = new Actor(model, { at: [-T * speed / 2, 0, 1.0], walks: [[0, T, T * speed / 2, 0, 1.0]] });
  return { world, update(t, first, gap) { const at = actor.update((t - first) / gap * STEP + 0.3 + 60 * STEP); return at.x; } };
}
export function buildFilm(renderer) {
  const rt = new THREE.WebGLRenderTarget(1280, 760, { type: THREE.HalfFloatType, samples: 4 }), scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(24, 1280 / 760, 2, 90);
  const lamp = new THREE.DirectionalLight('#ffffff', 0.45 * Math.PI); lamp.castShadow = true; lamp.shadow.mapSize.set(1024, 1024); lamp.shadow.radius = 5; lamp.shadow.bias = -0.0006; lamp.shadow.normalBias = 0.04;
  Object.assign(lamp.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 50 }); scene.add(new THREE.AmbientLight('#ffffff', 0.55 * Math.PI), lamp, lamp.target);

  const kota = walker(scene, { long: '#8E3B46', boots: '#5B3420' }, '#8A8496'), salju = walker(scene, { long: '#4A6FA5', boots: '#A8683C' }, '#F4F8FB');
  const houses = Array.from({ length: 9 }, (_, i) => { const h = new THREE.Group(), tall = 6 + 3 * rand(i); box(h, ['#4E5F8C', '#5C4F82', '#466B8C'][i % 3], 0, tall / 2, -4.2, 2.7, tall, 1.4, 0.05); for (let q = 0; q < 2; q++) for (let r = 0; r < 3; r++) box(h, rand(i * 7 + q, r) > 0.4 ? '#FFDF7E' : '#39456B', -0.6 + q * 1.2, 1.5 + r * 1.55, -3.48, 0.62, 0.85, 0.08, 0.03); kota.world.add(h); return h; });
  const lines = Array.from({ length: 16 }, () => box(kota.world, '#6F697C', 0, 0.01, 0, 0.07, 0.03, 13, 0.01, 0)); box(kota.world, '#B7B0BE', 0, 0.12, -3.0, 400, 0.24, 0.5, 0.04);
  const pines = Array.from({ length: 8 }, (_, i) => { const p = new THREE.Group(), s = 0.8 + 0.5 * rand(i, 4); mesh(new THREE.CylinderGeometry(0.2, 0.24, 1, 16), toon('#7A4B28'), p, V(0, 0.5)); for (let k = 0; k < 3; k++) { mesh(new THREE.ConeGeometry(1.35 - k * 0.32, 1.7, 24), toon('#3E8F6B'), p, V(0, 1.6 + k * 0.95)); mesh(new THREE.ConeGeometry(0.75 - k * 0.2, 0.75, 24), toon('#FFFFFF', 0), p, V(0, 2.12 + k * 0.95)); } p.scale.setScalar(s); p.position.z = -4 - 1.5 * rand(i, 2); salju.world.add(p); return p; });
  const flakes = Array.from({ length: 46 }, (_, i) => ellipsoid(salju.world, toon('#FFFFFF', 0), V(0), 0.045 + 0.04 * rand(i), 0.045 + 0.04 * rand(i), 0.045));

  const padang = new THREE.Group(), kuda = shadowed(buildKuda(), false); scene.add(padang); padang.add(kuda); box(padang, '#D9A55C', 0, -0.4, 0, 60, 0.8, 24, 0.01, 0);
  mesh(new THREE.SphereGeometry(1.5, 40, 30), new THREE.MeshBasicMaterial({ color: '#FFF1C2' }), padang, V(4.4, 5.9, -16));
  const hills = Array.from({ length: 5 }, (_, i) => ellipsoid(padang, toon(i % 2 ? '#C98A4B' : '#B9783F'), V(0, -0.6, -11 - i % 2 * 2), 4.6, 2.2 + 1.2 * rand(i), 2));
  const tufts = Array.from({ length: 14 }, (_, i) => { const s = new THREE.Group(); for (const [x, a, h] of [[-0.14, 0.4, 0.55], [0, 0, 0.8], [0.14, -0.4, 0.6]]) { const b = mesh(new THREE.ConeGeometry(0.1, h, 8), toon('#8FA04A', 0.004), s, V(x, h / 2 - 0.05)); b.rotation.z = a; } s.position.z = i % 3 ? -1.6 - 2.5 * rand(i, 3) : 1.7; padang.add(s); return s; });
  const dust = Array.from({ length: 10 }, () => ellipsoid(padang, toon('#EFCF97', 0.004), V(0), 1, 1, 1));
  shadowed(kota.world); shadowed(salju.world); [houses, pines].flat().forEach((o) => shadowed(o)); shadowed(padang); shadowed(kuda, false); flakes.forEach((f) => { f.castShadow = false; });

  const NIGHT = new THREE.Color('#2F3D66'), SNOW = new THREE.Color('#BFE0F2'), DUSK = new THREE.Color('#F9D293');
  /** mode: kaki | kuda | salju; first = detik langkah pertama, gap = jarak langkah (kuda: lama satu putaran). */
  function render(mode, t, first, gap) {
    kota.world.visible = mode === 'kaki'; salju.world.visible = mode === 'salju'; padang.visible = mode === 'kuda'; let x = 0;
    if (mode === 'kaki') { x = kota.update(t, first, gap); scene.background = NIGHT;
      houses.forEach((h, i) => { h.position.x = x - 12.6 + wrap(i * 2.8 - x + 200 * 25.2, 25.2); }); lines.forEach((l, i) => { l.position.x = x - 12 + wrap(i * 1.5 - x + 2400, 24); }); }
    if (mode === 'salju') { x = salju.update(t, first, gap); scene.background = SNOW;
      pines.forEach((p, i) => { p.position.x = x - 13 + wrap(i * 3.25 - x + 2600, 26); }); flakes.forEach((f, i) => f.position.set(x - 4.5 + wrap(rand(i) * 9 + 0.3 * Math.sin(t + i) - x, 9), wrap(rand(i, 2) * 5 - t * (0.7 + 0.5 * rand(i, 3)), 5), -2 + 4.2 * rand(i, 5))); }
    if (mode === 'kuda') { const p = (t - first) / gap, run = p * gap * 7.4; scene.background = DUSK; kuda.userData.gallop(p);
      tufts.forEach((s, i) => { s.position.x = 10 - wrap(i * 1.45 + run, 20.3); }); hills.forEach((h, i) => { h.position.x = 14 - wrap(i * 5.6 + run * 0.12, 28); });
      dust.forEach((d, i) => { const u = wrap(p * 2 + i / 10, 1), k = Math.sin(Math.PI * Math.min(1, u * 1.15)) * (0.16 + 0.14 * rand(i)); d.visible = k > 0.02; d.scale.multiplyScalar(0).addScalar(Math.max(0.01, k)); d.position.set(-1.3 - 3.2 * u, 0.15 + 0.7 * u * rand(i, 2), -0.5 + rand(i, 3)); }); }
    const legs = mode !== 'kuda'; lamp.position.set(x - 5, 13, 11); lamp.target.position.set(x, 1, 0);
    camera.position.set(x + (legs ? 0.2 : 0.25), legs ? 1.35 : 3.1, legs ? 7.6 : 16.2); camera.lookAt(x + (legs ? 0.2 : 0.25), legs ? 1.22 : 2.62, 0);
    const old = renderer.getRenderTarget(); renderer.setRenderTarget(rt); renderer.render(scene, camera); renderer.setRenderTarget(old);
  }
  /** Bidang gambar untuk ditempel di depan sebuah papan. */
  const screen = (parent, w, h, glow = 1) => mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: rt.texture, color: new THREE.Color().setScalar(glow) }), parent, V(0, 0, 0.03));
  return { render, screen };
}
