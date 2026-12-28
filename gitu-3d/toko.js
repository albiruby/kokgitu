// Set episode Barcode: kasir minimarket dan studio berisi permen karet, barcode, dan komputer raksasa.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { toon, mesh, tube } from './gitu.js';
import { FONT, INK, ORANGE, RED, TEAL, GREEN } from './alat.js';

const V = (x, y, z = 0) => new THREE.Vector3(x, y, z), LINE = 0.0045, PINK = '#F06FA0';
export const box = (parent, color, x, y, z, w, h, d, r = 0.07, line = LINE) =>
  mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2, h / 2, d / 2)), toon(color, line), parent, V(x, y, z));

/** Papan 3D dengan gambar kanvas. draw(c, w, h, state) dipanggil ulang hanya saat state berubah. */
export function board(parent, w, h, px, draw, { frame = '#FFFFFF', depth = 0.3, edge = 0.16, glow = 1 } = {}) {
  const group = new THREE.Group(), cv = document.createElement('canvas');
  cv.width = px; cv.height = Math.round(px * h / w);
  const c = cv.getContext('2d'), map = new THREE.CanvasTexture(cv);
  map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8;
  box(group, frame, 0, 0, -depth / 2, w + edge, h + edge, depth, 0.14);
  mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, color: new THREE.Color().setScalar(glow) }), group, V(0, 0, 0.01));
  let last;
  group.userData.draw = (state = {}) => {
    const key = JSON.stringify(state);
    if (key === last) return;
    last = key; c.clearRect(0, 0, cv.width, cv.height); draw(c, cv.width, cv.height, state); map.needsUpdate = true;
  };
  group.userData.draw();
  parent.add(group);
  return group;
}
export const text = (c, str, x, y, size, color = INK, align = 'center', weight = 900) => {
  c.font = `${weight} ${size}px ${FONT}`; c.textAlign = align; c.textBaseline = 'middle'; c.fillStyle = color; c.fillText(str, x, y);
};

// ---------- barcode EAN-13 ----------
const L = ['0001101', '0011001', '0010011', '0111101', '0100011', '0110001', '0101111', '0111011', '0110111', '0001011'];
const PARITY = ['LLLLLL', 'LLGLGG', 'LLGGLG', 'LLGGGL', 'LGLLGG', 'LGGLLG', 'LGGGLL', 'LGLGLG', 'LGLGGL', 'LGGLGL'];
const flip = (s) => [...s].map((b) => 1 - b).join('');
const code = (n) => { // 12 angka + angka pemeriksa
  const d = String(n);
  return d + (10 - [...d].reduce((sum, x, i) => sum + x * (i % 2 ? 3 : 1), 0) % 10) % 10;
};
export const NUMBER = code(899000000000); // contoh, bukan milik produk tertentu
function modules(num) {
  const left = [...num.slice(1, 7)].map((d, i) => (PARITY[num[0]][i] === 'L' ? L[d] : [...flip(L[d])].reverse().join('')));
  return `101${left.join('')}01010${[...num.slice(7)].map((d) => flip(L[d])).join('')}101`;
}
function drawCode(c, x, y, unit, height, digits = 0) { // digits = ukuran angka
  const bits = modules(NUMBER);
  c.fillStyle = INK;
  [...bits].forEach((b, i) => {
    const guard = i < 3 || (i > 44 && i < 50) || i > 91;
    if (b === '1') c.fillRect(x + i * unit, y, unit + 0.5, height + (guard && digits ? digits * 0.55 : 0));
  });
  if (!digits) return;
  const row = y + height + digits * 0.62;
  [...NUMBER].forEach((d, i) => text(c, d, x + (i === 0 ? -8 : i < 7 ? 3 + (i - 0.5) * 7 : 50 + (i - 6.5) * 7) * unit, row, digits));
}

// ---------- kasir ----------
export function buildScanner() {
  const s = new THREE.Group(); // moncong ke +x
  box(s, '#2D292E', 0.1, 0.1, 0, 0.85, 0.4, 0.44, 0.14);
  mesh(new THREE.BoxGeometry(0.08, 0.26, 0.34), new THREE.MeshBasicMaterial({ color: new THREE.Color('#FF3B30').multiplyScalar(2.5) }), s, V(0.53, 0.1, 0));
  tube(s, toon('#4A4750', LINE), V(-0.12, 0, 0), V(-0.28, -0.62, 0), 0.15, 0.13);
  return s;
}
export function buildGum() {
  const s = new THREE.Group();
  box(s, PINK, 0, 0, 0, 0.95, 0.3, 0.5, 0.06);
  box(s, '#FFFFFF', 0.12, 0, 0, 0.3, 0.31, 0.51, 0.03, 0);
  return s;
}

/** Ubin lantai: tiap ubin sedikit beda warna, dengan bintik halus dan nat. */
function tiles() {
  const cv = document.createElement('canvas'), n = [20, 15], s = 128;
  cv.width = n[0] * s; cv.height = n[1] * s;
  const c = cv.getContext('2d'), rand = (i) => { const v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
  c.fillStyle = '#B7C4C2'; c.fillRect(0, 0, cv.width, cv.height);
  for (let i = 0; i < n[0] * n[1]; i++) {
    const x = (i % n[0]) * s, y = Math.floor(i / n[0]) * s;
    c.fillStyle = `hsl(${165 + rand(i) * 25} ${10 + rand(i + 900) * 8}% ${87 + rand(i + 1800) * 7}%)`; c.fillRect(x + 2, y + 2, s - 4, s - 4);
    for (let k = 0; k < 40; k++) { c.fillStyle = k % 2 ? 'rgba(255,255,255,.35)' : 'rgba(90,120,120,.13)'; c.fillRect(x + 5 + rand(i * 50 + k) * (s - 13), y + 5 + rand(i * 70 + k + 5000) * (s - 13), 3, 3); }
  }
  const map = new THREE.CanvasTexture(cv), m = toon('#FFFFFF', 0).clone();
  map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 16;
  m.map = map; m.userData = { line: 0 };
  return m;
}

export function buildKasir() {
  const world = new THREE.Group();
  mesh(new THREE.PlaneGeometry(40, 30).rotateX(-Math.PI / 2), tiles(), world, V(0, 0, -2));
  box(world, '#CFE9E6', 0, 9, -6, 60, 20, 0.3, 0.01, 0);
  box(world, TEAL, 0, 11.6, -5.75, 60, 0.7, 0.2, 0.01, 0);
  box(world, ORANGE, 0, 11.05, -5.75, 60, 0.3, 0.2, 0.01, 0);

  // rak barang; warnanya dibuat lembut supaya pemeran tetap menonjol
  const goods = ['#F0A79B', '#A7CBE2', '#B9DBA8', '#FBF3E4', '#DDB0D3', '#F6CF8E'];
  for (let k = -2; k <= 2; k++) {
    const x0 = k * 4.6 - 0.3;
    box(world, '#FBFBF7', x0, 4.9, -5.4, 4.4, 9.8, 0.5);
    for (let row = 0; row < 5; row++) {
      const y = 0.9 + row * 1.85;
      box(world, '#C9D3D2', x0, y, -4.9, 4.3, 0.14, 0.8);
      for (let i = 0; i < 7; i++) {
        const n = i * 5 + row * 3 + k * 7 + 40, h = 0.75 + (n * 7 % 5) * 0.13, color = goods[(n + row) % goods.length], x = x0 - 1.8 + i * 0.6;
        if (n % 4 === 0) { tube(world, toon(color, 0.003), V(x, y + 0.07, -4.85), V(x, y + h, -4.85), 0.2, 0.2); tube(world, toon('#FFFFFF', 0.003), V(x, y + h, -4.85), V(x, y + h + 0.16, -4.85), 0.1, 0.1); }
        else box(world, color, x, y + 0.07 + h / 2, -4.85, 0.47, h, 0.4, 0.05, 0.003);
      }
    }
  }

  // meja kasir
  box(world, '#FFFFFF', 3.4, 1.2, -0.1, 6.2, 2.4, 1.6);
  box(world, ORANGE, 3.4, 1.35, 0.72, 6.22, 0.6, 0.06, 0.02, 0);
  box(world, '#2D8F94', 3.4, 2.48, -0.1, 6.5, 0.2, 1.9);
  const sign = board(world, 3.0, 0.95, 900, (c, w, h) => { c.fillStyle = TEAL; c.fillRect(0, 0, w, h); text(c, 'KASIR', w / 2, h * 0.54, 190, '#FFFFFF'); }, { frame: '#2D292E' });
  sign.position.set(2.3, 8.75, -1.6);
  for (const x of [-1.2, 1.2]) tube(sign, toon('#4A4750', 0.002), V(x, 0.5, -0.1), V(x, 12, -0.1), 0.04, 0.04);
  tube(world, toon('#4A4750', LINE), V(4.35, 2.5, 0.2), V(4.35, 3.4, 0.2), 0.12, 0.12);
  const display = board(world, 1.75, 1.05, 700, (c, w, h, { lines = ['HALO!'], color = '#7CF0C0' }) => {
    c.fillStyle = '#16302E'; c.fillRect(0, 0, w, h);
    lines.forEach((l, i) => text(c, l, w / 2, h / 2 + (i - (lines.length - 1) / 2) * 130, lines.length > 1 ? 125 : 135, color));
  }, { frame: '#2D292E', glow: 2.2 });
  display.position.set(4.3, 3.8, 0.45); display.rotation.y = -0.12;
  world.userData = { display, sign };
  return world;
}

// ---------- studio ----------
const rupiah = (n) => `Rp${String(n).replace(/(\d)(?=(\d{3})+$)/g, '$1.')}`;
const ITEMS = [['Sabun mandi', 5500], ['Mi instan', 3500], ['Air minum', 4000], ['Pasta gigi', 12000], ['Kecap', 9000], ['Teh celup', 7500], ['Kopi bubuk', 6500], ['Biskuit', 8500], ['Tisu', 10000], ['Minyak', 18000], ['Gula', 17500], ['Sampo', 14000]]
  .map(([name, price], i) => [code(899000000000 + (i + 1) * 37), name, price]);
export const ROWS = 27, FOUND = 24; // baris yang dicari ada di urutan ke-24
const rowAt = (i) => (i === FOUND ? [NUMBER, 'Permen karet', 3000] : ITEMS[i % ITEMS.length]);

export function buildStudio() {
  const world = new THREE.Group(), at = V(0, 8.1);
  box(world, '#EDC48F', 0, -0.4, 0, 60, 0.8, 16, 0.01, 0);
  const pack = new THREE.Group();
  box(pack, PINK, 0, 0, -0.55, 6.6, 3.5, 1.1, 0.2);
  board(pack, 6.2, 3.1, 1240, (c, w, h) => {
    c.fillStyle = PINK; c.fillRect(0, 0, w, h);
    c.fillStyle = '#F9B4CC'; for (const [x, y, r] of [[90, 520, 130], [640, 60, 90], [470, 560, 60]]) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
    text(c, 'PERMEN', 370, 215, 148, '#FFFFFF'); text(c, 'KARET', 370, 375, 176, '#FFE27A');
    c.fillStyle = '#FFFFFF'; c.beginPath(); c.roundRect(800, 110, 390, 400, 24); c.fill();
    drawCode(c, 852, 150, 3, 270, 34);
  }, { frame: PINK, depth: 0.05, edge: 0.02 }).position.z = 0.03;
  const tag = board(world, 2.6, 1.15, 780, (c, w, h) => { c.fillStyle = '#FFE27A'; c.fillRect(0, 0, w, h); text(c, 'Rp3.000', w / 2, h * 0.54, 160, RED); }, { frame: '#FFE27A' });

  const label = board(world, 7.6, 4.3, 1520, (c, w, h, { all = 0, front = 0 }) => {
    c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, w, h);
    const x = 190, unit = 12.2, y = 60;
    if (all) { c.globalAlpha = all; c.fillStyle = '#FFE27A'; c.beginPath(); c.roundRect(40, 652, w - 80, 170, 40); c.fill(); c.globalAlpha = 1; }
    drawCode(c, x, y, unit, 590, 138);
    if (front) { // tiga angka pertama
      c.globalAlpha = front; c.fillStyle = '#FFFFFF'; c.fillRect(20, 655, 372, 200);
      c.fillStyle = ORANGE; c.beginPath(); c.roundRect(28, 662, 358, 176, 40); c.fill();
      [...'899'].forEach((d, i) => text(c, d, 96 + i * 111, 755, 160, '#FFFFFF')); c.globalAlpha = 1;
    }
  });
  const laser = mesh(new THREE.BoxGeometry(0.09, 4.7, 0.05), new THREE.MeshBasicMaterial({ color: new THREE.Color('#FF3B30').multiplyScalar(3), transparent: true }), world);

  const card = board(world, 7.0, 4.3, 1400, (c, w, h) => { // kartu identitas versi permen
    c.fillStyle = '#BFE3F2'; c.fillRect(0, 0, w, h); c.fillStyle = '#A5D3E8'; c.fillRect(0, 0, w, 175);
    text(c, 'KARTU TANDA PERMEN', w / 2, 92, 88);
    [['Nomor', NUMBER], ['Nama', 'Permen Karet'], ['Pekerjaan', 'Dikunyah']].forEach(([a, b], i) => { text(c, a, 60, 270 + i * 190, 46, '#4A6070', 'left', 700); text(c, b, 60, 340 + i * 190, i ? 74 : 80, i ? INK : ORANGE, 'left'); });
    c.fillStyle = '#FFFFFF'; c.beginPath(); c.roundRect(980, 260, 350, 450, 30); c.fill();
    c.fillStyle = PINK; c.beginPath(); c.roundRect(1025, 420, 260, 150, 26); c.fill();
    c.fillStyle = INK; for (const x of [1110, 1200]) { c.beginPath(); c.arc(x, 480, 15, 0, 7); c.fill(); }
    c.lineWidth = 9; c.strokeStyle = INK; c.lineCap = 'round'; c.beginPath(); c.arc(1155, 500, 28, 0.3, Math.PI - 0.3); c.stroke();
  }, { frame: '#A5D3E8' });

  const pc = new THREE.Group();
  world.add(pc);
  const screen = board(pc, 7.6, 4.6, 1520, (c, w, h, { scroll = 0, found = 0 }) => {
    const top = 210, rowH = 142;
    c.fillStyle = '#F4FAF9'; c.fillRect(0, 0, w, h);
    c.save(); c.beginPath(); c.rect(0, top, w, h - top); c.clip();
    for (let i = Math.floor(scroll) - 1; i < scroll + 7; i++) {
      if (i < 0) continue;
      const y = top + (i - scroll) * rowH, hit = found && i === FOUND, [num, name, price] = rowAt(i);
      c.fillStyle = hit ? '#FFE27A' : i % 2 ? '#E3EFED' : '#F4FAF9'; c.fillRect(0, y, w, rowH);
      if (hit) { c.lineWidth = 14; c.strokeStyle = ORANGE; c.strokeRect(9, y + 7, w - 18, rowH - 14); }
      const dim = found && !hit ? '#A9B5B3' : INK;
      text(c, num, 45, y + 74, 52, hit ? ORANGE : dim, 'left', 700); text(c, name, 520, y + 74, hit ? 72 : 58, dim, 'left'); text(c, rupiah(price), w - 45, y + 74, hit ? 72 : 58, hit ? GREEN : dim, 'right');
    }
    c.restore();
    c.fillStyle = TEAL; c.fillRect(0, 0, w, top); text(c, 'DAFTAR BARANG TOKO', 45, 62, 58, '#FFFFFF', 'left');
    c.fillStyle = '#FFFFFF'; c.beginPath(); c.roundRect(40, 108, w - 80, 84, 30); c.fill(); text(c, `Cari: ${NUMBER}`, 75, 152, 54, INK, 'left', 700);
  }, { frame: '#2D292E', edge: 0.45, depth: 0.4 });
  box(pc, '#4A4750', 0, -2.6, -0.3, 0.9, 0.4, 0.3); box(pc, '#4A4750', 0, -2.8, -0.2, 2.8, 0.16, 1.0);

  const origin = board(world, 7.6, 4.3, 1520, (c, w, h, { where = 0, issued = 0 }) => {
    c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, w, h);
    c.fillStyle = ORANGE; c.beginPath(); c.roundRect(50, 50, 330, 165, 40); c.fill(); text(c, '899', 215, 138, 140, '#FFFFFF');
    text(c, 'kode Indonesia', 430, 136, 104, INK, 'left');
    c.fillStyle = '#E3EFED'; c.fillRect(50, 262, w - 100, 8);
    if (where) { c.globalAlpha = where; text(c, 'Barangnya dibuat di...', 60, 345, 60, '#4A6070', 'left', 700); text(c, 'bisa negara lain', 60, 440, 100, RED, 'left'); }
    if (issued) { c.globalAlpha = issued; text(c, 'Nomornya terbit lewat...', 60, 600, 60, '#4A6070', 'left', 700); text(c, 'GS1 Indonesia', 60, 695, 100, GREEN, 'left'); }
    c.globalAlpha = 1;
  });
  for (const o of [pack, label, card, pc, origin]) o.position.copy(at);
  world.add(pack);
  world.userData = { at, pack, tag, label, laser, card, pc, screen, origin };
  return world;
}
