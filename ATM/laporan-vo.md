# Laporan VO: Kok bank bisa tahu ATM hampir kosong?

Video tanpa suara orang berdurasi 44 detik. Yang kurang tinggal rekaman ini: **satu kali Run, 5 blok, satu berkas WAV.** Setelah ada rekamannya, waktu tiap adegan disesuaikan ke suara, lalu video dirender ulang.

## Yang harus dibuat

| | |
|---|---|
| Tempat | Google AI Studio, TTS, mode dua pembicara |
| Gitu | Suara **Puck**, blok 1 sampai 4 |
| Tara | Suara **Achernar**, blok 5 |
| Hasil | Satu berkas WAV, simpan sebagai `ATM/audio/semua.wav` |
| Total bicara | Sekitar 32 detik, di luar jeda |

Salin gaya bicara ke kolom Style, bukan ke teks. Tanda seperti `<whispers>` tetap ikut di teks.

- **Style Gitu:** Cowok 18 tahun, santai, penasaran, ekspresif, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.
- **Style Tara:** Cewek 18 tahun, datar, cuek, sedikit malas, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.

### Blok 1, Gitu (target 3 detik)

```text
Yah, uangnya habis!

<gasp> Kok gitu?!
```

### Blok 2, Gitu (target 16 detik)

```text
Di dalam a te em ada kaset uang, isinya dipisah per pecahan.

Tiap lembar yang keluar dihitung mesinnya.

Sisanya kelihatan dari pusat pemantauan.

Sistemnya juga nebak kapan uangnya habis.

Soalnya habis gajian, uangnya cepat banget habis.
```

### Blok 3, Gitu (target 7 detik)

```text
<whispers> Tapi, tahu nggak?

<surprised> Diisi terlalu penuh juga bikin rugi!

Uang yang diam di mesin itu ada biayanya.
```

### Blok 4, Gitu (target 5 detik)

```text
Dompetku bisa dipantau juga?

<laugh> Hal biasa, ternyata luar biasa.
```

### Blok 5, Tara (target 2 detik)

```text
Banknya udah tahu.

Bisa. Kosong.
```

## Target tiap kalimat

Urutannya mengikuti video. Kolom "Mulai" adalah detik di video sekarang. Lama bicara hanya perkiraan: beda sedikit tidak apa-apa, karena adegan mengikuti rekaman.

| # | Siapa | Kalimat | Mulai | Lama | Cara baca |
|---|---|---|---|---|---|
| 1 | Gitu | Yah, uangnya habis! | 0,9 | 1,3 dtk | Kecewa |
| 2 | Tara | Banknya udah tahu. | 2,7 | 1,3 dtk | Datar |
| 3 | Gitu | (tarikan napas kaget) | 4,4 | 0,5 dtk |  |
| 4 | Gitu | Kok gitu?! | 4,9 | 0,8 dtk | Frasa khas, paling ekspresif |
| 5 | Gitu | Di dalam a te em ada kaset uang, isinya dipisah per pecahan. | 6,6 | 4,1 dtk | "ATM" dibaca "a te em" |
| 6 | Gitu | Tiap lembar yang keluar dihitung mesinnya. | 11,3 | 2,7 dtk | Jelas, pelan |
| 7 | Gitu | Sisanya kelihatan dari pusat pemantauan. | 14,6 | 3,1 dtk | Kagum |
| 8 | Gitu | Sistemnya juga nebak kapan uangnya habis. | 18,4 | 2,7 dtk | Takjub |
| 9 | Gitu | Soalnya habis gajian, uangnya cepat banget habis. | 21,7 | 3,2 dtk | Heboh |
| 10 | Gitu | Tapi, tahu nggak? | 25,9 | 1,1 dtk | Berbisik |
| 11 | Gitu | Diisi terlalu penuh juga bikin rugi! | 27,5 | 2,7 dtk | Kaget |
| 12 | Gitu | Uang yang diam di mesin itu ada biayanya. | 30,8 | 3,1 dtk | Menjelaskan |
| 13 | Gitu | Dompetku bisa dipantau juga? | 35,1 | 2,2 dtk | Penasaran polos |
| 14 | Tara | Bisa. Kosong. | 38,0 | 1,0 dtk | Datar, jeda sebelum "kosong" |
| 15 | Gitu | (tawa pendek) | 39,7 | 0,5 dtk |  |
| 16 | Gitu | Hal biasa, ternyata luar biasa. | 40,3 | 2,4 dtk | Hangat, penutup |

## Cek sebelum diunduh

- [ ] Semua kalimat ada, dan tidak ada yang diulang.
- [ ] Ada jeda hening di antara paragraf, supaya kalimat bisa dipotong bersih.
- [ ] Tanda gaya seperti "whispers" tidak ikut dibacakan.
- [ ] Suara Gitu dan Tara tidak tertukar.
- [ ] Kapasitas dan jadwal isi beda-beda tiap mesin dan bank.

Kalau hanya satu kalimat yang jelek, generate ulang blok itu saja dan simpan sebagai berkas tambahan di folder yang sama.

## Setelah VO ada (dikerjakan Claude)

1. Salin rekaman ke `gitu-3d/audio/atm.wav`.
2. Di `gitu-3d/atm.js`, tambahkan `vo: 'audio/atm.wav'` dan `cut` (detik mulai dan selesai tiap kalimat) pada `direct({ ... })`.
3. Cek lembar cuplikan, render ulang, lalu simpan sebagai `ATM/atm.mp4`.

Bunyi efek sudah ada di video dan tidak perlu direkam.
