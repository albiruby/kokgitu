// Tulisan merek (pita UNPACK) untuk judul outro dan penutup video.
const TULISAN = new Image(); TULISAN.src = new URL('./tulisan.png', import.meta.url).href; await TULISAN.decode();

/** Gambar pita berpusat di (x, y) pada konteks 2D `c`; `scale` untuk gerak muncul. */
export function merek(c, x, y, lebar, scale) {
  if (scale <= 0.01) return;
  const tinggi = lebar * TULISAN.height / TULISAN.width;
  c.save(); c.translate(x, y); c.scale(scale, scale); c.drawImage(TULISAN, -lebar / 2, -tinggi / 2, lebar, tinggi); c.restore();
}
