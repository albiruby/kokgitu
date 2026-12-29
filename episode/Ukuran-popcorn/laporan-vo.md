# Laporan VO: Kok ukuran paling gede kelihatan paling untung?

Video tanpa suara orang berdurasi 49 detik. Yang kurang tinggal rekaman ini: **satu kali Run, 5 blok, satu berkas WAV.** Setelah ada rekamannya, waktu tiap adegan disesuaikan ke suara, lalu video dirender ulang.

## Yang harus dibuat

| | |
|---|---|
| Tempat | Google AI Studio, TTS, mode dua pembicara |
| Max | Suara **Puck**, blok 1 sampai 4 |
| Nova | Suara **Achernar**, blok 5 |
| Hasil | Satu berkas WAV, simpan sebagai `episode/Ukuran-popcorn/audio/semua.wav` |
| Total bicara | Sekitar 37 detik, di luar jeda |

Salin gaya bicara ke kolom Style, bukan ke teks. Tanda seperti `<whispers>` tetap ikut di teks.

- **Style Max:** Cowok 18 tahun, santai, penasaran, ekspresif, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.
- **Style Nova:** Cewek 18 tahun, datar, cuek, sedikit malas, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.

### Blok 1, Max (target 8 detik)

```text
Popcorn kecil, dua puluh ribu.

Sedang, empat puluh ribu.

<excited> Besar, cuma empat puluh lima ribu?!

Yang besar, deh!

<gasp> Bentar, bongkar dulu!
```

### Blok 2, Max (target 11 detik)

```text
Coba, yang sedang kita singkirin dulu.

Nah, yang besar jadi kerasa mahal.

Begitu yang sedang masuk lagi, yang besar tiba-tiba kelihatan untung!

Ini namanya efek umpan.
```

### Blok 3, Max (target 11 detik)

```text
<whispers> Tapi, tahu nggak?

Yang sedang itu bisa jadi cuma pembanding.

<surprised> Nggak laku pun nggak apa-apa!

Efeknya nggak selalu muncul, sih.

Makanya, tanya dulu: perutku butuh seberapa?
```

### Blok 4, Max (target 4 detik)

```text
<tired> Nova... bantuin habisin.

<laugh> Oke, kebongkar!
```

### Blok 5, Nova (target 3 detik)

```text
Tadi katanya mau yang kecil.

Nggak. Punyaku pas.
```

## Target tiap kalimat

Urutannya mengikuti video. Kolom "Mulai" adalah detik di video sekarang. Lama bicara hanya perkiraan: beda sedikit tidak apa-apa, karena adegan mengikuti rekaman.

| # | Siapa | Kalimat | Mulai | Lama | Cara baca |
|---|---|---|---|---|---|
| 1 | Max | Popcorn kecil, dua puluh ribu. | 0,6 | 2,0 dtk | Membaca menu, santai |
| 2 | Max | Sedang, empat puluh ribu. | 2,9 | 1,7 dtk | Sedikit meringis |
| 3 | Max | Besar, cuma empat puluh lima ribu?! | 4,9 | 2,4 dtk | Kaget senang |
| 4 | Max | Yang besar, deh! | 7,5 | 1,0 dtk | Yakin banget |
| 5 | Nova | Tadi katanya mau yang kecil. | 9,0 | 2,0 dtk | Datar, cuek |
| 6 | Max | (tarikan napas kaget) | 11,4 | 0,4 dtk |  |
| 7 | Max | Bentar, bongkar dulu! | 11,9 | 0,8 dtk | Frasa khas, paling ekspresif |
| 8 | Max | Coba, yang sedang kita singkirin dulu. | 13,5 | 2,4 dtk | Mulai menjelaskan |
| 9 | Max | Nah, yang besar jadi kerasa mahal. | 16,4 | 2,2 dtk | Pelan, tekan "mahal" |
| 10 | Max | Begitu yang sedang masuk lagi, | 19,1 | 2,0 dtk | Menggantung |
| 11 | Max | yang besar tiba-tiba kelihatan untung! | 21,3 | 2,5 dtk | Heran |
| 12 | Max | Ini namanya efek umpan. | 24,5 | 1,8 dtk | Jelas, istilah penting |
| 13 | Max | Tapi, tahu nggak? | 27,0 | 1,1 dtk | Berbisik |
| 14 | Max | Yang sedang itu bisa jadi cuma pembanding. | 28,6 | 2,7 dtk | Membuka rahasia |
| 15 | Max | Nggak laku pun nggak apa-apa! | 31,6 | 1,8 dtk | Kaget |
| 16 | Max | Efeknya nggak selalu muncul, sih. | 34,1 | 2,0 dtk | Jujur, santai |
| 17 | Max | Makanya, tanya dulu: perutku butuh seberapa? | 36,6 | 3,1 dtk | Bersahabat, jangan menggurui |
| 18 | Max | Nova... bantuin habisin. | 40,9 | 1,7 dtk | Kekenyangan, lemas |
| 19 | Nova | Nggak. Punyaku pas. | 43,0 | 1,1 dtk | Datar, puas |
| 20 | Max | (tawa pendek) | 44,5 | 0,5 dtk |  |
| 21 | Max | Oke, kebongkar! | 45,1 | 2,4 dtk | Hangat, penutup |

## Cek sebelum diunduh

- [ ] Semua kalimat ada, dan tidak ada yang diulang.
- [ ] Ada jeda hening di antara paragraf, supaya kalimat bisa dipotong bersih.
- [ ] Tanda gaya seperti "whispers" tidak ikut dibacakan.
- [ ] Suara Max dan Nova tidak tertukar.
- [ ] Harga popcorn hanya contoh, bukan data penelitian.

Kalau hanya satu kalimat yang jelek, generate ulang blok itu saja dan simpan sebagai berkas tambahan di folder yang sama.

## Setelah VO ada (dikerjakan Claude)

1. Salin rekaman ke `gitu-3d/audio/ukuran.wav`.
2. Di `gitu-3d/ukuran.js`, tambahkan `vo: 'audio/ukuran.wav'` dan `cut` (detik mulai dan selesai tiap kalimat) pada `direct({ ... })`.
3. Cek lembar cuplikan, render ulang, lalu simpan sebagai `episode/Ukuran-popcorn/ukuran-popcorn.mp4`.

Bunyi efek sudah ada di video dan tidak perlu direkam.
