# Laporan VO: Kenalan sama Gitu

Video tanpa suara orang berdurasi 45 detik. Yang kurang tinggal rekaman ini: **satu kali Run, 5 blok, satu berkas WAV.** Setelah ada rekamannya, waktu tiap adegan disesuaikan ke suara, lalu video dirender ulang.

## Yang harus dibuat

| | |
|---|---|
| Tempat | Google AI Studio, TTS, mode dua pembicara |
| Gitu | Suara **Puck**, blok 1 sampai 4 |
| Tara | Suara **Achernar**, blok 5 |
| Hasil | Satu berkas WAV, simpan sebagai `Teaser/audio/semua.wav` |
| Total bicara | Sekitar 32 detik, di luar jeda |

Salin gaya bicara ke kolom Style, bukan ke teks. Tanda seperti `<whispers>` tetap ikut di teks.

- **Style Gitu:** Cowok 18 tahun, santai, penasaran, ekspresif, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.
- **Style Tara:** Cewek 18 tahun, datar, cuek, sedikit malas, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.

### Blok 1, Gitu (target 3 detik)

```text
<surprised> Eh? Kamu berhenti scroll?

<gasp> Kok gitu?!
```

### Blok 2, Gitu (target 7 detik)

```text
<excited> Kenalin, aku Gitu!

Aku gampang penasaran.

Gampang panik juga!

Soalnya, hal biasa itu aneh!
```

### Blok 3, Gitu (target 7 detik)

```text
Kok keripik banyak anginnya?

Kok nguap bisa nular?

Andai gravitasi hilang?

<surprised> Ada yang kerjanya nyium ketiak?!
```

### Blok 4, Gitu (target 11 detik)

```text
Ini Tara, temanku.

Dia nggak pernah heran.

Suka mikir "kok gitu?" juga? Berarti kita satu geng!

<excited> Ikutin, ya! Kita cari tahu bareng.

<laugh> Hal biasa, ternyata luar biasa.
```

### Blok 5, Tara (target 4 detik)

```text
Kepencet, kali.

Ya emang gitu.

Dia nggak bakal berhenti nanya.
```

## Target tiap kalimat

Urutannya mengikuti video. Kolom "Mulai" adalah detik di video sekarang. Lama bicara hanya perkiraan: beda sedikit tidak apa-apa, karena adegan mengikuti rekaman.

| # | Siapa | Kalimat | Mulai | Lama | Cara baca |
|---|---|---|---|---|---|
| 1 | Gitu | Eh? Kamu berhenti scroll? | 0,8 | 1,5 dtk | Ke penonton, curiga sambil ngintip |
| 2 | Tara | Kepencet, kali. | 2,7 | 1,1 dtk | Datar |
| 3 | Gitu | (tarikan napas kaget) | 4,3 | 0,5 dtk |  |
| 4 | Gitu | Kok gitu?! | 4,8 | 0,8 dtk | Frasa khas, paling ekspresif |
| 5 | Gitu | Kenalin, aku Gitu! | 6,4 | 1,5 dtk | Ceria, bangga |
| 6 | Gitu | Aku gampang penasaran. | 8,9 | 1,7 dtk | Santai, ngaku |
| 7 | Gitu | Gampang panik juga! | 11,5 | 1,3 dtk | Panik beneran |
| 8 | Gitu | Soalnya, hal biasa itu aneh! | 13,4 | 2,2 dtk | Semangat, kayak buka rahasia |
| 9 | Gitu | Kok keripik banyak anginnya? | 16,0 | 1,8 dtk | Heran, cepat |
| 10 | Gitu | Kok nguap bisa nular? | 18,3 | 1,5 dtk | Heran, cepat |
| 11 | Gitu | Andai gravitasi hilang? | 20,2 | 1,8 dtk | Berkhayal |
| 12 | Gitu | Ada yang kerjanya nyium ketiak?! | 22,4 | 2,2 dtk | Nggak percaya |
| 13 | Gitu | Ini Tara, temanku. | 25,3 | 1,5 dtk | Bangga ngenalin |
| 14 | Gitu | Dia nggak pernah heran. | 27,6 | 1,5 dtk | Setengah berbisik |
| 15 | Tara | Ya emang gitu. | 29,6 | 1,1 dtk | Frasa khas Tara, sangat datar |
| 16 | Gitu | Suka mikir "kok gitu?" juga? Berarti kita satu geng! | 31,5 | 3,2 dtk | Hangat, ngajak |
| 17 | Gitu | Ikutin, ya! Kita cari tahu bareng. | 35,2 | 2,4 dtk | Semangat |
| 18 | Tara | Dia nggak bakal berhenti nanya. | 38,1 | 2,0 dtk | Datar, pasrah |
| 19 | Gitu | (tawa pendek) | 40,7 | 0,5 dtk |  |
| 20 | Gitu | Hal biasa, ternyata luar biasa. | 41,3 | 2,4 dtk | Hangat, penutup |

## Cek sebelum diunduh

- [ ] Semua kalimat ada, dan tidak ada yang diulang.
- [ ] Ada jeda hening di antara paragraf, supaya kalimat bisa dipotong bersih.
- [ ] Tanda gaya seperti "whispers" tidak ikut dibacakan.
- [ ] Suara Gitu dan Tara tidak tertukar.
- [ ] "Kok gitu?!" dan "Ya emang gitu" itu frasa khas channel, jadi ambil yang paling enak didengar.

Kalau hanya satu kalimat yang jelek, generate ulang blok itu saja dan simpan sebagai berkas tambahan di folder yang sama.

## Setelah VO ada (dikerjakan Claude)

1. Salin rekaman ke `gitu-3d/audio/teaser.wav`.
2. Di `gitu-3d/teaser.js`, tambahkan `vo: 'audio/teaser.wav'` dan `cut` (detik mulai dan selesai tiap kalimat) pada `direct({ ... })`.
3. Cek lembar cuplikan, render ulang, lalu simpan sebagai `Teaser/teaser.mp4`.

Bunyi efek sudah ada di video dan tidak perlu direkam.
