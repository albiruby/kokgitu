# Laporan VO: Ada orang yang kerjanya bikin suara langkah kaki?

Video tanpa suara orang berdurasi 43 detik. Yang kurang tinggal rekaman ini: **satu kali Run, 5 blok, satu berkas WAV.** Setelah ada rekamannya, waktu tiap adegan disesuaikan ke suara, lalu video dirender ulang.

## Yang harus dibuat

| | |
|---|---|
| Tempat | Google AI Studio, TTS, mode dua pembicara |
| Gitu | Suara **Puck**, blok 1 sampai 4 |
| Tara | Suara **Achernar**, blok 5 |
| Hasil | Satu berkas WAV, simpan sebagai `Foley/audio/semua.wav` |
| Total bicara | Sekitar 31 detik, di luar jeda |

Salin gaya bicara ke kolom Style, bukan ke teks. Tanda seperti `<whispers>` tetap ikut di teks.

- **Style Gitu:** Cowok 18 tahun, santai, penasaran, ekspresif, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.
- **Style Tara:** Cewek 18 tahun, datar, cuek, sedikit malas, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.

### Blok 1, Gitu (target 3 detik)

```text
<excited> Wih, suara langkahnya keren banget!

<gasp> Kok gitu?!
```

### Blok 2, Gitu (target 12 detik)

```text
Ada kerjaan namanya Foley artist.

Mereka nonton filmnya, terus bikin ulang suaranya.

<excited> Suara kuda? Bisa pakai batok kelapa!

<surprised> Jalan di salju? Bisa pakai tepung maizena!
```

### Blok 3, Gitu (target 8 detik)

```text
<whispers> Tapi, tahu nggak?

Namanya dari Jack Foley, perintisnya di Hollywood.

Jadi, suara yang kamu kira asli bisa aja dibikin belakangan.
```

### Blok 4, Gitu (target 5 detik)

```text
<surprised> Lho? Kok langkahku bunyi kuda?

<laugh> Hal biasa, ternyata luar biasa.
```

### Blok 5, Tara (target 3 detik)

```text
Itu bukan suara kakinya.

Biar keren.
```

## Target tiap kalimat

Urutannya mengikuti video. Kolom "Mulai" adalah detik di video sekarang. Lama bicara hanya perkiraan: beda sedikit tidak apa-apa, karena adegan mengikuti rekaman.

| # | Siapa | Kalimat | Mulai | Lama | Cara baca |
|---|---|---|---|---|---|
| 1 | Gitu | Wih, suara langkahnya keren banget! | 1,0 | 2,2 dtk | Kagum |
| 2 | Tara | Itu bukan suara kakinya. | 3,7 | 2,0 dtk | Datar |
| 3 | Gitu | (tarikan napas kaget) | 6,1 | 0,5 dtk |  |
| 4 | Gitu | Kok gitu?! | 6,6 | 0,8 dtk | Frasa khas, paling ekspresif |
| 5 | Gitu | Ada kerjaan namanya Foley artist. | 8,3 | 2,4 dtk | Jelas; "Foley" dibaca "foli" |
| 6 | Gitu | Mereka nonton filmnya, terus bikin ulang suaranya. | 11,0 | 3,2 dtk | Menjelaskan |
| 7 | Gitu | Suara kuda? Bisa pakai batok kelapa! | 14,8 | 2,9 dtk | Seru |
| 8 | Gitu | Jalan di salju? Bisa pakai tepung maizena! | 18,8 | 3,1 dtk | Takjub |
| 9 | Gitu | Tapi, tahu nggak? | 22,9 | 1,1 dtk | Berbisik |
| 10 | Gitu | Namanya dari Jack Foley, perintisnya di Hollywood. | 24,5 | 3,1 dtk | Bercerita |
| 11 | Gitu | Jadi, suara yang kamu kira asli bisa aja dibikin belakangan. | 28,1 | 4,3 dtk | Pelan, membuat penasaran |
| 12 | Gitu | Lho? Kok langkahku bunyi kuda? | 35,0 | 1,8 dtk | Bingung |
| 13 | Tara | Biar keren. | 37,3 | 1,0 dtk | Datar, puas |
| 14 | Gitu | (tawa pendek) | 38,7 | 0,5 dtk |  |
| 15 | Gitu | Hal biasa, ternyata luar biasa. | 39,3 | 2,4 dtk | Hangat, penutup |

## Cek sebelum diunduh

- [ ] Semua kalimat ada, dan tidak ada yang diulang.
- [ ] Ada jeda hening di antara paragraf, supaya kalimat bisa dipotong bersih.
- [ ] Tanda gaya seperti "whispers" tidak ikut dibacakan.
- [ ] Suara Gitu dan Tara tidak tertukar.
- [ ] "Foley" dibaca "foli".

Kalau hanya satu kalimat yang jelek, generate ulang blok itu saja dan simpan sebagai berkas tambahan di folder yang sama.

## Setelah VO ada (dikerjakan Claude)

1. Salin rekaman ke `gitu-3d/audio/foley.wav`.
2. Di `gitu-3d/foley.js`, tambahkan `vo: 'audio/foley.wav'` dan `cut` (detik mulai dan selesai tiap kalimat) pada `direct({ ... })`.
3. Cek lembar cuplikan, render ulang, lalu simpan sebagai `Foley/foley.mp4`.

Bunyi efek sudah ada di video dan tidak perlu direkam.
