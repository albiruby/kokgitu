# Laporan VO: Ada orang yang kerjanya nyeruput kopi?

Video tanpa suara orang berdurasi 61 detik. Yang kurang tinggal rekaman ini: **satu kali Run, 5 blok, satu berkas WAV.** Setelah ada rekamannya, waktu tiap adegan disesuaikan ke suara, lalu video dirender ulang.

## Yang harus dibuat

| | |
|---|---|
| Tempat | Google AI Studio, TTS, mode dua pembicara |
| Max | Suara **Puck**, blok 1 sampai 4 |
| Nova | Suara **Achernar**, blok 5 |
| Hasil | Satu berkas WAV, simpan sebagai `episode/Nyeruput-kopi/audio/semua.wav` |
| Total bicara | Sekitar 44 detik, di luar jeda |

Salin gaya bicara ke kolom Style, bukan ke teks. Tanda seperti `<whispers>` tetap ikut di teks.

- **Style Max:** Cowok 18 tahun, santai, penasaran, ekspresif, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.
- **Style Nova:** Cewek 18 tahun, datar, cuek, sedikit malas, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.

### Blok 1, Max (target 6 detik)

```text
Ih, siapa sih yang minum kopi berisik banget?

<surprised> Hah? Nyeruput kopi itu kerjaan?

<gasp> Bentar, bongkar dulu!
```

### Blok 2, Max (target 14 detik)

```text
Salah satunya namanya Q Grader.

Tugasnya, menilai kualitas kopi.

Pertama, dicium.

Terus, diseruput dari sendok.

<excited> Berisiknya memang disengaja!

Kopinya jadi nyebar di mulut, dan aromanya naik ke hidung.
```

### Blok 3, Max (target 14 detik)

```text
Soalnya, rasa kopi itu gabungan lidah sama hidung.

<whispers> Tapi, tahu nggak?

<surprised> Habis diseruput, kopinya boleh dibuang lagi!

Biar nggak kebanyakan kafein.

Kursusnya aja enam hari.

Ujiannya sembilan, dan semuanya harus lulus!
```

### Blok 4, Max (target 6 detik)

```text
Sini, aku juga bisa!

<confused> Hmm... rasanya kayak tanah.

<laugh> Oke, kebongkar!
```

### Blok 5, Nova (target 3 detik)

```text
Itu lagi kerja.

Itu air bekas cuci sendok.
```

## Target tiap kalimat

Urutannya mengikuti video. Kolom "Mulai" adalah detik di video sekarang. Lama bicara hanya perkiraan: beda sedikit tidak apa-apa, karena adegan mengikuti rekaman.

| # | Siapa | Kalimat | Mulai | Lama | Cara baca |
|---|---|---|---|---|---|
| 1 | Max | Ih, siapa sih yang minum kopi berisik banget? | 1,4 | 2,9 dtk | Terganggu |
| 2 | Nova | Itu lagi kerja. | 4,7 | 1,3 dtk | Datar |
| 3 | Max | Hah? Nyeruput kopi itu kerjaan? | 6,4 | 2,2 dtk | Nggak percaya |
| 4 | Max | (tarikan napas kaget) | 8,9 | 0,4 dtk |  |
| 5 | Max | Bentar, bongkar dulu! | 9,4 | 0,8 dtk | Frasa khas, paling ekspresif |
| 6 | Max | Salah satunya namanya Q Grader. | 11,1 | 2,0 dtk | "Kyu greder" |
| 7 | Max | Tugasnya, menilai kualitas kopi. | 13,5 | 2,5 dtk | Jelas |
| 8 | Max | Pertama, dicium. | 16,5 | 1,3 dtk | Tenang |
| 9 | Max | Terus, diseruput dari sendok. | 18,7 | 2,0 dtk | Mulai semangat |
| 10 | Max | Berisiknya memang disengaja! | 22,5 | 2,0 dtk | Seru |
| 11 | Max | Kopinya jadi nyebar di mulut, dan aromanya naik ke hidung. | 25,0 | 3,8 dtk | Menjelaskan, pelan |
| 12 | Max | Soalnya, rasa kopi itu gabungan lidah sama hidung. | 29,5 | 3,4 dtk | Yakin |
| 13 | Max | Tapi, tahu nggak? | 33,7 | 1,1 dtk | Berbisik |
| 14 | Max | Habis diseruput, kopinya boleh dibuang lagi! | 35,4 | 3,1 dtk | Heran |
| 15 | Max | Biar nggak kebanyakan kafein. | 38,8 | 2,0 dtk | Santai |
| 16 | Max | Kursusnya aja enam hari. | 41,5 | 1,8 dtk | Kagum |
| 17 | Max | Ujiannya sembilan, dan semuanya harus lulus! | 43,8 | 3,1 dtk | Makin kagum |
| 18 | Max | Sini, aku juga bisa! | 47,9 | 1,7 dtk | Sok jago |
| 19 | Max | Hmm... rasanya kayak tanah. | 51,3 | 1,5 dtk | Bingung |
| 20 | Nova | Itu air bekas cuci sendok. | 53,4 | 2,0 dtk | Datar |
| 21 | Max | (tawa pendek) | 56,3 | 0,5 dtk | Tawa pasrah |
| 22 | Max | Oke, kebongkar! | 56,9 | 2,4 dtk | Hangat, penutup |

## Cek sebelum diunduh

- [ ] Semua kalimat ada, dan tidak ada yang diulang.
- [ ] Ada jeda hening di antara paragraf, supaya kalimat bisa dipotong bersih.
- [ ] Tanda gaya seperti "whispers" tidak ikut dibacakan.
- [ ] Suara Max dan Nova tidak tertukar.
- [ ] "Q Grader" dibaca "kyu greder", dan kata "boleh dibuang" tidak berubah jadi "harus dibuang".

Kalau hanya satu kalimat yang jelek, generate ulang blok itu saja dan simpan sebagai berkas tambahan di folder yang sama.

## Setelah VO ada (dikerjakan Claude)

1. Salin rekaman ke `gitu-3d/audio/kopi.wav`.
2. Di `gitu-3d/kopi.js`, tambahkan `vo: 'audio/kopi.wav'` dan `cut` (detik mulai dan selesai tiap kalimat) pada `direct({ ... })`.
3. Cek lembar cuplikan, render ulang, lalu simpan sebagai `episode/Nyeruput-kopi/nyeruput-kopi.mp4`.

Bunyi efek sudah ada di video dan tidak perlu direkam.
