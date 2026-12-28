// Lokasi "warung di gang", disusun dari bagian modular.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { toon, mesh, ellipsoid, tube } from './gitu.js';

const V = (x, y, z = 0) => new THREE.Vector3(x, y, z);
const LINE = 0.0045; // outline latar lebih tipis daripada karakter

const box = (parent, color, x, y, z, w, h, d, r = 0.07, line = LINE) =>
  mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2, h / 2, d / 2)), toon(color, line), parent, V(x, y, z));
const ball = (parent, color, x, y, z, rx, ry = rx, rz = rx, line = LINE) =>
  ellipsoid(parent, toon(color, line), V(x, y, z), rx, ry, rz);

function sign(parent, w, h, draw) {
  const cv = document.createElement('canvas');
  cv.width = 1024; cv.height = Math.round(1024 * h / w);
  draw(cv.getContext('2d'), cv.width, cv.height);
  const map = new THREE.CanvasTexture(cv);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  return mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map }), parent);
}

function board(parent, x, y, z, w, h, draw, frame = '#2D292E') {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  box(g, frame, 0, 0, -0.08, w + 0.16, h + 0.16, 0.14);
  sign(g, w, h, draw).position.z = 0.005;
  parent.add(g);
  return g;
}

const text = (g, str, x, y, size, color) => {
  g.font = `900 ${size}px Montserrat, "Arial Rounded MT Bold", "Segoe UI Black", sans-serif`;
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = color; g.fillText(str, x, y);
};

function jar(parent, x, z, lid) {
  tube(parent, toon('#E9F4F2', LINE), V(x, 2.62, z), V(x, 3.45, z), 0.32, 0.32);
  for (const [dx, dy] of [[-0.1, 2.82], [0.12, 2.98], [-0.08, 3.16], [0.1, 3.3]]) {
    ball(parent, '#F6B25E', x + dx, dy, z + 0.27, 0.16, 0.11, 0.1, 0.003);
  }
  tube(parent, toon(lid, LINE), V(x, 3.45, z), V(x, 3.62, z), 0.35, 0.35);
}

export function buildWarung() {
  const world = new THREE.Group();

  // tanah dan teras
  box(world, '#CDB89E', 0, -0.35, -6, 60, 0.6, 40, 0.01, 0);
  for (let i = -14; i <= 12; i++) box(world, i % 2 ? '#E3D4BE' : '#DBC9B0', i * 1.5, -0.08, 0.4, 1.46, 0.12, 4.4, 0.04, 0.002);

  // dinding warung dan rak
  box(world, '#F7C65B', 2.5, 4.1, -2.4, 5.6, 8.2, 0.3);
  const goods = ['#E8533F', '#4DA3D9', '#7CBF5B', '#FDF6ED', '#C96FB5', '#FC6A01'];
  [3.7, 5.3].forEach((y, row) => {
    box(world, '#9A6235', 2.5, y, -2.0, 5.0, 0.16, 0.6);
    for (let i = 0; i < 10; i++) {
      const x = 0.3 + i * 0.49, color = goods[(i * 5 + row * 2) % goods.length];
      if ((i + row) % 3 === 0) {
        tube(world, toon(color, LINE), V(x, y + 0.08, -1.95), V(x, y + 0.82, -1.95), 0.16, 0.16);
        tube(world, toon('#FDF6ED', 0.003), V(x, y + 0.82, -1.95), V(x, y + 0.98, -1.95), 0.07, 0.07);
      } else {
        const h = 0.55 + ((i * 7 + row) % 4) * 0.12;
        box(world, color, x, y + 0.08 + h / 2, -1.95, 0.38, h, 0.32);
      }
    }
  });
  // renteng sachet yang menggantung
  for (let k = 0; k < 3; k++) {
    for (let i = 0; i < 6; i++) {
      box(world, goods[(k + i) % goods.length], 3.55 + k * 0.55, 7.45 - i * 0.34, -0.9, 0.36, 0.3, 0.07, 0.03, 0.003);
    }
  }

  // meja
  box(world, '#B9783F', 2.5, 1.25, -0.2, 4.6, 2.5, 1.4);
  box(world, '#8F5A2E', 2.5, 2.55, -0.18, 4.9, 0.18, 1.62);
  for (let i = 0; i < 4; i++) box(world, '#A86C37', 0.8 + i * 1.13, 1.2, 0.53, 0.94, 1.9, 0.08);
  jar(world, 2.75, 0.05, '#E8533F');
  jar(world, 3.6, 0.05, '#4DA3D9');

  // papan buka
  board(world, 1.3, 3.34, 0.55, 1.75, 1.18, (g, w, h) => {
    g.fillStyle = '#FDF6ED'; g.fillRect(0, 0, w, h);
    text(g, 'BUKA', w / 2, h * 0.36, 250, '#FC6A01');
    text(g, 'tiap hari', w / 2, h * 0.76, 130, '#2D292E');
  }).rotation.y = -0.18;

  // tiang, atap bergaris, papan nama
  for (const x of [-0.2, 5.1]) box(world, '#8F5A2E', x, 4.1, -1.7, 0.24, 8.2, 0.24);
  for (let i = 0; i < 9; i++) {
    const color = i % 2 ? '#FDF6ED' : '#FC6A01', x = 0.02 + i * 0.62;
    box(world, color, x, 8.5, -0.55, 0.62, 0.18, 3.0, 0.05).rotation.x = 0.2;
    ball(world, color, x, 8.12, 0.92, 0.31, 0.26, 0.08);
  }
  board(world, 1.95, 7.55, 0.8, 3.3, 0.72, (g, w, h) => {
    g.fillStyle = '#20A6AB'; g.fillRect(0, 0, w, h);
    text(g, 'WARUNG BU SARI', w / 2, h * 0.54, 96, '#FDF6ED');
  });

  // rumah-rumah di belakang
  [[-14, '#F7E3A1', '#8F5A2E', 5.5], [-8.5, '#F2A283', '#B4533B', 5], [-4.2, '#9FD3C7', '#8F5A2E', 6], [8.5, '#F7E3A1', '#B4533B', 5.5]].forEach(([x, wall, roof, h]) => {
    box(world, wall, x, h / 2, -12, 3.8, h, 2);
    const top = mesh(new THREE.ConeGeometry(3, 2, 4), toon(roof, LINE), world, V(x, h + 1, -12));
    top.rotation.y = Math.PI / 4;
    box(world, '#7A4B28', x - 0.7, 1.3, -10.95, 1, 2.6, 0.1);
    box(world, '#BDE7F0', x + 0.8, 2.6, -10.95, 1.1, 1.1, 0.1);
  });
  // pagar
  for (let i = 0; i < 44; i++) box(world, '#FDF6ED', -20 + i * 0.5, 0.95, -6.5, 0.2, 1.9, 0.12, 0.08);
  box(world, '#FDF6ED', -9.25, 1.35, -6.6, 21.6, 0.18, 0.1);

  // pohon
  tube(world, toon('#8F5A2E', LINE), V(-3.9, 0, -3.8), V(-3.9, 4.2, -3.8), 0.34, 0.24);
  for (const [x, y, z, r] of [[-3.9, 5.6, -3.8, 1.6], [-5, 4.8, -3.9, 1.1], [-2.85, 4.75, -3.6, 1.05], [-4.3, 6.7, -4.1, 1.0]]) {
    ball(world, '#6DBB63', x, y, z, r);
  }
  // awan
  for (const [x, y] of [[-6, 13], [3.5, 15], [10, 12]]) {
    for (const [dx, r] of [[0, 1.2], [1.2, 0.9], [-1.2, 0.85]]) ball(world, '#FFFFFF', x + dx, y, -20, r, r * 0.7, 0.4, 0);
  }
  return world;
}
