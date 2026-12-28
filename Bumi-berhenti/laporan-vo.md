# Laporan VO: Andai Bumi berhenti berputar sedetik?

Video tanpa suara orang berdurasi 58 detik. Yang kurang tinggal rekaman ini: **satu kali Run, 5 blok, satu berkas WAV.** Setelah ada rekamannya, waktu tiap adegan disesuaikan ke suara, lalu video dirender ulang.

## Yang harus dibuat

| | |
|---|---|
| Tempat | Google AI Studio, TTS, mode dua pembicara |
| Gitu | Suara **Puck**, blok 1 sampai 4 |
| Tara | Suara **Achernar**, blok 5 |
| Hasil | Satu berkas WAV, simpan sebagai `Bumi-berhenti/audio/semua.wav` |
| Total bicara | Sekitar 43 detik, di luar jeda |

Salin gaya bicara ke kolom Style, bukan ke teks. Tanda seperti `<whispers>` tetap ikut di teks.

- **Style Gitu:** Cowok 18 tahun, santai, penasaran, ekspresif, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.
- **Style Tara:** Cewek 18 tahun, datar, cuek, sedikit malas, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.

### Blok 1, Gitu (target 5 detik)

```text
Andai Bumi juga berhenti sebentar aja. Sedetik!

<gasp> Kok gitu?!
```

### Blok 2, Gitu (target 21 detik)

```text
Sekarang pun, sebenarnya kita nggak diam.

<surprised> Di Indonesia, tanah ikut berputar hampir seribu tujuh ratus kilometer per jam!

Nggak kerasa, karena kita ikut bergerak bareng Bumi.

Kayak di dalam bus yang mulus.

Nah, kalau ngerem mendadak...

<surprised> Bumi berhenti, tapi isinya tetap melaju ke timur!

Udara sama laut juga ikut melaju.
```

### Blok 3, Gitu (target 8 detik)

```text
<whispers> Tapi, tahu nggak?

Bumi memang lagi melambat.

Tiap seratus tahun, sehari jadi lebih lama sekitar dua milidetik.
```

### Blok 4, Gitu (target 6 detik)

```text
Berarti aku bisa tidur lebih lama dua milidetik!

<laugh> Hal biasa, ternyata luar biasa.
```

### Blok 5, Tara (target 3 detik)

```text
Kamu bakal terlempar.

Tunggu seratus tahun dulu.
```

## Target tiap kalimat

Urutannya mengikuti video. Kolom "Mulai" adalah detik di video sekarang. Lama bicara hanya perkiraan: beda sedikit tidak apa-apa, karena adegan mengikuti rekaman.

| # | Siapa | Kalimat | Mulai | Lama | Cara baca |
|---|---|---|---|---|---|
| 1 | Gitu | Andai Bumi juga berhenti sebentar aja. Sedetik! | 1,7 | 3,4 dtk | Sempoyongan, habis muter-muter |
| 2 | Tara | Kamu bakal terlempar. | 5,6 | 1,5 dtk | Datar |
| 3 | Gitu | (tarikan napas kaget) | 7,5 | 0,5 dtk |  |
| 4 | Gitu | Kok gitu?! | 8,0 | 0,8 dtk | Frasa khas, paling ekspresif |
| 5 | Gitu | Sekarang pun, sebenarnya kita nggak diam. | 9,7 | 2,5 dtk | Mulai menjelaskan |
| 6 | Gitu | Di Indonesia, tanah ikut berputar hampir seribu tujuh ratus kilometer per jam! | 12,7 | 5,2 dtk | Angka dibaca jelas |
| 7 | Gitu | Nggak kerasa, karena kita ikut bergerak bareng Bumi. | 18,9 | 3,4 dtk | Menenangkan |
| 8 | Gitu | Kayak di dalam bus yang mulus. | 22,7 | 1,8 dtk | Santai |
| 9 | Gitu | Nah, kalau ngerem mendadak... | 25,2 | 1,8 dtk | Menggantung, tegang |
| 10 | Gitu | Bumi berhenti, tapi isinya tetap melaju ke timur! | 28,9 | 3,4 dtk | Heboh |
| 11 | Gitu | Udara sama laut juga ikut melaju. | 33,0 | 2,7 dtk | Ngeri |
| 12 | Gitu | Tapi, tahu nggak? | 36,8 | 1,1 dtk | Berbisik |
| 13 | Gitu | Bumi memang lagi melambat. | 38,5 | 1,8 dtk | Membuka rahasia |
| 14 | Gitu | Tiap seratus tahun, sehari jadi lebih lama sekitar dua milidetik. | 40,8 | 4,6 dtk | Angka dibaca jelas |
| 15 | Gitu | Berarti aku bisa tidur lebih lama dua milidetik! | 46,4 | 3,6 dtk | Girang |
| 16 | Tara | Tunggu seratus tahun dulu. | 50,6 | 1,8 dtk | Sangat datar |
| 17 | Gitu | (tawa pendek) | 53,2 | 0,5 dtk |  |
| 18 | Gitu | Hal biasa, ternyata luar biasa. | 53,8 | 2,4 dtk | Hangat, penutup |

## Cek sebelum diunduh

- [ ] Semua kalimat ada, dan tidak ada yang diulang.
- [ ] Ada jeda hening di antara paragraf, supaya kalimat bisa dipotong bersih.
- [ ] Tanda gaya seperti "whispers" tidak ikut dibacakan.
- [ ] Suara Gitu dan Tara tidak tertukar.
- [ ] Bilang "hampir 1.700 kilometer per jam" dan "sekitar dua milidetik"; dua-duanya pembulatan.

Kalau hanya satu kalimat yang jelek, generate ulang blok itu saja dan simpan sebagai berkas tambahan di folder yang sama.

## Setelah VO ada (dikerjakan Claude)

1. Salin rekaman ke `gitu-3d/audio/bumi.wav`.
2. Di `gitu-3d/bumi.js`, tambahkan `vo: 'audio/bumi.wav'` dan `cut` (detik mulai dan selesai tiap kalimat) pada `direct({ ... })`.
3. Cek lembar cuplikan, render ulang, lalu simpan sebagai `Bumi-berhenti/bumi-berhenti.mp4`.

Bunyi efek sudah ada di video dan tidak perlu direkam.
