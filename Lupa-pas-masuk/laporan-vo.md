# Laporan VO: Kok kita lupa mau ngapain saat masuk ruangan?

Video tanpa suara orang berdurasi 44 detik. Yang kurang tinggal rekaman ini: **satu kali Run, 5 blok, satu berkas WAV.** Setelah ada rekamannya, waktu tiap adegan disesuaikan ke suara, lalu video dirender ulang.

## Yang harus dibuat

| | |
|---|---|
| Tempat | Google AI Studio, TTS, mode dua pembicara |
| Gitu | Suara **Puck**, blok 1 sampai 4 |
| Tara | Suara **Achernar**, blok 5 |
| Hasil | Satu berkas WAV, simpan sebagai `Lupa-pas-masuk/audio/semua.wav` |
| Total bicara | Sekitar 31 detik, di luar jeda |

Salin gaya bicara ke kolom Style, bukan ke teks. Tanda seperti `<whispers>` tetap ikut di teks.

- **Style Gitu:** Cowok 18 tahun, santai, penasaran, ekspresif, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.
- **Style Tara:** Cewek 18 tahun, datar, cuek, sedikit malas, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.

### Blok 1, Gitu (target 3 detik)

```text
Aku ke sini mau ngapain, ya?

<gasp> Kok gitu?!
```

### Blok 2, Gitu (target 12 detik)

```text
Pindah ruangan itu kayak ganti bab di buku.

Otak nutup bab lama, terus buka bab baru.

Niat yang tadi bisa ketinggalan.

Di sebuah penelitian, orang lebih sering lupa habis lewat pintu.
```

### Blok 3, Gitu (target 8 detik)

```text
<whispers> Tapi, tahu nggak?

<surprised> Waktu diulang peneliti lain, efeknya nggak selalu muncul!

Lebih kerasa kalau otaknya lagi penuh.
```

### Blok 4, Gitu (target 5 detik)

```text
Oh iya! Aku mau ambil minum!

<laugh> Hal biasa, ternyata luar biasa.
```

### Blok 5, Tara (target 3 detik)

```text
Kamu nanya aku?

Itu kamar mandi.
```

## Target tiap kalimat

Urutannya mengikuti video. Kolom "Mulai" adalah detik di video sekarang. Lama bicara hanya perkiraan: beda sedikit tidak apa-apa, karena adegan mengikuti rekaman.

| # | Siapa | Kalimat | Mulai | Lama | Cara baca |
|---|---|---|---|---|---|
| 1 | Gitu | Aku ke sini mau ngapain, ya? | 2,0 | 2,2 dtk | Bingung, garuk kepala |
| 2 | Tara | Kamu nanya aku? | 4,7 | 1,3 dtk | Datar |
| 3 | Gitu | (tarikan napas kaget) | 6,4 | 0,5 dtk |  |
| 4 | Gitu | Kok gitu?! | 6,9 | 0,8 dtk | Frasa khas, paling ekspresif |
| 5 | Gitu | Pindah ruangan itu kayak ganti bab di buku. | 8,6 | 2,9 dtk | Mulai menjelaskan |
| 6 | Gitu | Otak nutup bab lama, terus buka bab baru. | 11,9 | 2,7 dtk | Jelas, pelan |
| 7 | Gitu | Niat yang tadi bisa ketinggalan. | 15,3 | 2,2 dtk | Pasrah |
| 8 | Gitu | Di sebuah penelitian, orang lebih sering lupa habis lewat pintu. | 18,4 | 4,3 dtk | Takjub |
| 9 | Gitu | Tapi, tahu nggak? | 23,7 | 1,1 dtk | Berbisik |
| 10 | Gitu | Waktu diulang peneliti lain, efeknya nggak selalu muncul! | 25,3 | 3,8 dtk | Heran |
| 11 | Gitu | Lebih kerasa kalau otaknya lagi penuh. | 29,8 | 2,9 dtk | Menjelaskan |
| 12 | Gitu | Oh iya! Aku mau ambil minum! | 33,9 | 2,2 dtk | Akhirnya ingat, girang |
| 13 | Tara | Itu kamar mandi. | 37,0 | 1,3 dtk | Datar |
| 14 | Gitu | (tawa pendek) | 39,1 | 0,5 dtk |  |
| 15 | Gitu | Hal biasa, ternyata luar biasa. | 39,7 | 2,4 dtk | Hangat, penutup |

## Cek sebelum diunduh

- [ ] Semua kalimat ada, dan tidak ada yang diulang.
- [ ] Ada jeda hening di antara paragraf, supaya kalimat bisa dipotong bersih.
- [ ] Tanda gaya seperti "whispers" tidak ikut dibacakan.
- [ ] Suara Gitu dan Tara tidak tertukar.
- [ ] Efek pintu tidak selalu muncul, jadi jangan diubah menjadi "pasti lupa".

Kalau hanya satu kalimat yang jelek, generate ulang blok itu saja dan simpan sebagai berkas tambahan di folder yang sama.

## Setelah VO ada (dikerjakan Claude)

1. Salin rekaman ke `gitu-3d/audio/pintu.wav`.
2. Di `gitu-3d/pintu.js`, tambahkan `vo: 'audio/pintu.wav'` dan `cut` (detik mulai dan selesai tiap kalimat) pada `direct({ ... })`.
3. Cek lembar cuplikan, render ulang, lalu simpan sebagai `Lupa-pas-masuk/lupa-pas-masuk.mp4`.

Bunyi efek sudah ada di video dan tidak perlu direkam.
