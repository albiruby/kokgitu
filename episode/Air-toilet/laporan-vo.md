# Laporan VO: Ke mana perginya air setelah kita menyiram toilet?

Video tanpa suara orang berdurasi 41 detik. Yang kurang tinggal rekaman ini: **satu kali Run, 5 blok, satu berkas WAV.** Setelah ada rekamannya, waktu tiap adegan disesuaikan ke suara, lalu video dirender ulang.

## Yang harus dibuat

| | |
|---|---|
| Tempat | Google AI Studio, TTS, mode dua pembicara |
| Max | Suara **Puck**, blok 1 sampai 4 |
| Nova | Suara **Achernar**, blok 5 |
| Hasil | Satu berkas WAV, simpan sebagai `episode/Air-toilet/audio/semua.wav` |
| Total bicara | Sekitar 30 detik, di luar jeda |

Salin gaya bicara ke kolom Style, bukan ke teks. Tanda seperti `<whispers>` tetap ikut di teks.

- **Style Max:** Cowok 18 tahun, santai, penasaran, ekspresif, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.
- **Style Nova:** Cewek 18 tahun, datar, cuek, sedikit malas, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.

### Blok 1, Max (target 3 detik)

```text
Dadah! Eh, airnya pergi ke mana?

<gasp> Bentar, bongkar dulu!
```

### Blok 2, Max (target 12 detik)

```text
Di banyak rumah, airnya masuk ke tangki septik.

Yang berat tenggelam, yang ringan mengapung.

Bakteri ngurai kotorannya, airnya meresap ke tanah.

Endapannya harus disedot, terus diolah di tempat khusus.
```

### Blok 3, Max (target 7 detik)

```text
<whispers> Tapi, tahu nggak?

<surprised> Ada juga yang lewat pipa bawah kota!

Disaring, diendapkan, dimakan bakteri, baru dilepas.
```

### Blok 4, Max (target 5 detik)

```text
Bakterinya makan tiap hari?

<laugh> Oke, kebongkar!
```

### Blok 5, Nova (target 2 detik)

```text
Ke bawah kamu.

Iya. Dari kamu.
```

## Target tiap kalimat

Urutannya mengikuti video. Kolom "Mulai" adalah detik di video sekarang. Lama bicara hanya perkiraan: beda sedikit tidak apa-apa, karena adegan mengikuti rekaman.

| # | Siapa | Kalimat | Mulai | Lama | Cara baca |
|---|---|---|---|---|---|
| 1 | Max | Dadah! Eh, airnya pergi ke mana? | 0,9 | 2,2 dtk | Ceria, lalu mendadak penasaran |
| 2 | Nova | Ke bawah kamu. | 3,6 | 1,1 dtk | Datar |
| 3 | Max | (tarikan napas kaget) | 5,1 | 0,5 dtk |  |
| 4 | Max | Bentar, bongkar dulu! | 5,6 | 0,8 dtk | Frasa khas, paling ekspresif |
| 5 | Max | Di banyak rumah, airnya masuk ke tangki septik. | 7,3 | 2,9 dtk | Mulai menjelaskan |
| 6 | Max | Yang berat tenggelam, yang ringan mengapung. | 10,8 | 2,4 dtk | Jelas, pelan |
| 7 | Max | Bakteri ngurai kotorannya, airnya meresap ke tanah. | 13,7 | 3,6 dtk | Kagum |
| 8 | Max | Endapannya harus disedot, terus diolah di tempat khusus. | 18,0 | 3,6 dtk | Menjelaskan |
| 9 | Max | Tapi, tahu nggak? | 22,6 | 1,1 dtk | Berbisik |
| 10 | Max | Ada juga yang lewat pipa bawah kota! | 24,2 | 2,5 dtk | Takjub |
| 11 | Max | Disaring, diendapkan, dimakan bakteri, baru dilepas. | 27,3 | 3,4 dtk | Berurutan, tiap tahap jelas |
| 12 | Max | Bakterinya makan tiap hari? | 32,0 | 2,0 dtk | Penasaran polos |
| 13 | Nova | Iya. Dari kamu. | 34,7 | 1,3 dtk | Datar |
| 14 | Max | (tawa pendek) | 36,8 | 0,5 dtk |  |
| 15 | Max | Oke, kebongkar! | 37,4 | 2,4 dtk | Hangat, penutup |

## Cek sebelum diunduh

- [ ] Semua kalimat ada, dan tidak ada yang diulang.
- [ ] Ada jeda hening di antara paragraf, supaya kalimat bisa dipotong bersih.
- [ ] Tanda gaya seperti "whispers" tidak ikut dibacakan.
- [ ] Suara Max dan Nova tidak tertukar.
- [ ] Jalurnya beda antara rumah bertangki septik dan rumah yang tersambung pipa kota.

Kalau hanya satu kalimat yang jelek, generate ulang blok itu saja dan simpan sebagai berkas tambahan di folder yang sama.

## Setelah VO ada (dikerjakan Claude)

1. Salin rekaman ke `gitu-3d/audio/toilet.wav`.
2. Di `gitu-3d/toilet.js`, tambahkan `vo: 'audio/toilet.wav'` dan `cut` (detik mulai dan selesai tiap kalimat) pada `direct({ ... })`.
3. Cek lembar cuplikan, render ulang, lalu simpan sebagai `episode/Air-toilet/air-toilet.mp4`.

Bunyi efek sudah ada di video dan tidak perlu direkam.
