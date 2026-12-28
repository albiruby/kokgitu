# Laporan VO: Kok kabin pesawat bisa cepat rapi lagi?

Video tanpa suara orang berdurasi 44 detik. Yang kurang tinggal rekaman ini: **satu kali Run, 5 blok, satu berkas WAV.** Setelah ada rekamannya, waktu tiap adegan disesuaikan ke suara, lalu video dirender ulang.

## Yang harus dibuat

| | |
|---|---|
| Tempat | Google AI Studio, TTS, mode dua pembicara |
| Gitu | Suara **Puck**, blok 1 sampai 4 |
| Tara | Suara **Achernar**, blok 5 |
| Hasil | Satu berkas WAV, simpan sebagai `Pembersih-pesawat/audio/semua.wav` |
| Total bicara | Sekitar 32 detik, di luar jeda |

Salin gaya bicara ke kolom Style, bukan ke teks. Tanda seperti `<whispers>` tetap ikut di teks.

- **Style Gitu:** Cowok 18 tahun, santai, penasaran, ekspresif, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.
- **Style Tara:** Cewek 18 tahun, datar, cuek, sedikit malas, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.

### Blok 1, Gitu (target 4 detik)

```text
<surprised> Kok kabinnya rapi lagi? Padahal tadi berantakan!

<gasp> Kok gitu?!
```

### Blok 2, Gitu (target 14 detik)

```text
Itu kerjaan tim kebersihan kabin!

Begitu penumpang turun, jam mulai jalan.

Sampah diangkat, sabuk dirapikan, toilet dibersihin.

Di pesawat kecil, waktunya cuma sekitar lima belas sampai dua puluh lima menit.
```

### Blok 3, Gitu (target 7 detik)

```text
<whispers> Tapi, tahu nggak?

<surprised> Kadang mereka cuma dikasih delapan menit!

Makanya, meja lipatnya belum tentu dilap.
```

### Blok 4, Gitu (target 5 detik)

```text
Sampahku aku bawa sendiri!

<laugh> Hal biasa, ternyata luar biasa.
```

### Blok 5, Tara (target 2 detik)

```text
Ada yang ngebut.

Akhirnya.
```

## Target tiap kalimat

Urutannya mengikuti video. Kolom "Mulai" adalah detik di video sekarang. Lama bicara hanya perkiraan: beda sedikit tidak apa-apa, karena adegan mengikuti rekaman.

| # | Siapa | Kalimat | Mulai | Lama | Cara baca |
|---|---|---|---|---|---|
| 1 | Gitu | Kok kabinnya rapi lagi? Padahal tadi berantakan! | 1,7 | 3,2 dtk | Kaget |
| 2 | Tara | Ada yang ngebut. | 5,4 | 1,1 dtk | Datar |
| 3 | Gitu | (tarikan napas kaget) | 7,0 | 0,5 dtk |  |
| 4 | Gitu | Kok gitu?! | 7,5 | 0,8 dtk | Frasa khas, paling ekspresif |
| 5 | Gitu | Itu kerjaan tim kebersihan kabin! | 9,1 | 2,4 dtk | Mulai menjelaskan, kagum |
| 6 | Gitu | Begitu penumpang turun, jam mulai jalan. | 12,1 | 2,7 dtk | Tegang |
| 7 | Gitu | Sampah diangkat, sabuk dirapikan, toilet dibersihin. | 15,4 | 3,4 dtk | Berurutan, cepat |
| 8 | Gitu | Di pesawat kecil, waktunya cuma sekitar lima belas sampai dua puluh lima menit. | 19,4 | 5,3 dtk | Angka dibaca jelas |
| 9 | Gitu | Tapi, tahu nggak? | 25,7 | 1,1 dtk | Berbisik |
| 10 | Gitu | Kadang mereka cuma dikasih delapan menit! | 27,4 | 2,9 dtk | Heboh |
| 11 | Gitu | Makanya, meja lipatnya belum tentu dilap. | 31,0 | 2,7 dtk | Jijik |
| 12 | Gitu | Sampahku aku bawa sendiri! | 34,9 | 2,0 dtk | Bangga |
| 13 | Tara | Akhirnya. | 37,5 | 0,8 dtk | Datar, lega |
| 14 | Gitu | (tawa pendek) | 39,0 | 0,5 dtk |  |
| 15 | Gitu | Hal biasa, ternyata luar biasa. | 39,6 | 2,4 dtk | Hangat, penutup |

## Cek sebelum diunduh

- [ ] Semua kalimat ada, dan tidak ada yang diulang.
- [ ] Ada jeda hening di antara paragraf, supaya kalimat bisa dipotong bersih.
- [ ] Tanda gaya seperti "whispers" tidak ikut dibacakan.
- [ ] Suara Gitu dan Tara tidak tertukar.
- [ ] Waktu dan urutan kerja beda-beda tiap maskapai. Jangan menyebut nama maskapai.

Kalau hanya satu kalimat yang jelek, generate ulang blok itu saja dan simpan sebagai berkas tambahan di folder yang sama.

## Setelah VO ada (dikerjakan Claude)

1. Salin rekaman ke `gitu-3d/audio/bersih.wav`.
2. Di `gitu-3d/bersih.js`, tambahkan `vo: 'audio/bersih.wav'` dan `cut` (detik mulai dan selesai tiap kalimat) pada `direct({ ... })`.
3. Cek lembar cuplikan, render ulang, lalu simpan sebagai `Pembersih-pesawat/pembersih-pesawat.mp4`.

Bunyi efek sudah ada di video dan tidak perlu direkam.
