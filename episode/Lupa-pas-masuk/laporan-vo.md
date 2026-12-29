# Laporan VO: Kok kita lupa mau ngapain saat masuk ruangan?

Video tanpa suara orang berdurasi 44 detik. Yang kurang tinggal rekaman ini: **satu kali Run, 5 blok, satu berkas WAV.** Setelah ada rekamannya, waktu tiap adegan disesuaikan ke suara, lalu video dirender ulang.

## Yang harus dibuat

| | |
|---|---|
| Tempat | Google AI Studio, TTS, mode dua pembicara |
| Max | Suara **Puck**, blok 1 sampai 4 |
| Nova | Suara **Achernar**, blok 5 |
| Hasil | Satu berkas WAV, simpan sebagai `episode/Lupa-pas-masuk/audio/semua.wav` |
| Total bicara | Sekitar 31 detik, di luar jeda |

Salin gaya bicara ke kolom Style, bukan ke teks. Tanda seperti `<whispers>` tetap ikut di teks.

- **Style Max:** Cowok 18 tahun, santai, penasaran, ekspresif, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.
- **Style Nova:** Cewek 18 tahun, datar, cuek, sedikit malas, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.

### Blok 1, Max (target 3 detik)

```text
Aku ke sini mau ngapain, ya?

<gasp> Bentar, bongkar dulu!
```

### Blok 2, Max (target 12 detik)

```text
Pindah ruangan itu kayak ganti bab di buku.

Otak nutup bab lama, terus buka bab baru.

Niat yang tadi bisa ketinggalan.

Di sebuah penelitian, orang lebih sering lupa habis lewat pintu.
```

### Blok 3, Max (target 8 detik)

```text
<whispers> Tapi, tahu nggak?

<surprised> Waktu diulang peneliti lain, efeknya nggak selalu muncul!

Lebih kerasa kalau otaknya lagi penuh.
```

### Blok 4, Max (target 5 detik)

```text
Oh iya! Aku mau ambil minum!

<laugh> Oke, kebongkar!
```

### Blok 5, Nova (target 3 detik)

```text
Kamu nanya aku?

Itu kamar mandi.
```

## Target tiap kalimat

Urutannya mengikuti video. Kolom "Mulai" adalah detik di video sekarang. Lama bicara hanya perkiraan: beda sedikit tidak apa-apa, karena adegan mengikuti rekaman.

| # | Siapa | Kalimat | Mulai | Lama | Cara baca |
|---|---|---|---|---|---|
| 1 | Max | Aku ke sini mau ngapain, ya? | 2,0 | 2,2 dtk | Bingung, garuk kepala |
| 2 | Nova | Kamu nanya aku? | 4,7 | 1,3 dtk | Datar |
| 3 | Max | (tarikan napas kaget) | 6,4 | 0,5 dtk |  |
| 4 | Max | Bentar, bongkar dulu! | 6,9 | 0,8 dtk | Frasa khas, paling ekspresif |
| 5 | Max | Pindah ruangan itu kayak ganti bab di buku. | 8,6 | 2,9 dtk | Mulai menjelaskan |
| 6 | Max | Otak nutup bab lama, terus buka bab baru. | 11,9 | 2,7 dtk | Jelas, pelan |
| 7 | Max | Niat yang tadi bisa ketinggalan. | 15,3 | 2,2 dtk | Pasrah |
| 8 | Max | Di sebuah penelitian, orang lebih sering lupa habis lewat pintu. | 18,4 | 4,3 dtk | Takjub |
| 9 | Max | Tapi, tahu nggak? | 23,7 | 1,1 dtk | Berbisik |
| 10 | Max | Waktu diulang peneliti lain, efeknya nggak selalu muncul! | 25,3 | 3,8 dtk | Heran |
| 11 | Max | Lebih kerasa kalau otaknya lagi penuh. | 29,8 | 2,9 dtk | Menjelaskan |
| 12 | Max | Oh iya! Aku mau ambil minum! | 33,9 | 2,2 dtk | Akhirnya ingat, girang |
| 13 | Nova | Itu kamar mandi. | 37,0 | 1,3 dtk | Datar |
| 14 | Max | (tawa pendek) | 39,1 | 0,5 dtk |  |
| 15 | Max | Oke, kebongkar! | 39,7 | 2,4 dtk | Hangat, penutup |

## Cek sebelum diunduh

- [ ] Semua kalimat ada, dan tidak ada yang diulang.
- [ ] Ada jeda hening di antara paragraf, supaya kalimat bisa dipotong bersih.
- [ ] Tanda gaya seperti "whispers" tidak ikut dibacakan.
- [ ] Suara Max dan Nova tidak tertukar.
- [ ] Efek pintu tidak selalu muncul, jadi jangan diubah menjadi "pasti lupa".

Kalau hanya satu kalimat yang jelek, generate ulang blok itu saja dan simpan sebagai berkas tambahan di folder yang sama.

## Setelah VO ada (dikerjakan Claude)

1. Salin rekaman ke `gitu-3d/audio/pintu.wav`.
2. Di `gitu-3d/pintu.js`, tambahkan `vo: 'audio/pintu.wav'` dan `cut` (detik mulai dan selesai tiap kalimat) pada `direct({ ... })`.
3. Cek lembar cuplikan, render ulang, lalu simpan sebagai `episode/Lupa-pas-masuk/lupa-pas-masuk.mp4`.

Bunyi efek sudah ada di video dan tidak perlu direkam.
