# Laporan VO: Andai gravitasi Bumi hilang 10 detik?

Video tanpa suara orang berdurasi 49 detik. Yang kurang tinggal rekaman ini: **satu kali Run, 5 blok, satu berkas WAV.** Setelah ada rekamannya, waktu tiap adegan disesuaikan ke suara, lalu video dirender ulang.

## Yang harus dibuat

| | |
|---|---|
| Tempat | Google AI Studio, TTS, mode dua pembicara |
| Gitu | Suara **Puck**, blok 1 sampai 4 |
| Tara | Suara **Achernar**, blok 5 |
| Hasil | Satu berkas WAV, simpan sebagai `Gravitasi/audio/semua.wav` |
| Total bicara | Sekitar 36 detik, di luar jeda |

Salin gaya bicara ke kolom Style, bukan ke teks. Tanda seperti `<whispers>` tetap ikut di teks.

- **Style Gitu:** Cowok 18 tahun, santai, penasaran, ekspresif, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.
- **Style Tara:** Cewek 18 tahun, datar, cuek, sedikit malas, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.

### Blok 1, Gitu (target 4 detik)

```text
Andai gravitasi hilang, aku bisa terbang!

<gasp> Kok gitu?!
```

### Blok 2, Gitu (target 17 detik)

```text
Begitu gravitasinya hilang, nggak ada yang nahan kita.

Putaran Bumi bikin kita pelan-pelan lepas dari tanah.

Dalam sepuluh detik, naiknya sekitar satu setengah meter.

<surprised> Kalau sempat lompat? Bisa lebih dari dua puluh meter!

Air di gelas juga lepas, jadi gumpalan bulat.
```

### Blok 3, Gitu (target 7 detik)

```text
<whispers> Tapi, tahu nggak?

Yang paling bahaya justru detik kesebelas.

<surprised> Gravitasinya balik, semuanya jatuh bareng!
```

### Blok 4, Gitu (target 6 detik)

```text
Kalau gitu, aku pegangan tiang ini!

<laugh> Hal biasa, ternyata luar biasa.
```

### Blok 5, Tara (target 2 detik)

```text
Terus jatuh.

Itu tiang jemuran.
```

## Target tiap kalimat

Urutannya mengikuti video. Kolom "Mulai" adalah detik di video sekarang. Lama bicara hanya perkiraan: beda sedikit tidak apa-apa, karena adegan mengikuti rekaman.

| # | Siapa | Kalimat | Mulai | Lama | Cara baca |
|---|---|---|---|---|---|
| 1 | Gitu | Andai gravitasi hilang, aku bisa terbang! | 0,8 | 2,9 dtk | Girang, sambil lompat-lompat |
| 2 | Tara | Terus jatuh. | 4,2 | 1,0 dtk | Datar |
| 3 | Gitu | (tarikan napas kaget) | 5,5 | 0,5 dtk |  |
| 4 | Gitu | Kok gitu?! | 6,0 | 0,8 dtk | Frasa khas, paling ekspresif |
| 5 | Gitu | Begitu gravitasinya hilang, nggak ada yang nahan kita. | 7,7 | 3,4 dtk | Mulai menjelaskan |
| 6 | Gitu | Putaran Bumi bikin kita pelan-pelan lepas dari tanah. | 11,7 | 3,6 dtk | Pelan, melayang |
| 7 | Gitu | Dalam sepuluh detik, naiknya sekitar satu setengah meter. | 16,0 | 3,8 dtk | Angka dibaca jelas |
| 8 | Gitu | Kalau sempat lompat? Bisa lebih dari dua puluh meter! | 20,5 | 3,6 dtk | Heboh |
| 9 | Gitu | Air di gelas juga lepas, jadi gumpalan bulat. | 24,9 | 3,1 dtk | Kagum |
| 10 | Gitu | Tapi, tahu nggak? | 29,0 | 1,1 dtk | Berbisik |
| 11 | Gitu | Yang paling bahaya justru detik kesebelas. | 30,6 | 2,7 dtk | Tegang |
| 12 | Gitu | Gravitasinya balik, semuanya jatuh bareng! | 33,9 | 2,9 dtk | Heboh |
| 13 | Gitu | Kalau gitu, aku pegangan tiang ini! | 38,8 | 2,7 dtk | Yakin, sok aman |
| 14 | Tara | Itu tiang jemuran. | 42,1 | 1,5 dtk | Datar |
| 15 | Gitu | (tawa pendek) | 44,5 | 0,5 dtk |  |
| 16 | Gitu | Hal biasa, ternyata luar biasa. | 45,1 | 2,4 dtk | Hangat, penutup |

## Cek sebelum diunduh

- [ ] Semua kalimat ada, dan tidak ada yang diulang.
- [ ] Ada jeda hening di antara paragraf, supaya kalimat bisa dipotong bersih.
- [ ] Tanda gaya seperti "whispers" tidak ikut dibacakan.
- [ ] Suara Gitu dan Tara tidak tertukar.
- [ ] Ini andai-andai. Angka 1,5 meter dan 20 meter hasil hitungan sendiri dari putaran Bumi di khatulistiwa dan lompatan sekitar 2,5 meter per detik.

Kalau hanya satu kalimat yang jelek, generate ulang blok itu saja dan simpan sebagai berkas tambahan di folder yang sama.

## Setelah VO ada (dikerjakan Claude)

1. Salin rekaman ke `gitu-3d/audio/gravitasi.wav`.
2. Di `gitu-3d/gravitasi.js`, tambahkan `vo: 'audio/gravitasi.wav'` dan `cut` (detik mulai dan selesai tiap kalimat) pada `direct({ ... })`.
3. Cek lembar cuplikan, render ulang, lalu simpan sebagai `Gravitasi/gravitasi.mp4`.

Bunyi efek sudah ada di video dan tidak perlu direkam.
