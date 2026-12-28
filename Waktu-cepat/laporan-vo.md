# Laporan VO: Kok waktu terasa makin cepat saat dewasa?

Video tanpa suara orang berdurasi 44 detik. Yang kurang tinggal rekaman ini: **satu kali Run, 5 blok, satu berkas WAV.** Setelah ada rekamannya, waktu tiap adegan disesuaikan ke suara, lalu video dirender ulang.

## Yang harus dibuat

| | |
|---|---|
| Tempat | Google AI Studio, TTS, mode dua pembicara |
| Gitu | Suara **Puck**, blok 1 sampai 4 |
| Tara | Suara **Achernar**, blok 5 |
| Hasil | Satu berkas WAV, simpan sebagai `Waktu-cepat/audio/semua.wav` |
| Total bicara | Sekitar 33 detik, di luar jeda |

Salin gaya bicara ke kolom Style, bukan ke teks. Tanda seperti `<whispers>` tetap ikut di teks.

- **Style Gitu:** Cowok 18 tahun, santai, penasaran, ekspresif, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.
- **Style Tara:** Cewek 18 tahun, datar, cuek, sedikit malas, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.

### Blok 1, Gitu (target 3 detik)

```text
<surprised> Hah? Udah akhir tahun lagi?

<gasp> Kok gitu?!
```

### Blok 2, Gitu (target 16 detik)

```text
Waktu umur lima, setahun itu seperlima hidup kita.

Di umur lima puluh, setahun cuma seperlima puluhnya.

Tapi itu baru satu dugaan.

Hari yang isinya hal baru bikin ingatan banyak.

Kalau tiap hari sama, ingatannya numpuk jadi satu.
```

### Blok 3, Gitu (target 6 detik)

```text
<whispers> Tapi, tahu nggak?

<surprised> Penyebab pastinya belum ketahuan!

Tapi nyoba hal baru nggak ada ruginya.
```

### Blok 4, Gitu (target 4 detik)

```text
Besok aku bangun pagi!

<laugh> Hal biasa, ternyata luar biasa.
```

### Blok 5, Tara (target 3 detik)

```text
Kemarin masih Januari.

Itu baru banget.
```

## Target tiap kalimat

Urutannya mengikuti video. Kolom "Mulai" adalah detik di video sekarang. Lama bicara hanya perkiraan: beda sedikit tidak apa-apa, karena adegan mengikuti rekaman.

| # | Siapa | Kalimat | Mulai | Lama | Cara baca |
|---|---|---|---|---|---|
| 1 | Gitu | Hah? Udah akhir tahun lagi? | 1,0 | 1,8 dtk | Kaget |
| 2 | Tara | Kemarin masih Januari. | 3,3 | 1,8 dtk | Datar |
| 3 | Gitu | (tarikan napas kaget) | 5,6 | 0,5 dtk |  |
| 4 | Gitu | Kok gitu?! | 6,1 | 0,8 dtk | Frasa khas, paling ekspresif |
| 5 | Gitu | Waktu umur lima, setahun itu seperlima hidup kita. | 7,7 | 3,6 dtk | Mulai menjelaskan |
| 6 | Gitu | Di umur lima puluh, setahun cuma seperlima puluhnya. | 11,9 | 3,6 dtk | Takjub |
| 7 | Gitu | Tapi itu baru satu dugaan. | 16,1 | 2,2 dtk | Hati-hati |
| 8 | Gitu | Hari yang isinya hal baru bikin ingatan banyak. | 18,9 | 3,1 dtk | Ceria |
| 9 | Gitu | Kalau tiap hari sama, ingatannya numpuk jadi satu. | 22,5 | 3,6 dtk | Melas |
| 10 | Gitu | Tapi, tahu nggak? | 27,1 | 1,1 dtk | Berbisik |
| 11 | Gitu | Penyebab pastinya belum ketahuan! | 28,7 | 2,4 dtk | Heran |
| 12 | Gitu | Tapi nyoba hal baru nggak ada ruginya. | 31,8 | 2,5 dtk | Mengajak |
| 13 | Gitu | Besok aku bangun pagi! | 35,5 | 1,7 dtk | Penuh tekad |
| 14 | Tara | Itu baru banget. | 37,8 | 1,3 dtk | Datar |
| 15 | Gitu | (tawa pendek) | 39,9 | 0,5 dtk |  |
| 16 | Gitu | Hal biasa, ternyata luar biasa. | 40,5 | 2,4 dtk | Hangat, penutup |

## Cek sebelum diunduh

- [ ] Semua kalimat ada, dan tidak ada yang diulang.
- [ ] Ada jeda hening di antara paragraf, supaya kalimat bisa dipotong bersih.
- [ ] Tanda gaya seperti "whispers" tidak ikut dibacakan.
- [ ] Suara Gitu dan Tara tidak tertukar.
- [ ] Semuanya masih dugaan. Kalimat "belum ketahuan" jangan dihapus.

Kalau hanya satu kalimat yang jelek, generate ulang blok itu saja dan simpan sebagai berkas tambahan di folder yang sama.

## Setelah VO ada (dikerjakan Claude)

1. Salin rekaman ke `gitu-3d/audio/waktu.wav`.
2. Di `gitu-3d/waktu.js`, tambahkan `vo: 'audio/waktu.wav'` dan `cut` (detik mulai dan selesai tiap kalimat) pada `direct({ ... })`.
3. Cek lembar cuplikan, render ulang, lalu simpan sebagai `Waktu-cepat/waktu-cepat.mp4`.

Bunyi efek sudah ada di video dan tidak perlu direkam.
