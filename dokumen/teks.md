# Panduan teks di layar

Angka di sini diambil dari `gitu-3d/alat.js`, `episode.js`, dan `token.js`. Kanvas 1080 × 1920 piksel. Kalau angka di kode berubah, ubah juga di sini.

## Font dan warna

| | |
|---|---|
| Font | Montserrat 900 untuk semua teks utama, 700 untuk catatan kecil |
| Tinta | `#1A1519` |
| Penekanan subtitle | Oranye `#FC6A01` |
| Stempel | Oranye `#FC6A01`, teal `#20A6AB`, merah `#E8533F`, hijau `#3E9B4F` |

## Jenis teks

| Jenis | Ukuran | Letak (y) | Bentuk | Dipakai untuk |
|---|---|---|---|---|
| Subtitle | 50 px | 330 | Kartu putih, sudut 40 px, garis 9 px | Semua kalimat, kecuali "Bentar, bongkar dulu!" dan kalimat penutup |
| Stempel "BONGKAR DULU!" | 170 px | 1400 | Miring sedikit, garis putih lalu garis hitam | Hanya saat frasa itu diucapkan |
| Stempel biasa | 110 sampai 150 px, paling sering 130 | 1610 | Sama | Kata kunci atau bunyi: "HUB", "BUK!" |
| Catatan sumber | 26 px | 1765 | Teks polos, cokelat `#5A4632` | Sumber, "ilustrasi", "angka contoh" |
| Stempel logo | 3D | Atas layar | Kertas bulat dicap | Kalimat penutup |

## Aturan subtitle

- Paling banyak 2 baris. Garis baru ditulis `|` di naskah kode.
- Satu bagian penting diberi oranye dengan `*...*`. Jangan seluruh kalimat.
- Muncul tepat saat kalimat dimulai, hilang paling lambat 0,3 detik setelah selesai.
- Kartu mengecil sendiri kalau terlalu lebar. Kalau hasilnya jadi jauh lebih kecil dari yang lain, pendekkan kalimatnya.

## Aturan stempel

- Huruf besar semua, 1 sampai 3 kata.
- Satu stempel di satu waktu.
- Warna mengikuti arti: merah untuk salah atau benturan, hijau untuk berhasil, teal untuk istilah, oranye untuk penekanan.
- Selalu menyisakan 48 px dari tepi. Ini sudah otomatis.

## Kartu ikon

Tiga kolom, radius 20 px, garis 4 px, ikon paling besar 140 × 140 px. Aturan lengkapnya di [`AGENTS.md`](../AGENTS.md).

## Area aman

Tombol dan caption aplikasi menutupi sebagian layar. Batas untuk YouTube Shorts menurut [panduan iklan Google](https://support.google.com/google-ads/answer/9128498?hl=en), seperti [dikutip pihak ketiga](https://www.revid.ai/youtube-shorts-safe-zone): kosongkan 15% atas, 35% bawah, 4% kiri, dan 18% kanan. Di kanvas kita itu 288, 672, 43, dan 194 px. Angka TikTok dan Reels berbeda-beda di tiap sumber.

**Masalah yang perlu diputuskan:** stempel (y 1610) dan catatan sumber (y 1765) ada di area bawah itu, jadi kemungkinan tertutup caption. Subtitle dua baris juga mulai sedikit di atas batas 288 px. Sebelum tayang, unggah satu video secara privat dan lihat di HP. Kalau tertutup, naikkan letaknya di kode lalu render ulang bersama VO.
