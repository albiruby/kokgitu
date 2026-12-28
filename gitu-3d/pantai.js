// Set episode Bulan: pantai malam dan studio Bumi-Bulan-Matahari mainan.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { toon, mesh, ellipsoid, tube, limb } from './gitu.js';

const V = (x, y, z = 0) => new THREE.Vector3(x, y, z);
const LINE = 0.0045;
const box = (parent, color, x, y, z, w, h, d, r = 0.07, line = LINE) =>
  mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2, h / 2, d / 2)), toon(color, line), parent, V(x, y, z));
const ball = (parent, color, x, y, z, rx, ry = rx, rz = rx, line = LINE) => ellipsoid(parent, toon(color, line), V(x, y, z), rx, ry, rz);
const glow = (color, opacity) => new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false });
const rand = (i, k) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };

export function buildMoon(r, line = LINE) {
  const g = new THREE.Group();
  ball(g, '#FFF3C4', 0, 0, 0, r, r, r, line);
  for (const [x, y, s] of [[-0.4, 0.35, 0.22], [0.3, 0.5, 0.13], [0.35, -0.2, 0.25], [-0.25, -0.45, 0.16], [-0.62, -0.1, 0.1]]) {
    const z = Math.sqrt(1 - x * x - y * y), spot = ball(g, '#E5D08E', x * r, y * r, z * r, s * r, s * r, 0.04 * r, 0);
    spot.quaternion.setFromUnitVectors(V(0, 0, 1), V(x, y, z));
  }
  return g;
}

export function buildPhone() {
  const g = new THREE.Group();
  box(g, '#2D292E', 0, 0, 0, 0.62, 1.12, 0.12, 0.1);
  const screen = mesh(new THREE.PlaneGeometry(0.52, 0.98), new THREE.MeshBasicMaterial({ color: '#BDE7F0' }), g, V(0, 0, -0.065));
  screen.rotation.y = Math.PI;
  ball(g, '#6B6570', -0.17, 0.38, 0.06, 0.08, 0.08, 0.03, 0.002);
  return g;
}

export function buildPantai() {
  const world = new THREE.Group();
  box(world, '#EBCB94', 0, -0.4, 4, 60, 0.8, 24, 0.01, 0);
  box(world, '#D9B57C', 0, -0.35, -8.2, 60, 0.6, 1.6, 0.2, 0);
  const sea = box(world, '#2F6FA8', 0, -0.6, -49, 140, 0.9, 80, 0.01, 0);
  const waves = [], shine = [];
  for (let i = 0; i < 26; i++) {
    const z = -10 - i * 2.1;
    waves.push(ball(world, i % 3 ? '#4B8CC2' : '#9CCBE6', (rand(i, 1) - 0.5) * 34, -0.12, z, 1.6 + rand(i, 2) * 2, 0.05, 0.16, 0));
  }
  const foam = ball(world, '#F4FAFC', 0, -0.1, -9.2, 34, 0.09, 0.32, 0);
  const moon = new THREE.Group();
  moon.position.set(4.3, 10.7, -20);
  const halos = [[3.7, 0.10], [2.95, 0.16]].map(([r, o]) => mesh(new THREE.CircleGeometry(r, 48), glow('#FFF3C4', o), moon, V(0, 0, -3)));
  moon.add(buildMoon(2.05));
  world.add(moon);
  for (let i = 0; i < 14; i++) shine.push(mesh(new THREE.SphereGeometry(1, 20, 8).scale(1.5 - 0.05 * i, 0.04, 0.22), glow('#FFF3C4', 0.6), world, V(5.2 + (rand(i, 5) - 0.5) * 1.1, 0, -11 - i * 2.8)));

  const cloud = new THREE.Group(); // awan yang menutupi Bulan
  for (const [x, y, r] of [[0, 0, 3.2], [3.1, -0.6, 2.4], [-3.1, -0.5, 2.5], [1.5, 1.1, 2.2], [-1.6, 1.0, 2.0]]) ball(cloud, '#7C86A6', x, y, 0, r, r * 0.8, 1, 0);
  world.add(cloud);

  const stars = [];
  for (let i = 0; i < 210; i++) {
    const s = mesh(new THREE.SphereGeometry(1, 8, 6), new THREE.MeshBasicMaterial({ color: i % 5 ? '#FFFFFF' : '#FFE7A3' }), world, V((rand(i, 7) - 0.5) * 32, 9 + rand(i, 8) * 27, -45));
    s.userData = { size: 0.07 + rand(i, 9) ** 3 * 0.16, few: i % 11 === 0, at: rand(i, 3), phase: rand(i, 4) * 6 };
    stars.push(s);
  }

  // batang kayu tempat Tara duduk
  tube(world, toon('#8F5A2E', LINE), V(-4.9, 0.62, 0.75), V(-0.9, 0.62, 0.6), 0.62, 0.6);
  tube(world, toon('#D9A86C', LINE), V(-0.9, 0.62, 0.6), V(-0.82, 0.62, 0.6), 0.6, 0.55);
  // pohon kelapa
  const knots = [V(-5.6, 0, -4), V(-5.5, 2.6, -4), V(-5.1, 5.2, -4), V(-4.4, 7.6, -4), V(-3.6, 9.6, -4)];
  for (let i = 0; i < 4; i++) limb(world, toon(i % 2 ? '#8F5A2E' : '#A86C37', LINE), knots[i], knots[i + 1], 0.42 - i * 0.04, 0.38 - i * 0.04);
  const leaves = new THREE.Group();
  leaves.position.copy(knots[4]);
  for (const a of [-0.5, 0.25, 0.95, 2.2, 2.9, 3.7]) {
    const c = new THREE.CatmullRomCurve3([V(0, 0), V(Math.cos(a) * 1.6, Math.sin(a) * 1.3 + 0.7), V(Math.cos(a) * 3.1, Math.sin(a) * 1.5 - 0.5)]);
    const n = 9, pts = c.getPoints(n);
    for (let i = 0; i < n; i++) limb(leaves, toon('#4E9A57', 0.003), pts[i], pts[i + 1], 0.38 * Math.sin(Math.PI * (i + 0.6) / (n + 1)), 0.38 * Math.sin(Math.PI * (i + 1.6) / (n + 1.2)) + 0.01).scale.z = 0.4;
  }
  for (const [x, y] of [[-0.3, -0.35], [0.35, -0.4]]) ball(leaves, '#7A4B28', x, y, 0.3, 0.36);
  world.add(leaves);
  world.userData = { moon, halos, shine, cloud, stars, waves, foam, sea, leaves };
  return world;
}

export function earthTexture() {
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 512;
  const g = cv.getContext('2d');
  g.fillStyle = '#4DA3D9'; g.fillRect(0, 0, 1024, 512);
  g.fillStyle = '#7CBF5B';
  const blob = (list) => list.forEach(([x, y, a, b, r = 0]) => { for (const d of [-1024, 0, 1024]) { g.beginPath(); g.ellipse(x + d, y, a, b, r, 0, 7); g.fill(); } });
  blob([[200, 150, 90, 55, 0.2], [250, 215, 30, 40, 0.6], [305, 320, 52, 88, 0.15], [545, 150, 60, 34], [560, 270, 62, 78], [590, 330, 34, 60, 0.2], [720, 150, 150, 62, 0.05], [700, 225, 32, 44], [790, 215, 50, 32, 0.5], [815, 285, 34, 11, 0.3], [858, 276, 20, 18], [905, 290, 30, 13], [890, 360, 56, 34]]);
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, 1024, 36); g.fillRect(0, 470, 1024, 42);
  const map = new THREE.CanvasTexture(cv);
  map.colorSpace = THREE.SRGBColorSpace;
  return map;
}

export const EARTH = [-0.5, 8.2], R = 1.45;
export function buildStudio() {
  const world = new THREE.Group();
  box(world, '#EDC48F', 0, -0.4, 0, 60, 0.8, 16, 0.01, 0);
  const toys = new THREE.Group(); // diangkat keluar layar saat Gitu close-up
  world.add(toys);
  const tilt = new THREE.Group();
  tilt.position.set(...EARTH, 0);
  const base = toon('#FFFFFF', LINE), skin = base.clone();
  skin.map = earthTexture(); skin.userData = { line: LINE * 6.5 };
  const globe = mesh(new THREE.SphereGeometry(R, 48, 32), skin, tilt);
  const stick = tube(tilt, toon('#FC6A01', LINE), V(0, -R - 0.75), V(0, R + 0.75), 0.09, 0.09);
  for (const s of [-1, 1]) ball(tilt, '#FC6A01', 0, s * (R + 0.8), 0, 0.2);
  toys.add(tilt);
  const ocean = mesh(new THREE.SphereGeometry(R, 48, 32), new THREE.MeshBasicMaterial({ color: '#2E8FD0', transparent: true, opacity: 0.45, depthWrite: false }), toys, V(...EARTH));
  const moon = buildMoon(0.72);
  toys.add(moon);
  const sun = new THREE.Group();
  ball(sun, '#FFC83D', 0, 0, 0, 1.5);
  const rays = new THREE.Group();
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6, ray = mesh(new THREE.ConeGeometry(0.24, 0.62, 16), toon('#FC9A1F', LINE), rays, V(Math.cos(a) * 1.95, Math.sin(a) * 1.95));
    ray.rotation.z = a - Math.PI / 2;
  }
  sun.add(rays); sun.position.set(-4.1, 6.4, -0.5);
  toys.add(sun);
  const dots = Array.from({ length: 10 }, () => mesh(new THREE.SphereGeometry(0.11, 12, 8), new THREE.MeshBasicMaterial({ color: '#FC6A01' }), toys));
  const laser = mesh(new THREE.CylinderGeometry(0.06, 0.06, 1, 10), new THREE.MeshBasicMaterial({ color: '#E8533F' }), toys);
  // jari raksasa dengan kuku yang tumbuh
  const finger = new THREE.Group();
  limb(finger, toon('#FEC79B', 0.006), V(0, -4), V(0, 1.6), 0.95, 0.82);
  const tip = ellipsoid(finger, toon('#FFFFFF', LINE), V(0, 1.75, 0.68), 0.55, 0.8, 0.2);
  ellipsoid(finger, toon('#F9B7A2', LINE), V(0, 1.5, 0.74), 0.57, 0.82, 0.2);
  world.add(finger);
  world.userData = { toys, tilt, globe, stick, ocean, moon, sun, rays, dots, laser, finger, tip };
  return world;
}
