# Laporan VO: Kok kata "GRATIS" bikin kita susah nolak?

Videonya sudah jadi tanpa suara orang (58 detik). Yang kurang tinggal rekaman ini: **satu kali Run, lima blok, satu berkas WAV.** Setelah ada rekamannya, waktu tiap adegan disesuaikan ke suara, lalu video dirender ulang.

## Yang harus dibuat

| | |
|---|---|
| Tempat | Google AI Studio, TTS, mode dua pembicara |
| Gitu | Suara **Puck**, blok 1 sampai 4 |
| Tara | Suara **Achernar**, blok 5 |
| Hasil | Satu berkas WAV, simpan sebagai `Gratis/audio/semua.wav` |
| Total bicara | Sekitar 44 detik, di luar jeda |

Salin gaya bicara ke kolom Style, bukan ke teks. Tanda seperti `<excited>` tetap ikut di teks.

- **Style Gitu:** Cowok 18 tahun, santai, penasaran, ekspresif, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.
- **Style Tara:** Cewek 18 tahun, datar, cuek, sedikit malas, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.

### Blok 1, Gitu (target 9 detik)

```text
Yah, ongkirnya dua belas ribu.

<excited> Eh!

Tambah belanja tiga puluh ribu, ongkirnya gratis!

<surprised> Lho?

Kok aku malah keluar uang lebih banyak?

<gasp> Kok gitu?!
```

### Blok 2, Gitu (target 16 detik)

```text
Dulu ada eksperimen jualan cokelat.

Cokelat enak, lima belas sen. Cokelat biasa, satu sen.

Kebanyakan pembeli pilih yang enak.

Terus, dua-duanya turun satu sen. Yang biasa jadi gratis!
```

### Blok 3, Gitu (target 16 detik)

```text
<surprised> Pilihannya langsung kebalik! Kebanyakan malah ambil yang gratis.

Padahal, selisih harganya tetap sama.

<whispers> Soalnya, gratis itu rasanya nggak ada ruginya.

Makanya, coba tanya dulu: kalau nggak gratis, aku tetap mau, nggak?
```

### Blok 4, Gitu (target 5 detik)

```text
<confused> Hmm... buat kakiku, muat nggak, ya?

<laugh> Hal biasa, ternyata luar biasa.
```

### Blok 5, Tara (target 4 detik)

```text
Terus, kaus kaki bayi ini buat siapa?

Ya emang gitu.
```

## Target tiap kalimat

Urutannya mengikuti video. Kolom "Mulai" adalah detik di video sekarang. Lama bicara hanya perkiraan: beda sedikit tidak apa-apa, karena adegan mengikuti rekaman.

| # | Siapa | Kalimat | Mulai | Lama | Cara baca |
|---|---|---|---|---|---|
| 1 | Gitu | Yah, ongkirnya dua belas ribu. | 0,5 | 1,9 dtk | Kecewa, lesu |
| 2 | Gitu | Eh! | 3,1 | 0,3 dtk | Tiba-tiba semangat |
| 3 | Gitu | Tambah belanja tiga puluh ribu, | 3,6 | 1,8 dtk | Girang, agak cepat |
| 4 | Gitu | ongkirnya gratis! | 5,5 | 1,1 dtk | Tekan kata "gratis" |
| 5 | Gitu | Lho? | 8,1 | 0,3 dtk | Bingung, pendek. Beri jeda sebelum dan sesudahnya |
| 6 | Gitu | Kok aku malah keluar uang lebih banyak? | 8,6 | 2,4 dtk | Heran, melihat total naik |
| 7 | Gitu | (tarikan napas kaget) | 11,3 | 0,4 dtk |  |
| 8 | Gitu | Kok gitu?! | 11,7 | 0,6 dtk | Frasa khas, paling ekspresif |
| 9 | Gitu | Dulu ada eksperimen jualan cokelat. | 13,2 | 2,4 dtk | Mulai bercerita, santai |
| 10 | Gitu | Cokelat enak, lima belas sen. | 16,0 | 2,0 dtk | Harga dibaca jelas |
| 11 | Gitu | Cokelat biasa, satu sen. | 18,3 | 1,9 dtk | Lebih datar dari cokelat enak |
| 12 | Gitu | Kebanyakan pembeli pilih yang enak. | 20,7 | 2,3 dtk | Wajar, seolah sudah tentu |
| 13 | Gitu | Terus, dua-duanya turun satu sen. | 23,8 | 2,1 dtk | Pelan, ini kunci eksperimennya |
| 14 | Gitu | Yang biasa jadi gratis! | 26,2 | 1,5 dtk | Kaget senang |
| 15 | Gitu | Pilihannya langsung kebalik! | 28,3 | 1,8 dtk | Paling heran di bagian ini |
| 16 | Gitu | Kebanyakan malah ambil yang gratis. | 30,5 | 2,2 dtk | Tekan "yang gratis" |
| 17 | Gitu | Padahal, selisih harganya tetap sama. | 33,3 | 2,5 dtk | Pelan dan jelas |
| 18 | Gitu | Soalnya, gratis itu rasanya nggak ada ruginya. | 36,5 | 3,0 dtk | Berbisik, seperti membuka rahasia |
| 19 | Gitu | Makanya, coba tanya dulu: | 40,1 | 1,6 dtk | Kembali normal, bersahabat |
| 20 | Gitu | kalau nggak gratis, aku tetap mau, nggak? | 41,9 | 2,4 dtk | Seperti bertanya ke diri sendiri, jangan menggurui |
| 21 | Tara | Terus, kaus kaki bayi ini buat siapa? | 45,6 | 2,3 dtk | Datar, cuek |
| 22 | Gitu | Hmm... buat kakiku, muat nggak, ya? | 48,5 | 2,6 dtk | Ragu, sok serius |
| 23 | Tara | Ya emang gitu. | 51,6 | 1,1 dtk | Datar, tanpa emosi |
| 24 | Gitu | (tawa pendek) | 53,0 | 0,5 dtk |  |
| 25 | Gitu | Hal biasa, ternyata luar biasa. | 53,7 | 2,8 dtk | Hangat, penutup |

## Cek sebelum diunduh

- [ ] Semua kalimat ada, dan tidak ada yang diulang.
- [ ] Ada jeda hening di antara paragraf, supaya kalimat bisa dipotong bersih.
- [ ] "Lho?" dan "Eh!" berdiri sendiri, tidak menyambung ke kalimat berikutnya.
- [ ] "lima belas sen" dan "satu sen" terdengar jelas.
- [ ] Tanda gaya seperti "excited" tidak ikut dibacakan.
- [ ] Suara Gitu dan Tara tidak tertukar.
- [ ] Total bicara tidak lebih dari 46 detik, supaya video tetap di bawah satu menit.

Kalau hanya satu kalimat yang jelek, generate ulang blok itu saja dan simpan sebagai berkas tambahan di folder yang sama.

## Setelah VO ada (dikerjakan Claude)

1. Salin rekaman ke `gitu-3d/audio/gratis.wav`.
2. Di `gitu-3d/gratis.js`, isi `VO` dengan `'audio/gratis.wav'`, lalu ganti angka "dari" dan "sampai" di `PHRASES` dengan detik di rekaman.
3. Cek lembar cuplikan, render ulang, lalu simpan sebagai `Gratis/gratis.mp4`.

Bunyi efek (notifikasi, label berputar, stempel) sudah ada di video dan tidak perlu direkam.
