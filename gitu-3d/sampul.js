// Cover per episode: detik, kamera, dan judulnya. Aturan susunan ada di dokumen/cover.md.
// potong = [u, v, tinggi]: potongan frame episode (piksel 1080×1920) yang dijadikan cover; tanpa itu frame utuh.
// judul: pancingannya, paling banyak 2 baris, kata berbintang jadi oranye. topik: label kecil di atasnya.
const ORANYE = '#FC6A01', TINTA = '#1A1519';

export const SAMPUL = {
  teaser: { t: 28.0, topik: 'KENALAN', judul: ['Tim *Max*', 'atau Nova?'] },
  barcode: { t: 6.6, potong: [620, 800, 1600], topik: 'BARCODE KASIR', judul: ['Garis ini', '*bukan harga!*'] },
  bulan: { t: 1.0, potong: [600, 760, 1700], topik: 'ANDAI BULAN HILANG', judul: ['Laut masih', '*pasang?*'] },
  video: { t: 33.9, potong: [540, 800, 1850], topik: 'IKUT-IKUTAN', judul: ['Berani beda', '*sendiri?*'] },
  ukuran: { t: 42.4, potong: [500, 960, 1750], topik: 'UKURAN POPCORN', judul: ['Yang sedang', 'itu *jebakan?*'] },
  penyerbuk: { t: 4.1, potong: [470, 840, 1600], topik: 'ANDAI LEBAH HILANG', judul: ['Masih bisa', '*ngopi?*'] },
  internet: { t: 1.7, potong: [620, 770, 1900], topik: 'INTERNET MATI SEHARIAN', judul: ['Masih bisa', '*makan?*'] },
  gratis: { t: 5.9, potong: [600, 730, 1920], topik: 'KATA "GRATIS"', judul: ['Gratis, tapi', 'malah *rugi?*'] },
  paket: { t: 8.0, potong: [450, 870, 1700], topik: 'PENGIRIMAN PAKET', judul: ['Paketmu', '*nyasar?*'] },
  getar: { t: 10.9, potong: [540, 740, 1700], topik: 'GETARAN HANTU', judul: ['HP getar,', 'padahal *nggak!*'] },
  foley: { t: 36.2, potong: [470, 880, 1650], topik: 'TUKANG SUARA FILM', judul: ['Suara film itu', '*palsu?*'] },
  kopi: { t: 32.8, potong: [510, 850, 1650], topik: 'PENGUJI KOPI', judul: ['Digaji buat', '*nyeruput?!*'] },
  keripik: { t: 8.7, potong: [540, 700, 1850], topik: 'BUNGKUS KERIPIK', judul: ['Beli keripik', 'atau *angin?*'] },
  bumi: { t: 30.5, potong: [540, 760, 1800], topik: 'ANDAI BUMI BERHENTI', judul: ['Bumi ngerem', '*mendadak!*'] },
  lampu: { t: 5.0, potong: [600, 780, 1700], topik: 'LAMPU MERAH', judul: ['Dia tahu', 'kamu *nunggu?*'] },
  menguap: { t: 4.7, potong: [620, 800, 1850], topik: 'NGUAP ITU NULAR', judul: ['Jangan ikut', '*nguap!*'] },
  ketiak: { t: 4.2, potong: [360, 860, 1450], topik: 'PENGUJI BAU', judul: ['Digaji buat', '*nyium ketiak?!*'] },
  hotel: { t: 34.6, potong: [540, 960, 1850], topik: 'INSPEKTUR HOTEL', judul: ['Dibayar buat', '*tidur?!*'] },
  pintu: { t: 5.7, potong: [480, 730, 1800], topik: 'LUPA PAS MASUK RUANGAN', judul: ['Tadi mau', '*ngapain?*'] },
  qris: { t: 6.3, potong: [600, 750, 1800], topik: 'PEMBAYARAN QRIS', judul: ['Bunyi ting,', 'udah *masuk?*'] },
  gravitasi: { t: 30.0, potong: [510, 715, 1850], topik: 'ANDAI TANPA GRAVITASI', judul: ['Jangan', '*lompat!*'] },
  supermarket: { t: 31.6, potong: [470, 780, 1850], topik: 'SUSU SUPERMARKET', judul: ['Kenapa di', 'paling *belakang?*'] },
  lift: { t: 5.8, potong: [530, 720, 1750], topik: 'TOMBOL LIFT', judul: ['Kok aku', '*dilewatin?*'] },
  tidur: { t: 15.0, potong: [540, 720, 1800], topik: 'ANDAI TANPA TIDUR', judul: ['25 tahun', 'di *kasur!*'] },
  atm: { t: 1.8, potong: [450, 800, 1800], topik: 'ISI MESIN ATM', judul: ['Bank tahu', 'ATM *kosong?*'] },
  toilet: { t: 5.5, potong: [610, 780, 1800], topik: 'AIR TOILET', judul: ['Disiram, airnya', 'ke *mana?*'] },
  lagu: { t: 5.5, potong: [500, 720, 1700], topik: 'LAGU DI KEPALA', judul: ['Lagu ini', '*nular!*'] },
  waktu: { t: 1.9, potong: [480, 720, 1800], topik: 'WAKTU TERASA CEPAT', judul: ['Udah akhir', 'tahun *lagi?!*'] },
  perosotan: { t: 5.2, potong: [500, 680, 1800], topik: 'PENGUJI PEROSOTAN', judul: ['Kerja kok', '*perosotan?!*'] },
  bersih: { t: 6.4, potong: [500, 800, 1800], topik: 'BERSIH KABIN PESAWAT', judul: ['Beresin kabin', '*8 menit?*'] },
};

export async function gambarSampul(adegan, { judul, topik }) {
  const font = new FontFace('Montserrat', 'url(https://cdn.jsdelivr.net/npm/@fontsource/montserrat@5/files/montserrat-latin-900-normal.woff2)', { weight: '900' });
  document.fonts.add(await font.load());
  const logo = new Image(); logo.src = new URL('./logo.png', import.meta.url).href; await logo.decode();
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1920;
  const g = c.getContext('2d');
  g.drawImage(adegan, 0, 0);

  // judul: 170 px, dikecilkan kalau barisnya lebih lebar dari 88% kanvas
  g.textBaseline = 'middle'; g.lineJoin = 'round';
  let px = 170;
  g.font = `900 ${px}px Montserrat`;
  const lebar = Math.max(...judul.map((b) => g.measureText(b.replaceAll('*', '')).width));
  if (lebar > 950) px = Math.floor(px * 950 / lebar);
  g.font = `900 ${px}px Montserrat`;
  judul.forEach((baris, i) => {
    const kata = baris.split(' '), spasi = g.measureText(' ').width;
    const total = g.measureText(baris.replaceAll('*', '')).width, y = 440 + i * px * 1.12;
    let x = 540 - total / 2;
    for (const k of kata) {
      const teks = k.replaceAll('*', ''), oranye = k.includes('*');
      g.lineWidth = px * 0.2; g.strokeStyle = oranye ? TINTA : '#FFFFFF'; g.strokeText(teks, x, y);
      g.fillStyle = oranye ? ORANYE : TINTA; g.fillText(teks, x, y);
      x += g.measureText(teks).width + spasi;
    }
  });

  // label topik di atas judul: pil gelap, supaya isi videonya langsung jelas
  g.font = '900 48px Montserrat'; g.textAlign = 'center';
  const pil = g.measureText(topik).width + 72;
  g.fillStyle = TINTA; g.strokeStyle = '#FFFFFF'; g.lineWidth = 6;
  g.beginPath(); g.roundRect(540 - pil / 2, 250, pil, 80, 40); g.stroke(); g.fill();
  g.fillStyle = '#FFFFFF'; g.fillText(topik, 540, 293);
  g.textAlign = 'left';

  // logo stempel di sudut kanan bawah, di atas garis potong 1680
  g.save(); g.beginPath(); g.arc(1080 - 64 - 90, 1680 - 30 - 90, 90, 0, Math.PI * 2); g.clip();
  g.drawImage(logo, 1080 - 64 - 180, 1680 - 30 - 180, 180, 180);
  g.restore();
  return c;
}
