# Laporan VO: Andai manusia nggak perlu tidur?

Video tanpa suara orang berdurasi 47 detik. Yang kurang tinggal rekaman ini: **satu kali Run, 5 blok, satu berkas WAV.** Setelah ada rekamannya, waktu tiap adegan disesuaikan ke suara, lalu video dirender ulang.

## Yang harus dibuat

| | |
|---|---|
| Tempat | Google AI Studio, TTS, mode dua pembicara |
| Max | Suara **Puck**, blok 1 sampai 4 |
| Nova | Suara **Achernar**, blok 5 |
| Hasil | Satu berkas WAV, simpan sebagai `episode/Tanpa-tidur/audio/semua.wav` |
| Total bicara | Sekitar 36 detik, di luar jeda |

Salin gaya bicara ke kolom Style, bukan ke teks. Tanda seperti `<whispers>` tetap ikut di teks.

- **Style Max:** Cowok 18 tahun, santai, penasaran, ekspresif, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.
- **Style Nova:** Cewek 18 tahun, datar, cuek, sedikit malas, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.

### Blok 1, Max (target 3 detik)

```text
Andai kita nggak perlu tidur!

<gasp> Bentar, bongkar dulu!
```

### Blok 2, Max (target 15 detik)

```text
Tidur delapan jam sehari itu sepertiga hidup kita.

<surprised> Kalau umurnya tujuh puluh lima, berarti sekitar dua puluh lima tahun di kasur!

Tanpa tidur, warung buka terus dan jalan rame terus.

Listrik sama makanan juga butuh lebih banyak.
```

### Blok 3, Max (target 9 detik)

```text
<whispers> Tapi, tahu nggak?

Waktu kita tidur, otak nggak berhenti kerja!

Dia beresin ingatan hari itu.

Diduga, sekalian buang sampah sisa kerja otak.
```

### Blok 4, Max (target 5 detik)

```text
Berarti aku tidur buat bersih-bersih!

<laugh> Oke, kebongkar!
```

### Blok 5, Nova (target 3 detik)

```text
Pe er-mu tetap numpuk.

Kamarmu belum.
```

## Target tiap kalimat

Urutannya mengikuti video. Kolom "Mulai" adalah detik di video sekarang. Lama bicara hanya perkiraan: beda sedikit tidak apa-apa, karena adegan mengikuti rekaman.

| # | Siapa | Kalimat | Mulai | Lama | Cara baca |
|---|---|---|---|---|---|
| 1 | Max | Andai kita nggak perlu tidur! | 0,9 | 2,0 dtk | Semangat, membayangkan |
| 2 | Nova | Pe er-mu tetap numpuk. | 3,4 | 1,5 dtk | Datar. "PR" dibaca "pe er" |
| 3 | Max | (tarikan napas kaget) | 5,3 | 0,5 dtk |  |
| 4 | Max | Bentar, bongkar dulu! | 5,8 | 0,8 dtk | Frasa khas, paling ekspresif |
| 5 | Max | Tidur delapan jam sehari itu sepertiga hidup kita. | 7,5 | 3,6 dtk | Mulai menjelaskan |
| 6 | Max | Kalau umurnya tujuh puluh lima, berarti sekitar dua puluh lima tahun di kasur! | 11,6 | 5,3 dtk | Kaget |
| 7 | Max | Tanpa tidur, warung buka terus dan jalan rame terus. | 17,7 | 3,2 dtk | Seru |
| 8 | Max | Listrik sama makanan juga butuh lebih banyak. | 21,5 | 2,9 dtk | Mulai ragu |
| 9 | Max | Tapi, tahu nggak? | 25,4 | 1,1 dtk | Berbisik |
| 10 | Max | Waktu kita tidur, otak nggak berhenti kerja! | 27,0 | 2,7 dtk | Takjub |
| 11 | Max | Dia beresin ingatan hari itu. | 30,3 | 2,4 dtk | Menjelaskan |
| 12 | Max | Diduga, sekalian buang sampah sisa kerja otak. | 33,3 | 3,2 dtk | Pelan, ini masih dugaan |
| 13 | Max | Berarti aku tidur buat bersih-bersih! | 37,7 | 2,5 dtk | Bangga |
| 14 | Nova | Kamarmu belum. | 40,8 | 1,1 dtk | Datar |
| 15 | Max | (tawa pendek) | 42,8 | 0,5 dtk |  |
| 16 | Max | Oke, kebongkar! | 43,4 | 2,4 dtk | Hangat, penutup |

## Cek sebelum diunduh

- [ ] Semua kalimat ada, dan tidak ada yang diulang.
- [ ] Ada jeda hening di antara paragraf, supaya kalimat bisa dipotong bersih.
- [ ] Tanda gaya seperti "whispers" tidak ikut dibacakan.
- [ ] Suara Max dan Nova tidak tertukar.
- [ ] Penelitian pembersihan otak dilakukan pada tikus. Angka 25 tahun hasil hitungan 75 dibagi 3. Jangan mengajak penonton mencoba begadang.

Kalau hanya satu kalimat yang jelek, generate ulang blok itu saja dan simpan sebagai berkas tambahan di folder yang sama.

## Setelah VO ada (dikerjakan Claude)

1. Salin rekaman ke `gitu-3d/audio/tidur.wav`.
2. Di `gitu-3d/tidur.js`, tambahkan `vo: 'audio/tidur.wav'` dan `cut` (detik mulai dan selesai tiap kalimat) pada `direct({ ... })`.
3. Cek lembar cuplikan, render ulang, lalu simpan sebagai `episode/Tanpa-tidur/tanpa-tidur.mp4`.

Bunyi efek sudah ada di video dan tidak perlu direkam.
