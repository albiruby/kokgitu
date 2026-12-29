# Laporan VO: Andai gravitasi Bumi hilang 10 detik?

Video tanpa suara orang berdurasi 49 detik. Yang kurang tinggal rekaman ini: **satu kali Run, 5 blok, satu berkas WAV.** Setelah ada rekamannya, waktu tiap adegan disesuaikan ke suara, lalu video dirender ulang.

## Yang harus dibuat

| | |
|---|---|
| Tempat | Google AI Studio, TTS, mode dua pembicara |
| Max | Suara **Puck**, blok 1 sampai 4 |
| Nova | Suara **Achernar**, blok 5 |
| Hasil | Satu berkas WAV, simpan sebagai `episode/Gravitasi/audio/semua.wav` |
| Total bicara | Sekitar 36 detik, di luar jeda |

Salin gaya bicara ke kolom Style, bukan ke teks. Tanda seperti `<whispers>` tetap ikut di teks.

- **Style Max:** Cowok 18 tahun, santai, penasaran, ekspresif, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.
- **Style Nova:** Cewek 18 tahun, datar, cuek, sedikit malas, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.

### Blok 1, Max (target 4 detik)

```text
Andai gravitasi hilang, aku bisa terbang!

<gasp> Bentar, bongkar dulu!
```

### Blok 2, Max (target 17 detik)

```text
Begitu gravitasinya hilang, nggak ada yang nahan kita.

Putaran Bumi bikin kita pelan-pelan lepas dari tanah.

Dalam sepuluh detik, naiknya sekitar satu setengah meter.

<surprised> Kalau sempat lompat? Bisa lebih dari dua puluh meter!

Air di gelas juga lepas, jadi gumpalan bulat.
```

### Blok 3, Max (target 7 detik)

```text
<whispers> Tapi, tahu nggak?

Yang paling bahaya justru detik kesebelas.

<surprised> Gravitasinya balik, semuanya jatuh bareng!
```

### Blok 4, Max (target 6 detik)

```text
Kalau gitu, aku pegangan tiang ini!

<laugh> Oke, kebongkar!
```

### Blok 5, Nova (target 2 detik)

```text
Terus jatuh.

Itu tiang jemuran.
```

## Target tiap kalimat

Urutannya mengikuti video. Kolom "Mulai" adalah detik di video sekarang. Lama bicara hanya perkiraan: beda sedikit tidak apa-apa, karena adegan mengikuti rekaman.

| # | Siapa | Kalimat | Mulai | Lama | Cara baca |
|---|---|---|---|---|---|
| 1 | Max | Andai gravitasi hilang, aku bisa terbang! | 0,8 | 2,9 dtk | Girang, sambil lompat-lompat |
| 2 | Nova | Terus jatuh. | 4,2 | 1,0 dtk | Datar |
| 3 | Max | (tarikan napas kaget) | 5,5 | 0,5 dtk |  |
| 4 | Max | Bentar, bongkar dulu! | 6,0 | 0,8 dtk | Frasa khas, paling ekspresif |
| 5 | Max | Begitu gravitasinya hilang, nggak ada yang nahan kita. | 7,7 | 3,4 dtk | Mulai menjelaskan |
| 6 | Max | Putaran Bumi bikin kita pelan-pelan lepas dari tanah. | 11,7 | 3,6 dtk | Pelan, melayang |
| 7 | Max | Dalam sepuluh detik, naiknya sekitar satu setengah meter. | 16,0 | 3,8 dtk | Angka dibaca jelas |
| 8 | Max | Kalau sempat lompat? Bisa lebih dari dua puluh meter! | 20,5 | 3,6 dtk | Heboh |
| 9 | Max | Air di gelas juga lepas, jadi gumpalan bulat. | 24,9 | 3,1 dtk | Kagum |
| 10 | Max | Tapi, tahu nggak? | 29,0 | 1,1 dtk | Berbisik |
| 11 | Max | Yang paling bahaya justru detik kesebelas. | 30,6 | 2,7 dtk | Tegang |
| 12 | Max | Gravitasinya balik, semuanya jatuh bareng! | 33,9 | 2,9 dtk | Heboh |
| 13 | Max | Kalau gitu, aku pegangan tiang ini! | 38,8 | 2,7 dtk | Yakin, sok aman |
| 14 | Nova | Itu tiang jemuran. | 42,1 | 1,5 dtk | Datar |
| 15 | Max | (tawa pendek) | 44,5 | 0,5 dtk |  |
| 16 | Max | Oke, kebongkar! | 45,1 | 2,4 dtk | Hangat, penutup |

## Cek sebelum diunduh

- [ ] Semua kalimat ada, dan tidak ada yang diulang.
- [ ] Ada jeda hening di antara paragraf, supaya kalimat bisa dipotong bersih.
- [ ] Tanda gaya seperti "whispers" tidak ikut dibacakan.
- [ ] Suara Max dan Nova tidak tertukar.
- [ ] Ini andai-andai. Angka 1,5 meter dan 20 meter hasil hitungan sendiri dari putaran Bumi di khatulistiwa dan lompatan sekitar 2,5 meter per detik.

Kalau hanya satu kalimat yang jelek, generate ulang blok itu saja dan simpan sebagai berkas tambahan di folder yang sama.

## Setelah VO ada (dikerjakan Claude)

1. Salin rekaman ke `gitu-3d/audio/gravitasi.wav`.
2. Di `gitu-3d/gravitasi.js`, tambahkan `vo: 'audio/gravitasi.wav'` dan `cut` (detik mulai dan selesai tiap kalimat) pada `direct({ ... })`.
3. Cek lembar cuplikan, render ulang, lalu simpan sebagai `episode/Gravitasi/gravitasi.mp4`.

Bunyi efek sudah ada di video dan tidak perlu direkam.
