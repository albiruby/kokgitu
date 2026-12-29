# Laporan VO: Ada orang yang kerjanya main perosotan?

Video tanpa suara orang berdurasi 39 detik. Yang kurang tinggal rekaman ini: **satu kali Run, 5 blok, satu berkas WAV.** Setelah ada rekamannya, waktu tiap adegan disesuaikan ke suara, lalu video dirender ulang.

## Yang harus dibuat

| | |
|---|---|
| Tempat | Google AI Studio, TTS, mode dua pembicara |
| Max | Suara **Puck**, blok 1 sampai 4 |
| Nova | Suara **Achernar**, blok 5 |
| Hasil | Satu berkas WAV, simpan sebagai `episode/Penguji-perosotan/audio/semua.wav` |
| Total bicara | Sekitar 27 detik, di luar jeda |

Salin gaya bicara ke kolom Style, bukan ke teks. Tanda seperti `<whispers>` tetap ikut di teks.

- **Style Max:** Cowok 18 tahun, santai, penasaran, ekspresif, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.
- **Style Nova:** Cewek 18 tahun, datar, cuek, sedikit malas, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.

### Blok 1, Max (target 3 detik)

```text
<surprised> Kerjanya main perosotan?!

<gasp> Bentar, bongkar dulu!
```

### Blok 2, Max (target 11 detik)

```text
Beneran ada! Namanya slaid tester.

Dia ngecek ketinggian, kecepatan, sama keamanannya.

Airnya juga harus pas.

Kurang air, seret.

<surprised> Kebanyakan, kecepetan!
```

### Blok 3, Max (target 5 detik)

```text
<whispers> Tapi, tahu nggak?

<surprised> Ada satu penguji yang meluncur sekitar lima ribu kali!
```

### Blok 4, Max (target 6 detik)

```text
Aku berani! ... Tinggi banget, ya?

<laugh> Oke, kebongkar!
```

### Blok 5, Nova (target 3 detik)

```text
Kamu takut tinggi.

Semua nunggu kamu.
```

## Target tiap kalimat

Urutannya mengikuti video. Kolom "Mulai" adalah detik di video sekarang. Lama bicara hanya perkiraan: beda sedikit tidak apa-apa, karena adegan mengikuti rekaman.

| # | Siapa | Kalimat | Mulai | Lama | Cara baca |
|---|---|---|---|---|---|
| 1 | Max | Kerjanya main perosotan?! | 1,5 | 1,8 dtk | Iri banget |
| 2 | Nova | Kamu takut tinggi. | 3,8 | 1,3 dtk | Datar |
| 3 | Max | (tarikan napas kaget) | 5,5 | 0,5 dtk |  |
| 4 | Max | Bentar, bongkar dulu! | 6,0 | 0,8 dtk | Frasa khas, paling ekspresif |
| 5 | Max | Beneran ada! Namanya slaid tester. | 7,7 | 2,4 dtk | Mulai menjelaskan, takjub. "Slide" dibaca "slaid" |
| 6 | Max | Dia ngecek ketinggian, kecepatan, sama keamanannya. | 10,7 | 3,6 dtk | Berurutan, jelas |
| 7 | Max | Airnya juga harus pas. | 14,8 | 1,7 dtk | Penting |
| 8 | Max | Kurang air, seret. | 17,0 | 1,3 dtk | Melas |
| 9 | Max | Kebanyakan, kecepetan! | 18,8 | 1,7 dtk | Heboh |
| 10 | Max | Tapi, tahu nggak? | 21,5 | 1,1 dtk | Berbisik |
| 11 | Max | Ada satu penguji yang meluncur sekitar lima ribu kali! | 23,1 | 3,8 dtk | Takjub |
| 12 | Max | Aku berani! ... Tinggi banget, ya? | 28,1 | 2,9 dtk | Sok berani, lalu ciut |
| 13 | Nova | Semua nunggu kamu. | 31,6 | 1,5 dtk | Datar |
| 14 | Max | (tawa pendek) | 33,9 | 0,5 dtk |  |
| 15 | Max | Oke, kebongkar! | 34,5 | 2,4 dtk | Hangat, penutup |

## Cek sebelum diunduh

- [ ] Semua kalimat ada, dan tidak ada yang diulang.
- [ ] Ada jeda hening di antara paragraf, supaya kalimat bisa dipotong bersih.
- [ ] Tanda gaya seperti "whispers" tidak ikut dibacakan.
- [ ] Suara Max dan Nova tidak tertukar.
- [ ] Angka 5.000 kali berasal dari satu orang, jadi pakai kata "ada satu penguji".

Kalau hanya satu kalimat yang jelek, generate ulang blok itu saja dan simpan sebagai berkas tambahan di folder yang sama.

## Setelah VO ada (dikerjakan Claude)

1. Salin rekaman ke `gitu-3d/audio/perosotan.wav`.
2. Di `gitu-3d/perosotan.js`, tambahkan `vo: 'audio/perosotan.wav'` dan `cut` (detik mulai dan selesai tiap kalimat) pada `direct({ ... })`.
3. Cek lembar cuplikan, render ulang, lalu simpan sebagai `episode/Penguji-perosotan/penguji-perosotan.mp4`.

Bunyi efek sudah ada di video dan tidak perlu direkam.
