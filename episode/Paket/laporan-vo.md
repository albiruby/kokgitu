# Laporan VO: Kok paket bisa sampai secepat itu?

Video tanpa suara orang berdurasi 46 detik. Yang kurang tinggal rekaman ini: **satu kali Run, 5 blok, satu berkas WAV.** Setelah ada rekamannya, waktu tiap adegan disesuaikan ke suara, lalu video dirender ulang.

## Yang harus dibuat

| | |
|---|---|
| Tempat | Google AI Studio, TTS, mode dua pembicara |
| Max | Suara **Puck**, blok 1 sampai 4 |
| Nova | Suara **Achernar**, blok 5 |
| Hasil | Satu berkas WAV, simpan sebagai `episode/Paket/audio/semua.wav` |
| Total bicara | Sekitar 34 detik, di luar jeda |

Salin gaya bicara ke kolom Style, bukan ke teks. Tanda seperti `<whispers>` tetap ikut di teks.

- **Style Max:** Cowok 18 tahun, santai, penasaran, ekspresif, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.
- **Style Nova:** Cewek 18 tahun, datar, cuek, sedikit malas, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.

### Blok 1, Max (target 5 detik)

```text
<surprised> Hah? Baru pesan kemarin, udah sampai?

Tapi kan jauh banget!

<gasp> Bentar, bongkar dulu!
```

### Blok 2, Max (target 12 detik)

```text
Paketmu dijemput, terus dikumpulin di gudang besar, namanya hab.

Di situ, paket disortir sesuai tujuan.

Terus berangkat bareng-bareng ke hab berikutnya.

Terakhir, kurir nganter ke rumah.
```

### Blok 3, Max (target 10 detik)

```text
<whispers> Tapi, tahu nggak?

<surprised> Paketmu bisa mampir ke kota yang nggak searah!

Soalnya, dikumpulin di satu titik bisa lebih efisien.

Alurnya beda-beda tiap ekspedisi, ya.
```

### Blok 4, Max (target 5 detik)

```text
Akhirnya! Isinya... kaus kaki bayi?!

<laugh> Oke, kebongkar!
```

### Blok 5, Nova (target 2 detik)

```text
Kan ada yang nganter.

Lagi?
```

## Target tiap kalimat

Urutannya mengikuti video. Kolom "Mulai" adalah detik di video sekarang. Lama bicara hanya perkiraan: beda sedikit tidak apa-apa, karena adegan mengikuti rekaman.

| # | Siapa | Kalimat | Mulai | Lama | Cara baca |
|---|---|---|---|---|---|
| 1 | Max | Hah? Baru pesan kemarin, udah sampai? | 1,3 | 2,5 dtk | Kaget senang |
| 2 | Nova | Kan ada yang nganter. | 4,3 | 1,3 dtk | Datar |
| 3 | Max | Tapi kan jauh banget! | 6,0 | 1,5 dtk | Nggak terima |
| 4 | Max | (tarikan napas kaget) | 7,8 | 0,4 dtk |  |
| 5 | Max | Bentar, bongkar dulu! | 8,3 | 0,8 dtk | Frasa khas, paling ekspresif |
| 6 | Max | Paketmu dijemput, terus dikumpulin di gudang besar, namanya hab. | 10,0 | 3,9 dtk | "Hub" dibaca "hab" |
| 7 | Max | Di situ, paket disortir sesuai tujuan. | 14,4 | 2,9 dtk | Jelas |
| 8 | Max | Terus berangkat bareng-bareng ke hab berikutnya. | 17,9 | 2,9 dtk | Semangat |
| 9 | Max | Terakhir, kurir nganter ke rumah. | 21,2 | 2,0 dtk | Tuntas |
| 10 | Max | Tapi, tahu nggak? | 23,9 | 1,1 dtk | Berbisik |
| 11 | Max | Paketmu bisa mampir ke kota yang nggak searah! | 25,5 | 2,9 dtk | Heran |
| 12 | Max | Soalnya, dikumpulin di satu titik bisa lebih efisien. | 28,9 | 3,8 dtk | Menjelaskan, pelan |
| 13 | Max | Alurnya beda-beda tiap ekspedisi, ya. | 33,2 | 2,7 dtk | Santai |
| 14 | Max | Akhirnya! Isinya... kaus kaki bayi?! | 37,2 | 2,4 dtk | Girang, lalu bingung |
| 15 | Nova | Lagi? | 40,0 | 0,6 dtk | Sangat datar |
| 16 | Max | (tawa pendek) | 41,0 | 0,5 dtk |  |
| 17 | Max | Oke, kebongkar! | 41,6 | 2,4 dtk | Hangat, penutup |

## Cek sebelum diunduh

- [ ] Semua kalimat ada, dan tidak ada yang diulang.
- [ ] Ada jeda hening di antara paragraf, supaya kalimat bisa dipotong bersih.
- [ ] Tanda gaya seperti "whispers" tidak ikut dibacakan.
- [ ] Suara Max dan Nova tidak tertukar.
- [ ] Rute di peta hanya ilustrasi; alur tiap ekspedisi berbeda.

Kalau hanya satu kalimat yang jelek, generate ulang blok itu saja dan simpan sebagai berkas tambahan di folder yang sama.

## Setelah VO ada (dikerjakan Claude)

1. Salin rekaman ke `gitu-3d/audio/paket.wav`.
2. Di `gitu-3d/paket.js`, tambahkan `vo: 'audio/paket.wav'` dan `cut` (detik mulai dan selesai tiap kalimat) pada `direct({ ... })`.
3. Cek lembar cuplikan, render ulang, lalu simpan sebagai `episode/Paket/paket.mp4`.

Bunyi efek sudah ada di video dan tidak perlu direkam.
