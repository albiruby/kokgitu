# Laporan VO: Ada orang yang kerjanya nyium ketiak?

Video tanpa suara orang berdurasi 44 detik. Yang kurang tinggal rekaman ini: **satu kali Run, 5 blok, satu berkas WAV.** Setelah ada rekamannya, waktu tiap adegan disesuaikan ke suara, lalu video dirender ulang.

## Yang harus dibuat

| | |
|---|---|
| Tempat | Google AI Studio, TTS, mode dua pembicara |
| Gitu | Suara **Puck**, blok 1 sampai 4 |
| Tara | Suara **Achernar**, blok 5 |
| Hasil | Satu berkas WAV, simpan sebagai `Penguji-bau/audio/semua.wav` |
| Total bicara | Sekitar 31 detik, di luar jeda |

Salin gaya bicara ke kolom Style, bukan ke teks. Tanda seperti `<whispers>` tetap ikut di teks.

- **Style Gitu:** Cowok 18 tahun, santai, penasaran, ekspresif, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.
- **Style Tara:** Cewek 18 tahun, datar, cuek, sedikit malas, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.

### Blok 1, Gitu (target 3 detik)

```text
<surprised> Hah? Orang itu nyium ketiak?!

<gasp> Kok gitu?!
```

### Blok 2, Gitu (target 13 detik)

```text
Namanya penguji bau.

Tugasnya, ngecek deodoran beneran mempan atau nggak.

Misalnya, satu ketiak dikasih deodoran, satunya nggak.

Terus dicium, dan baunya dikasih nilai.

Hidungnya dilatih dulu, lho.
```

### Blok 3, Gitu (target 7 detik)

```text
<whispers> Tapi, tahu nggak?

<surprised> Keringat segar itu hampir nggak bau!

Yang bikin bau, bakteri di kulit yang mengurai keringat.
```

### Blok 4, Gitu (target 5 detik)

```text
Kalau gitu, coba nilai punyaku!

<laugh> Hal biasa, ternyata luar biasa.
```

### Blok 5, Tara (target 2 detik)

```text
Dia digaji.

Minus sepuluh.
```

## Target tiap kalimat

Urutannya mengikuti video. Kolom "Mulai" adalah detik di video sekarang. Lama bicara hanya perkiraan: beda sedikit tidak apa-apa, karena adegan mengikuti rekaman.

| # | Siapa | Kalimat | Mulai | Lama | Cara baca |
|---|---|---|---|---|---|
| 1 | Gitu | Hah? Orang itu nyium ketiak?! | 1,5 | 2,0 dtk | Nggak percaya |
| 2 | Tara | Dia digaji. | 4,0 | 1,1 dtk | Datar |
| 3 | Gitu | (tarikan napas kaget) | 5,5 | 0,5 dtk |  |
| 4 | Gitu | Kok gitu?! | 6,0 | 0,8 dtk | Frasa khas, paling ekspresif |
| 5 | Gitu | Namanya penguji bau. | 7,7 | 1,7 dtk | Jelas, istilah penting |
| 6 | Gitu | Tugasnya, ngecek deodoran beneran mempan atau nggak. | 9,8 | 3,4 dtk | Menjelaskan |
| 7 | Gitu | Misalnya, satu ketiak dikasih deodoran, satunya nggak. | 13,8 | 3,6 dtk | Menjelaskan, pelan |
| 8 | Gitu | Terus dicium, dan baunya dikasih nilai. | 18,0 | 2,9 dtk | Serius |
| 9 | Gitu | Hidungnya dilatih dulu, lho. | 21,9 | 1,8 dtk | Kagum |
| 10 | Gitu | Tapi, tahu nggak? | 24,7 | 1,1 dtk | Berbisik |
| 11 | Gitu | Keringat segar itu hampir nggak bau! | 26,3 | 2,4 dtk | Heran |
| 12 | Gitu | Yang bikin bau, bakteri di kulit yang mengurai keringat. | 29,2 | 3,6 dtk | Membuka rahasia |
| 13 | Gitu | Kalau gitu, coba nilai punyaku! | 34,2 | 2,5 dtk | Bangga |
| 14 | Tara | Minus sepuluh. | 37,8 | 1,1 dtk | Sangat datar |
| 15 | Gitu | (tawa pendek) | 39,7 | 0,5 dtk |  |
| 16 | Gitu | Hal biasa, ternyata luar biasa. | 40,3 | 2,4 dtk | Hangat, penutup |

## Cek sebelum diunduh

- [ ] Semua kalimat ada, dan tidak ada yang diulang.
- [ ] Ada jeda hening di antara paragraf, supaya kalimat bisa dipotong bersih.
- [ ] Tanda gaya seperti "whispers" tidak ikut dibacakan.
- [ ] Suara Gitu dan Tara tidak tertukar.
- [ ] Bilang "hampir nggak bau", bukan "nggak bau sama sekali". Nilai 7 dan 2 di papan hanya contoh.

Kalau hanya satu kalimat yang jelek, generate ulang blok itu saja dan simpan sebagai berkas tambahan di folder yang sama.

## Setelah VO ada (dikerjakan Claude)

1. Salin rekaman ke `gitu-3d/audio/ketiak.wav`.
2. Di `gitu-3d/ketiak.js`, tambahkan `vo: 'audio/ketiak.wav'` dan `cut` (detik mulai dan selesai tiap kalimat) pada `direct({ ... })`.
3. Cek lembar cuplikan, render ulang, lalu simpan sebagai `Penguji-bau/penguji-bau.mp4`.

Bunyi efek sudah ada di video dan tidak perlu direkam.
