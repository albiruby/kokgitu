// Baris kartu ikon: satu komponen untuk semua episode, digambar tepat dalam piksel 1080×1920 di atas adegan.
import { W, g, FONT, RED } from './alat.js';
import * as T from './token.js';

/** Isi kode QR sah (21×21) yang hanya berisi tulisan "UNPACK", bukan kode pembayaran. */
const QR = ['111111101111101111111', '100000101110101000001', '101110100000101011101', '101110101001001011101', '101110100000001011101', '100000100000001000001', '111111101010101111111', '000000001000000000000', '101101110110001001011', '110001001110100101000', '010110111000111111111', '000011001000110001000', '111000101001010011110', '000000001100010001011', '111111101000011010000', '100000101001111011101', '101110100001001011011', '101110101100010010010', '101110101011010001100', '100000100001101110001', '111111101001100010000'];
export function pola(c, x, y, s, ink = T.STROKE_COLOR) {
  const u = s / QR.length; c.fillStyle = ink;
  QR.forEach((r, j) => [...r].forEach((b, i) => { if (b === '1') c.fillRect(x + i * u, y + j * u, u + 0.5, u + 0.5); }));
}

/** Aset ikon terdaftar; asal dan lisensinya di aset/SUMBER.md. Tiap berkas berisi gambar 140×140 dengan garis 4px. */
const IKON = { qr: 'qr.svg', ojek: 'ojek.svg', grup: 'grup.svg', sampah: 'sampah.svg', sabuk: 'sabuk.svg', toilet: 'toilet.svg', orang: 'orang.svg', ikuti: 'ikuti.svg', suka: 'suka.svg', bagikan: 'bagikan.svg' }, GAMBAR = {};
await Promise.all(Object.entries(IKON).map(async ([k, f]) => {
  const im = new Image(); im.src = new URL(`./aset/ikon/${f}`, import.meta.url).href; await im.decode();
  const buat = (abu) => { const cv = document.createElement('canvas'); cv.width = cv.height = T.ICON_MAX * 4; const c = cv.getContext('2d', { willReadFrequently: true }); c.drawImage(im, 0, 0, cv.width, cv.height); if (abu) { const d = c.getImageData(0, 0, cv.width, cv.height), p = d.data; for (let i = 0; i < p.length; i += 4) p[i] = p[i + 1] = p[i + 2] = 0.2126 * p[i] + 0.7152 * p[i + 1] + 0.0722 * p[i + 2]; c.putImageData(d, 0, 0); } return cv; };
  GAMBAR[k] = { warna: buat(false), abu: buat(true) };
}));

/** Gambar satu ikon terdaftar di papan; `warna` mengganti seluruh bidangnya (untuk ikon satu warna). */
const TINTA = {};
export function ikon(c, nama, x, y, s, warna) {
  const im = GAMBAR[nama]; if (!im) throw new Error(`Ikon "${nama}" belum didaftarkan di ikon.js`);
  let src = im.warna;
  if (warna) { src = TINTA[nama + warna]; if (!src) { src = TINTA[nama + warna] = document.createElement('canvas'); src.width = src.height = im.warna.width; const k = src.getContext('2d'); k.drawImage(im.warna, 0, 0); k.globalCompositeOperation = 'source-in'; k.fillStyle = warna; k.fillRect(0, 0, src.width, src.height); } }
  c.drawImage(src, x - s / 2, y - s / 2, s, s);
}

/**
 * Setara <IconCardRow />. items: 3 buah { ikon, nama, muncul: 0..1, macet: 0..1 }; y = titik tengah baris dalam piksel.
 * Ukuran, jarak, garis, slot, dan tanda silang selalu dari token.js.
 */
export function barisKartu(items, { y = 735, geser = 0 } = {}) {
  if (items.length !== 3) throw new Error('barisKartu selalu tiga kolom');
  const lebar = Math.floor(Math.min(W * T.CARD_ROW_MAX, W - 2 * T.SAFE_PADDING_X)), w = (lebar - 2 * T.CARD_GAP) / 3, h = 2 * T.CARD_PADDING + T.CARD_VISUAL_SLOT_H + T.CARD_LABEL_SLOT_H;
  items.forEach(({ ikon, nama, muncul = 1, macet = 0 }, i) => {
    const im = GAMBAR[ikon]; if (!im) throw new Error(`Ikon "${ikon}" belum didaftarkan di ikon.js`);
    if (muncul <= 0.01) return;
    g.save(); g.translate((W - lebar) / 2 + w / 2 + i * (w + T.CARD_GAP), y + geser); g.scale(muncul, muncul); g.lineCap = g.lineJoin = 'round';
    const b = T.STROKE_WIDTH / 2; g.beginPath(); g.roundRect(-w / 2 + b, -h / 2 + b, w - 2 * b, h - 2 * b, T.CARD_RADIUS - b); g.fillStyle = '#FFFFFF'; g.fill(); g.lineWidth = T.STROKE_WIDTH; g.strokeStyle = T.STROKE_COLOR; g.stroke();
    const cy = -h / 2 + T.CARD_PADDING + T.CARD_VISUAL_SLOT_H / 2, s = T.ICON_MAX, m = Math.min(1, Math.max(0, macet));
    if (m < 1) { g.globalAlpha = 1 - m; g.drawImage(im.warna, -s / 2, cy - s / 2, s, s); }
    if (m > 0) { g.globalAlpha = m * T.DISABLED_OPACITY; g.drawImage(im.abu, -s / 2, cy - s / 2, s, s); g.globalAlpha = 1; const r = (T.CARD_VISUAL_SLOT_H * T.X_SIZE - T.X_STROKE) / 2 * macet; for (const [tebal, warna] of [[T.X_STROKE + 2 * T.X_HALO, '#FFFFFF'], [T.X_STROKE, RED]]) { g.lineWidth = tebal; g.strokeStyle = warna; g.beginPath(); g.moveTo(-r, cy - r); g.lineTo(r, cy + r); g.moveTo(r, cy - r); g.lineTo(-r, cy + r); g.stroke(); } }
    g.globalAlpha = 1; g.font = `900 ${T.CARD_LABEL_SIZE}px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = T.STROKE_COLOR; const teks = nama.toUpperCase();
    if (g.measureText(teks).width > w - 2 * T.CARD_PADDING) throw new Error(`Label kartu "${teks}" terlalu panjang`);
    g.fillText(teks, 0, h / 2 - T.CARD_PADDING - T.CARD_LABEL_SLOT_H / 2 + 2); g.restore();
  });
}
