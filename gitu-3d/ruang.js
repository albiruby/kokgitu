// Ruang eksperimen garis: papan garis di atas, meja panjang untuk peserta di bawah.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { toon, mesh } from './gitu.js';

const V = (x, y, z = 0) => new THREE.Vector3(x, y, z);
const box = (parent, color, x, y, z, w, h, d, r = 0.08, line = 0.0045) =>
  mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2, h / 2, d / 2)), toon(color, line), parent, V(x, y, z));

// garis contoh sama panjang dengan B
export const LINES = { contoh: 2.5, A: 1.7, B: 2.5, C: 3.2 };

function label(parent, str, x, y, z, size, color = '#1A1519') {
  const cv = document.createElement('canvas');
  cv.width = 512; cv.height = 256;
  const g = cv.getContext('2d');
  g.font = '900 170px "Arial Rounded MT Bold", "Segoe UI Black", sans-serif';
  if (g.measureText(str).width > 480) g.font = '900 110px "Arial Rounded MT Bold", "Segoe UI Black", sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = color; g.fillText(str, 256, 134);
  const map = new THREE.CanvasTexture(cv);
  map.colorSpace = THREE.SRGBColorSpace;
  mesh(new THREE.PlaneGeometry(size * 2, size), new THREE.MeshBasicMaterial({ map, transparent: true }), parent, V(x, y, z));
}

export function buildRuang() {
  const room = new THREE.Group();
  box(room, '#F6D9B0', 0, 9, -5, 40, 30, 0.4, 0.01, 0);       // dinding
  box(room, '#E9B77E', 0, 0.35, -4.7, 40, 0.7, 0.2, 0.02);     // lis
  box(room, '#D8A56C', 0, -0.35, 12, 60, 0.6, 40, 0.01, 0);     // lantai

  // papan dengan dua kartu
  const board = new THREE.Group();
  board.position.set(0, 10.2, -3.6);
  box(board, '#2D292E', 0, 0, -0.1, 8.3, 5.0, 0.2);
  box(board, '#FDF6ED', -2.55, 0, 0.06, 2.5, 4.4, 0.1);
  box(board, '#FDF6ED', 1.35, 0, 0.06, 4.9, 4.4, 0.1);
  const bars = {};
  const bar = (name, x, color) => {
    const h = LINES[name];
    bars[name] = box(board, color, x, -1.05 + h / 2, 0.16, 0.2, h, 0.08, 0.04, 0);
  };
  bar('contoh', -2.55, '#1A1519');
  [['A', -0.2], ['B', 1.35], ['C', 2.9]].forEach(([n, x]) => { bar(n, x, '#1A1519'); label(board, n, x, -1.65, 0.16, 0.9); });
  label(board, 'contoh', -2.55, -1.65, 0.16, 0.95);
  // garis bantu setinggi garis contoh
  const guide = new THREE.Group();
  for (let i = 0; i < 15; i++) box(guide, '#FC6A01', 0.2 + i * 0.4, 0, 0, 0.24, 0.08, 0.04, 0.02, 0);
  guide.position.set(-2.55, -1.05 + LINES.contoh, 0.24);
  board.add(guide);
  room.add(board);

  // meja panjang
  const table = new THREE.Group();
  box(table, '#B9783F', 0, 1.15, 0, 11.6, 2.3, 0.9);
  box(table, '#8F5A2E', 0, 2.38, 0.05, 12, 0.2, 1.3);
  for (let i = 0; i < 6; i++) box(table, '#A86C37', -4.75 + i * 1.9, 1.15, 0.47, 1.6, 1.7, 0.08);
  table.position.z = 1.9;
  room.add(table);

  room.userData.bars = bars;
  room.userData.guide = guide;
  room.userData.board = board;
  return room;
}
