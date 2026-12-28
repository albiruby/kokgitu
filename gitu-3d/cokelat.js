// Set episode Gratis: HP raksasa, dua cokelat dengan label harga, tribun pembeli, kotak misteri, paket, dan kaus kaki bayi.
import * as THREE from 'three';
import { toon, mesh, ellipsoid, tube } from './gitu.js';
import { box, board, text } from './toko.js';
import { INK, ORANGE, RED, TEAL, GREEN } from './alat.js';
import { smin, smax, coneD, polygonize } from './sdf.js';

const V = (x, y, z = 0) => new THREE.Vector3(x, y, z), LINE = 0.0045;
const YELLOW = '#FFE27A', CARD = '#D9A066';
const lathe = (color, pts, parent, line = LINE) => mesh(new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), 48), toon(color, line), parent);
const ribu = (n) => `Rp${String(n).replace(/(\d)(?=(\d{3})+$)/g, '$1.')}`;

/** HP raksasa. state: promo 0..1, added (barang tambahan masuk), total. */
export function buildBigPhone() {
  return board(new THREE.Group(), 4.0, 6.7, 1000, (c, w, h, { promo = 0, added = 0, total = 37000 }) => {
    c.fillStyle = '#F4FAF9'; c.fillRect(0, 0, w, h);
    c.fillStyle = TEAL; c.fillRect(0, 0, w, 210); text(c, 'KERANJANG', w / 2, 118, 104, '#FFFFFF');
    const row = (y, name, price, color = INK) => { text(c, name, 60, y, 66, INK, 'left', 700); text(c, price, w - 60, y, 72, color, 'right'); };
    row(330, 'Sandal jepit', ribu(25000));
    if (added) { c.globalAlpha = added; c.fillStyle = '#FFF0C2'; c.fillRect(25, 405, w - 50, 130); row(470, 'Tambahan', ribu(30000), ORANGE); c.globalAlpha = 1; }
    row(610, 'Ongkir', added ? 'GRATIS' : ribu(12000), added ? GREEN : RED);
    c.fillStyle = '#C9D8D6'; c.fillRect(50, 700, w - 100, 8);
    text(c, 'Total', 60, 850, 76, INK, 'left'); text(c, ribu(total), w - 60, 850, 108, added ? RED : INK, 'right');
    if (promo) {
      c.save(); c.translate(w / 2, 1160); c.scale(promo, promo);
      c.fillStyle = YELLOW; c.beginPath(); c.roundRect(-450, -170, 900, 340, 50); c.fill(); c.lineWidth = 12; c.strokeStyle = ORANGE; c.stroke();
      text(c, `Tambah ${ribu(30000)}`, 0, -75, 76); text(c, 'GRATIS ONGKIR!', 0, 60, 98, ORANGE); c.restore();
    }
    c.fillStyle = added ? GREEN : ORANGE; c.beginPath(); c.roundRect(60, 1410, w - 120, 190, 60); c.fill();
    text(c, added ? 'BAYAR' : 'TAMBAH', w / 2, 1510, 96, '#FFFFFF');
  }, { frame: '#2D292E', edge: 0.4, depth: 0.35 });
}

function buildTruffle() { // cokelat enak: bola berhias dalam wadah kertas
  const s = new THREE.Group();
  ellipsoid(s, toon('#6B3A22', LINE), V(0, 0.15), 1.35, 1.3, 1.35);
  for (let i = 0; i < 5; i++) { // garis saus melingkar
    const y = 0.35 + i * 0.22, r = Math.sqrt(Math.max(0.05, 1 - ((y - 0.15) / 1.3) ** 2)) * 1.36;
    const ring = mesh(new THREE.TorusGeometry(r, 0.06, 10, 60).rotateX(Math.PI / 2), toon('#F3D9B1', 0), s, V(0, y)); ring.rotation.z = 0.16;
  }
  const n = 96, g = new THREE.CylinderGeometry(1.62, 1.12, 1.1, n, 1, true), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const k = 1 + 0.05 * (i % 4 < 2 ? 1 : -1); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); }
  g.computeVertexNormals(); mesh(g, toon('#F2B632', LINE), s, V(0, -0.78));
  ellipsoid(s, toon(RED, LINE), V(0, 1.5), 0.27, 0.27, 0.27); // ceri
  return s;
}
function buildBar() { // cokelat biasa: sebatang polos
  const s = new THREE.Group();
  box(s, '#7A4A30', 0, 0, 0, 2.3, 2.7, 0.45, 0.1);
  for (let i = 0; i < 6; i++) box(s, '#8E5A3C', (i % 2 - 0.5) * 1.05, (Math.floor(i / 2) - 1) * 0.84, 0.25, 0.92, 0.7, 0.2, 0.08, 0.002);
  return s;
}
const priceTag = (parent) => board(parent, 3.3, 1.35, 900, (c, w, h, { str = '1 sen', hot = 0 }) => {
  c.fillStyle = hot ? ORANGE : YELLOW; c.fillRect(0, 0, w, h); text(c, str, w / 2, h * 0.54, hot ? 190 : 210, hot ? '#FFFFFF' : INK);
}, { frame: '#FFFFFF' });

const SHIRTS = ['#20A6AB', '#F7C65B', '#E8533F', '#7CBF5B', '#C96FB5', '#4DA3D9', '#F2A283', '#8F7AC9', '#5E9C41', '#F6B25E'];
export function pawn(color) { // orang-orangan pembeli
  const s = new THREE.Group();
  lathe(color, [[0, 0], [0.4, 0], [0.42, 0.08], [0.3, 0.55], [0.17, 0.95], [0, 0.98]], s);
  ellipsoid(s, toon('#FEC79B', LINE), V(0, 1.22), 0.34, 0.34, 0.34);
  for (const x of [-0.12, 0.12]) ellipsoid(s, toon(INK, 0), V(x, 1.25, 0.31), 0.045, 0.065, 0.04);
  return s;
}
/** Tempat berdiri ke-n; side -1 = cokelat enak, 1 = cokelat biasa. */
export const slot = (side, n) => V(side * (2.0 + (n % 3) * 0.95), 0.02 + Math.floor(n / 3) * 0.85, 1.3 - Math.floor(n / 3) * 1.05);

export function buildCokelat() {
  const world = new THREE.Group();
  box(world, '#EDC48F', 0, -0.4, 0, 60, 0.8, 16, 0.01, 0);
  const enak = new THREE.Group(), biasa = new THREE.Group(); world.add(enak, biasa);
  enak.position.set(-2.4, 9, 0); biasa.position.set(2.4, 9, 0);
  const truffle = buildTruffle(), bar = buildBar(); enak.add(truffle); biasa.add(bar);
  const tagA = priceTag(world), tagB = priceTag(world);
  tagA.position.set(-2.4, 6.2, 0.4); tagB.position.set(2.4, 6.2, 0.4);
  const stands = [-1, 1].map((side) => {
    const s = new THREE.Group(); s.position.set(side * 2.95, 0, 0); world.add(s);
    [1, 2].forEach((row) => box(s, row % 2 ? '#F9E6C8' : '#E9B77E', 0, row * 0.425, 1.3 - row * 1.05, 3.0, row * 0.85, 1.05, 0.05));
    return s;
  });
  const crowd = SHIRTS.map((c) => { const p = pawn(c); world.add(p); return p; });

  const diff = board(world, 8.0, 4.3, 1600, (c, w, h, { a = 0, b = 0 }) => {
    c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#E3EFED'; c.fillRect(60, h / 2 - 4, w - 120, 8);
    const row = (y, title, sum, k) => { text(c, title, 80, y - 95, 66, '#4A6070', 'left', 700); text(c, sum, 80, y + 40, 112, INK, 'left');
      if (k) { c.globalAlpha = k; c.fillStyle = TEAL; c.beginPath(); c.roundRect(w - 570, y - 60, 500, 190, 50); c.fill(); text(c, '14 sen', w - 320, y + 40, 128, '#FFFFFF'); c.globalAlpha = 1; } };
    row(215, 'Awalnya', '15 sen − 1 sen', a); row(645, 'Setelah turun', '14 sen − gratis', b);
  });
  diff.position.set(0, 8.2, 0.3);

  const mystery = new THREE.Group(); world.add(mystery); mystery.position.set(0, 8.3, 0);
  box(mystery, CARD, 0, 0, -1.2, 4.6, 3.9, 2.4, 0.12);
  board(mystery, 4.2, 3.5, 840, (c, w, h) => { c.fillStyle = CARD; c.fillRect(0, 0, w, h); text(c, '?', w / 2, h * 0.54, 560, '#8F5A2E'); }, { frame: CARD, depth: 0.05, edge: 0.02 }).position.z = 0.04;
  const free = board(world, 6.2, 2.0, 1240, (c, w, h) => { c.fillStyle = ORANGE; c.fillRect(0, 0, w, h); text(c, 'GRATIS', w / 2, h * 0.54, 300, '#FFFFFF'); }, { frame: '#FFFFFF', glow: 1.35 });
  world.userData = { enak, biasa, truffle, bar, tagA, tagB, stands, crowd, diff, mystery, free };
  return world;
}

export function buildPaket() { // kardus terbuka
  const s = new THREE.Group();
  box(s, CARD, 0, 0.6, 0, 1.7, 1.2, 1.3, 0.05); box(s, '#6E4526', 0, 1.2, 0, 1.45, 0.04, 1.05, 0.02, 0);
  box(s, '#F1E2C4', 0, 0.75, 0.655, 0.3, 0.9, 0.02, 0.01, 0);
  for (const x of [-1, 1]) { const f = box(s, '#E8B67E', x * 1.12, 1.3, 0, 0.7, 0.07, 1.3, 0.03); f.rotation.z = x * 0.55; }
  return s;
}
/**
 * Kaus kaki bayi dari kain: tipis dan lemas, menjuntai ke bawah dari karetnya. Titik nol di ujung atas karet.
 * Dipegang sebagai properti kaus_kaki (top_pinch); ayunannya otomatis dari properti.js.
 */
export function kausKaki(warna = '#F7A8C4') {
  const o = new THREE.Group(), lipat = (x, y) => 0.035 * Math.sin(y * 9 + x * 4) * Math.min(1, -y * 2.5), dasar = (x, y, z, tebal = 0) => {
    const q = z - lipat(x, y), kaki = coneD(x, y, 0, [0, -0.12, 0], [0.02, -0.74, 0], 0.185, 0.17), telapak = coneD(x, y, 0, [0.02, -0.78, 0], [0.36, -1.08, 0], 0.18, 0.165), d2 = smin(kaki, telapak, 0.08);
    return smax(d2 - tebal, Math.abs(q) - 0.062 - tebal, 0.07);
  }, A = [-0.35, -1.4, -0.22], B = [0.68, 0.1, 0.22], kain = (f, c, garis) => mesh(polygonize(f, A, B, 0.032), toon(c, garis), o);
  kain((x, y, z) => smax(dasar(x, y, z), y + 0.02, 0.03), warna, LINE);
  kain((x, y, z) => smax(smax(dasar(x, y, z, 0.022), y, 0.02), -0.2 - y, 0.03), '#FFFFFF', LINE);
  kain((x, y, z) => smax(dasar(x, y, z, 0.012), 0.27 - x * 0.75 + (y + 0.98) * 0.66, 0.02), '#FFFFFF', 0.002);
  kain((x, y, z) => smax(dasar(x, y, z, 0.01), Math.hypot(x + 0.12, y + 0.84) - 0.17, 0.02), '#FFFFFF', 0.002);
  return o;
}
