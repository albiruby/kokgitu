# Laporan VO: Kok lift sering lewat begitu saja?

Video tanpa suara orang berdurasi 46 detik. Yang kurang tinggal rekaman ini: **satu kali Run, 5 blok, satu berkas WAV.** Setelah ada rekamannya, waktu tiap adegan disesuaikan ke suara, lalu video dirender ulang.

## Yang harus dibuat

| | |
|---|---|
| Tempat | Google AI Studio, TTS, mode dua pembicara |
| Gitu | Suara **Puck**, blok 1 sampai 4 |
| Tara | Suara **Achernar**, blok 5 |
| Hasil | Satu berkas WAV, simpan sebagai `Lift/audio/semua.wav` |
| Total bicara | Sekitar 34 detik, di luar jeda |

Salin gaya bicara ke kolom Style, bukan ke teks. Tanda seperti `<whispers>` tetap ikut di teks.

- **Style Gitu:** Cowok 18 tahun, santai, penasaran, ekspresif, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.
- **Style Tara:** Cewek 18 tahun, datar, cuek, sedikit malas, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.

### Blok 1, Gitu (target 4 detik)

```text
Aku mencet duluan, kok lewat aja?!

<gasp> Kok gitu?!
```

### Blok 2, Gitu (target 15 detik)

```text
Lift itu nggak ngelayanin siapa yang mencet duluan.

Biasanya dia beresin satu arah dulu.

Sambil naik, dia ambil yang sama-sama mau naik.

Baru deh balik, jemput yang mau turun.

Kalau ngikutin urutan pencet, dia bolak-balik terus!
```

### Blok 3, Gitu (target 8 detik)

```text
<whispers> Tapi, tahu nggak?

<surprised> Di gedung tertentu, kita pilih lantainya sebelum masuk.

Yang tujuannya mirip dikumpulin di satu lift.
```

### Blok 4, Gitu (target 5 detik)

```text
Kalau aku pencet sepuluh kali?

<laugh> Hal biasa, ternyata luar biasa.
```

### Blok 5, Tara (target 2 detik)

```text
Dia lagi naik.

Sama aja.
```

## Target tiap kalimat

Urutannya mengikuti video. Kolom "Mulai" adalah detik di video sekarang. Lama bicara hanya perkiraan: beda sedikit tidak apa-apa, karena adegan mengikuti rekaman.

| # | Siapa | Kalimat | Mulai | Lama | Cara baca |
|---|---|---|---|---|---|
| 1 | Gitu | Aku mencet duluan, kok lewat aja?! | 1,1 | 2,4 dtk | Kesal, nggak terima |
| 2 | Tara | Dia lagi naik. | 4,0 | 1,3 dtk | Datar |
| 3 | Gitu | (tarikan napas kaget) | 5,7 | 0,5 dtk |  |
| 4 | Gitu | Kok gitu?! | 6,2 | 0,8 dtk | Frasa khas, paling ekspresif |
| 5 | Gitu | Lift itu nggak ngelayanin siapa yang mencet duluan. | 7,8 | 3,2 dtk | Mulai menjelaskan |
| 6 | Gitu | Biasanya dia beresin satu arah dulu. | 11,7 | 2,9 dtk | Jelas, pelan |
| 7 | Gitu | Sambil naik, dia ambil yang sama-sama mau naik. | 15,1 | 3,2 dtk | Menjelaskan |
| 8 | Gitu | Baru deh balik, jemput yang mau turun. | 19,0 | 2,4 dtk | Lega |
| 9 | Gitu | Kalau ngikutin urutan pencet, dia bolak-balik terus! | 22,1 | 3,6 dtk | Heboh |
| 10 | Gitu | Tapi, tahu nggak? | 26,7 | 1,1 dtk | Berbisik |
| 11 | Gitu | Di gedung tertentu, kita pilih lantainya sebelum masuk. | 28,3 | 3,6 dtk | Heran |
| 12 | Gitu | Yang tujuannya mirip dikumpulin di satu lift. | 32,5 | 2,9 dtk | Kagum |
| 13 | Gitu | Kalau aku pencet sepuluh kali? | 36,6 | 2,4 dtk | Penasaran, sambil mencet terus |
| 14 | Tara | Sama aja. | 39,7 | 1,0 dtk | Datar |
| 15 | Gitu | (tawa pendek) | 41,4 | 0,5 dtk |  |
| 16 | Gitu | Hal biasa, ternyata luar biasa. | 42,0 | 2,4 dtk | Hangat, penutup |

## Cek sebelum diunduh

- [ ] Semua kalimat ada, dan tidak ada yang diulang.
- [ ] Ada jeda hening di antara paragraf, supaya kalimat bisa dipotong bersih.
- [ ] Tanda gaya seperti "whispers" tidak ikut dibacakan.
- [ ] Suara Gitu dan Tara tidak tertukar.
- [ ] Aturan tiap gedung bisa beda; yang dijelaskan pola umumnya.

Kalau hanya satu kalimat yang jelek, generate ulang blok itu saja dan simpan sebagai berkas tambahan di folder yang sama.

## Setelah VO ada (dikerjakan Claude)

1. Salin rekaman ke `gitu-3d/audio/lift.wav`.
2. Di `gitu-3d/lift.js`, tambahkan `vo: 'audio/lift.wav'` dan `cut` (detik mulai dan selesai tiap kalimat) pada `direct({ ... })`.
3. Cek lembar cuplikan, render ulang, lalu simpan sebagai `Lift/lift.mp4`.

Bunyi efek sudah ada di video dan tidak perlu direkam.
