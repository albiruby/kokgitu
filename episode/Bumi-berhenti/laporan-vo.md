# Laporan VO: Andai Bumi berhenti berputar sedetik?

Video tanpa suara orang berdurasi 58 detik. Yang kurang tinggal rekaman ini: **satu kali Run, 5 blok, satu berkas WAV.** Setelah ada rekamannya, waktu tiap adegan disesuaikan ke suara, lalu video dirender ulang.

## Yang harus dibuat

| | |
|---|---|
| Tempat | Google AI Studio, TTS, mode dua pembicara |
| Max | Suara **Puck**, blok 1 sampai 4 |
| Nova | Suara **Achernar**, blok 5 |
| Hasil | Satu berkas WAV, simpan sebagai `episode/Bumi-berhenti/audio/semua.wav` |
| Total bicara | Sekitar 43 detik, di luar jeda |

Salin gaya bicara ke kolom Style, bukan ke teks. Tanda seperti `<whispers>` tetap ikut di teks.

- **Style Max:** Cowok 18 tahun, santai, penasaran, ekspresif, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.
- **Style Nova:** Cewek 18 tahun, datar, cuek, sedikit malas, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.

### Blok 1, Max (target 5 detik)

```text
Andai Bumi juga berhenti sebentar aja. Sedetik!

<gasp> Bentar, bongkar dulu!
```

### Blok 2, Max (target 21 detik)

```text
Sekarang pun, sebenarnya kita nggak diam.

<surprised> Di Indonesia, tanah ikut berputar hampir seribu tujuh ratus kilometer per jam!

Nggak kerasa, karena kita ikut bergerak bareng Bumi.

Kayak di dalam bus yang mulus.

Nah, kalau ngerem mendadak...

<surprised> Bumi berhenti, tapi isinya tetap melaju ke timur!

Udara sama laut juga ikut melaju.
```

### Blok 3, Max (target 8 detik)

```text
<whispers> Tapi, tahu nggak?

Bumi memang lagi melambat.

Tiap seratus tahun, sehari jadi lebih lama sekitar dua milidetik.
```

### Blok 4, Max (target 6 detik)

```text
Berarti aku bisa tidur lebih lama dua milidetik!

<laugh> Oke, kebongkar!
```

### Blok 5, Nova (target 3 detik)

```text
Kamu bakal terlempar.

Tunggu seratus tahun dulu.
```

## Target tiap kalimat

Urutannya mengikuti video. Kolom "Mulai" adalah detik di video sekarang. Lama bicara hanya perkiraan: beda sedikit tidak apa-apa, karena adegan mengikuti rekaman.

| # | Siapa | Kalimat | Mulai | Lama | Cara baca |
|---|---|---|---|---|---|
| 1 | Max | Andai Bumi juga berhenti sebentar aja. Sedetik! | 1,7 | 3,4 dtk | Sempoyongan, habis muter-muter |
| 2 | Nova | Kamu bakal terlempar. | 5,6 | 1,5 dtk | Datar |
| 3 | Max | (tarikan napas kaget) | 7,5 | 0,5 dtk |  |
| 4 | Max | Bentar, bongkar dulu! | 8,0 | 0,8 dtk | Frasa khas, paling ekspresif |
| 5 | Max | Sekarang pun, sebenarnya kita nggak diam. | 9,7 | 2,5 dtk | Mulai menjelaskan |
| 6 | Max | Di Indonesia, tanah ikut berputar hampir seribu tujuh ratus kilometer per jam! | 12,7 | 5,2 dtk | Angka dibaca jelas |
| 7 | Max | Nggak kerasa, karena kita ikut bergerak bareng Bumi. | 18,9 | 3,4 dtk | Menenangkan |
| 8 | Max | Kayak di dalam bus yang mulus. | 22,7 | 1,8 dtk | Santai |
| 9 | Max | Nah, kalau ngerem mendadak... | 25,2 | 1,8 dtk | Menggantung, tegang |
| 10 | Max | Bumi berhenti, tapi isinya tetap melaju ke timur! | 28,9 | 3,4 dtk | Heboh |
| 11 | Max | Udara sama laut juga ikut melaju. | 33,0 | 2,7 dtk | Ngeri |
| 12 | Max | Tapi, tahu nggak? | 36,8 | 1,1 dtk | Berbisik |
| 13 | Max | Bumi memang lagi melambat. | 38,5 | 1,8 dtk | Membuka rahasia |
| 14 | Max | Tiap seratus tahun, sehari jadi lebih lama sekitar dua milidetik. | 40,8 | 4,6 dtk | Angka dibaca jelas |
| 15 | Max | Berarti aku bisa tidur lebih lama dua milidetik! | 46,4 | 3,6 dtk | Girang |
| 16 | Nova | Tunggu seratus tahun dulu. | 50,6 | 1,8 dtk | Sangat datar |
| 17 | Max | (tawa pendek) | 53,2 | 0,5 dtk |  |
| 18 | Max | Oke, kebongkar! | 53,8 | 2,4 dtk | Hangat, penutup |

## Cek sebelum diunduh

- [ ] Semua kalimat ada, dan tidak ada yang diulang.
- [ ] Ada jeda hening di antara paragraf, supaya kalimat bisa dipotong bersih.
- [ ] Tanda gaya seperti "whispers" tidak ikut dibacakan.
- [ ] Suara Max dan Nova tidak tertukar.
- [ ] Bilang "hampir 1.700 kilometer per jam" dan "sekitar dua milidetik"; dua-duanya pembulatan.

Kalau hanya satu kalimat yang jelek, generate ulang blok itu saja dan simpan sebagai berkas tambahan di folder yang sama.

## Setelah VO ada (dikerjakan Claude)

1. Salin rekaman ke `gitu-3d/audio/bumi.wav`.
2. Di `gitu-3d/bumi.js`, tambahkan `vo: 'audio/bumi.wav'` dan `cut` (detik mulai dan selesai tiap kalimat) pada `direct({ ... })`.
3. Cek lembar cuplikan, render ulang, lalu simpan sebagai `episode/Bumi-berhenti/bumi-berhenti.mp4`.

Bunyi efek sudah ada di video dan tidak perlu direkam.
