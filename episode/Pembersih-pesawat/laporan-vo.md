# Laporan VO: Kok kabin pesawat bisa cepat rapi lagi?

Video tanpa suara orang berdurasi 44 detik. Yang kurang tinggal rekaman ini: **satu kali Run, 5 blok, satu berkas WAV.** Setelah ada rekamannya, waktu tiap adegan disesuaikan ke suara, lalu video dirender ulang.

## Yang harus dibuat

| | |
|---|---|
| Tempat | Google AI Studio, TTS, mode dua pembicara |
| Max | Suara **Puck**, blok 1 sampai 4 |
| Nova | Suara **Achernar**, blok 5 |
| Hasil | Satu berkas WAV, simpan sebagai `episode/Pembersih-pesawat/audio/semua.wav` |
| Total bicara | Sekitar 32 detik, di luar jeda |

Salin gaya bicara ke kolom Style, bukan ke teks. Tanda seperti `<whispers>` tetap ikut di teks.

- **Style Max:** Cowok 18 tahun, santai, penasaran, ekspresif, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.
- **Style Nova:** Cewek 18 tahun, datar, cuek, sedikit malas, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.

### Blok 1, Max (target 4 detik)

```text
<surprised> Kok kabinnya rapi lagi? Padahal tadi berantakan!

<gasp> Bentar, bongkar dulu!
```

### Blok 2, Max (target 14 detik)

```text
Itu kerjaan tim kebersihan kabin!

Begitu penumpang turun, jam mulai jalan.

Sampah diangkat, sabuk dirapikan, toilet dibersihin.

Di pesawat kecil, waktunya cuma sekitar lima belas sampai dua puluh lima menit.
```

### Blok 3, Max (target 7 detik)

```text
<whispers> Tapi, tahu nggak?

<surprised> Kadang mereka cuma dikasih delapan menit!

Makanya, meja lipatnya belum tentu dilap.
```

### Blok 4, Max (target 5 detik)

```text
Sampahku aku bawa sendiri!

<laugh> Oke, kebongkar!
```

### Blok 5, Nova (target 2 detik)

```text
Ada yang ngebut.

Akhirnya.
```

## Target tiap kalimat

Urutannya mengikuti video. Kolom "Mulai" adalah detik di video sekarang. Lama bicara hanya perkiraan: beda sedikit tidak apa-apa, karena adegan mengikuti rekaman.

| # | Siapa | Kalimat | Mulai | Lama | Cara baca |
|---|---|---|---|---|---|
| 1 | Max | Kok kabinnya rapi lagi? Padahal tadi berantakan! | 1,7 | 3,2 dtk | Kaget |
| 2 | Nova | Ada yang ngebut. | 5,4 | 1,1 dtk | Datar |
| 3 | Max | (tarikan napas kaget) | 7,0 | 0,5 dtk |  |
| 4 | Max | Bentar, bongkar dulu! | 7,5 | 0,8 dtk | Frasa khas, paling ekspresif |
| 5 | Max | Itu kerjaan tim kebersihan kabin! | 9,1 | 2,4 dtk | Mulai menjelaskan, kagum |
| 6 | Max | Begitu penumpang turun, jam mulai jalan. | 12,1 | 2,7 dtk | Tegang |
| 7 | Max | Sampah diangkat, sabuk dirapikan, toilet dibersihin. | 15,4 | 3,4 dtk | Berurutan, cepat |
| 8 | Max | Di pesawat kecil, waktunya cuma sekitar lima belas sampai dua puluh lima menit. | 19,4 | 5,3 dtk | Angka dibaca jelas |
| 9 | Max | Tapi, tahu nggak? | 25,7 | 1,1 dtk | Berbisik |
| 10 | Max | Kadang mereka cuma dikasih delapan menit! | 27,4 | 2,9 dtk | Heboh |
| 11 | Max | Makanya, meja lipatnya belum tentu dilap. | 31,0 | 2,7 dtk | Jijik |
| 12 | Max | Sampahku aku bawa sendiri! | 34,9 | 2,0 dtk | Bangga |
| 13 | Nova | Akhirnya. | 37,5 | 0,8 dtk | Datar, lega |
| 14 | Max | (tawa pendek) | 39,0 | 0,5 dtk |  |
| 15 | Max | Oke, kebongkar! | 39,6 | 2,4 dtk | Hangat, penutup |

## Cek sebelum diunduh

- [ ] Semua kalimat ada, dan tidak ada yang diulang.
- [ ] Ada jeda hening di antara paragraf, supaya kalimat bisa dipotong bersih.
- [ ] Tanda gaya seperti "whispers" tidak ikut dibacakan.
- [ ] Suara Max dan Nova tidak tertukar.
- [ ] Waktu dan urutan kerja beda-beda tiap maskapai. Jangan menyebut nama maskapai.

Kalau hanya satu kalimat yang jelek, generate ulang blok itu saja dan simpan sebagai berkas tambahan di folder yang sama.

## Setelah VO ada (dikerjakan Claude)

1. Salin rekaman ke `gitu-3d/audio/bersih.wav`.
2. Di `gitu-3d/bersih.js`, tambahkan `vo: 'audio/bersih.wav'` dan `cut` (detik mulai dan selesai tiap kalimat) pada `direct({ ... })`.
3. Cek lembar cuplikan, render ulang, lalu simpan sebagai `episode/Pembersih-pesawat/pembersih-pesawat.mp4`.

Bunyi efek sudah ada di video dan tidak perlu direkam.
