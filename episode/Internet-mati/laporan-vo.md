# Laporan VO: Andai internet mati seharian?

Video tanpa suara orang berdurasi 49 detik. Yang kurang tinggal rekaman ini: **satu kali Run, 5 blok, satu berkas WAV.** Setelah ada rekamannya, waktu tiap adegan disesuaikan ke suara, lalu video dirender ulang.

## Yang harus dibuat

| | |
|---|---|
| Tempat | Google AI Studio, TTS, mode dua pembicara |
| Max | Suara **Puck**, blok 1 sampai 4 |
| Nova | Suara **Achernar**, blok 5 |
| Hasil | Satu berkas WAV, simpan sebagai `episode/Internet-mati/audio/semua.wav` |
| Total bicara | Sekitar 38 detik, di luar jeda |

Salin gaya bicara ke kolom Style, bukan ke teks. Tanda seperti `<whispers>` tetap ikut di teks.

- **Style Max:** Cowok 18 tahun, santai, penasaran, ekspresif, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.
- **Style Nova:** Cewek 18 tahun, datar, cuek, sedikit malas, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.

### Blok 1, Max (target 5 detik)

```text
<excited> Kerupuknya satu, Bu! Bayar pakai QR, ya.

Lho? Kok muter terus?

<gasp> Bentar, bongkar dulu!
```

### Blok 2, Max (target 8 detik)

```text
Andai internet mati seharian, bayar pakai QR bisa gagal, ojek online susah dipesan, dan grup keluarga... sepi.
```

### Blok 3, Max (target 18 detik)

```text
<surprised> Padahal, internet itu lewat dasar laut, lho!

Lebih dari sembilan puluh sembilan persen data antarbenua lewat kabel.

<whispers> Tapi, tahu nggak?

<surprised> Tahun dua ribu dua puluh satu, Facebook, Instagram, dan WhatsApp hilang sekitar enam jam!

Awalnya dari satu perintah waktu perawatan jaringan.
```

### Blok 4, Max (target 5 detik)

```text
<excited> Untung aku bawa uang tunai!

<laugh> Oke, kebongkar!
```

### Blok 5, Nova (target 3 detik)

```text
Internetnya mati.

Itu uang mainan.
```

## Target tiap kalimat

Urutannya mengikuti video. Kolom "Mulai" adalah detik di video sekarang. Lama bicara hanya perkiraan: beda sedikit tidak apa-apa, karena adegan mengikuti rekaman.

| # | Siapa | Kalimat | Mulai | Lama | Cara baca |
|---|---|---|---|---|---|
| 1 | Max | Kerupuknya satu, Bu! Bayar pakai QR, ya. | 0,5 | 2,5 dtk | Ceria |
| 2 | Max | Lho? Kok muter terus? | 3,8 | 1,3 dtk | Bingung |
| 3 | Nova | Internetnya mati. | 5,6 | 1,3 dtk | Datar |
| 4 | Max | (tarikan napas kaget) | 7,3 | 0,5 dtk |  |
| 5 | Max | Bentar, bongkar dulu! | 7,8 | 0,8 dtk | Frasa khas, paling ekspresif |
| 6 | Max | Andai internet mati seharian, | 9,5 | 2,4 dtk | Membayangkan |
| 7 | Max | bayar pakai QR bisa gagal, | 12,2 | 1,8 dtk | Menghitung satu per satu |
| 8 | Max | ojek online susah dipesan, | 14,3 | 2,0 dtk | Makin khawatir |
| 9 | Max | dan grup keluarga... sepi. | 16,6 | 1,7 dtk | Dramatis, lalu lega |
| 10 | Max | Padahal, internet itu lewat dasar laut, lho! | 19,2 | 2,9 dtk | Takjub |
| 11 | Max | Lebih dari sembilan puluh sembilan persen data antarbenua lewat kabel. | 22,5 | 4,6 dtk | Angka dibaca jelas |
| 12 | Max | Tapi, tahu nggak? | 27,8 | 1,1 dtk | Berbisik |
| 13 | Max | Tahun dua ribu dua puluh satu, Facebook, Instagram, dan WhatsApp hilang sekitar enam jam! | 29,4 | 5,5 dtk | Heboh |
| 14 | Max | Awalnya dari satu perintah waktu perawatan jaringan. | 35,4 | 3,6 dtk | Pelan, tekan "satu perintah" |
| 15 | Max | Untung aku bawa uang tunai! | 40,3 | 2,2 dtk | Bangga |
| 16 | Nova | Itu uang mainan. | 43,0 | 1,5 dtk | Datar |
| 17 | Max | (tawa pendek) | 44,9 | 0,5 dtk |  |
| 18 | Max | Oke, kebongkar! | 45,5 | 2,4 dtk | Hangat, penutup |

## Cek sebelum diunduh

- [ ] Semua kalimat ada, dan tidak ada yang diulang.
- [ ] Ada jeda hening di antara paragraf, supaya kalimat bisa dipotong bersih.
- [ ] Tanda gaya seperti "whispers" tidak ikut dibacakan.
- [ ] Suara Max dan Nova tidak tertukar.
- [ ] Yang mati pada 2021 hanya layanan Meta, bukan seluruh internet. Catatan ini ada di layar.

Kalau hanya satu kalimat yang jelek, generate ulang blok itu saja dan simpan sebagai berkas tambahan di folder yang sama.

## Setelah VO ada (dikerjakan Claude)

1. Salin rekaman ke `gitu-3d/audio/internet.wav`.
2. Di `gitu-3d/internet.js`, tambahkan `vo: 'audio/internet.wav'` dan `cut` (detik mulai dan selesai tiap kalimat) pada `direct({ ... })`.
3. Cek lembar cuplikan, render ulang, lalu simpan sebagai `episode/Internet-mati/internet-mati.mp4`.

Bunyi efek sudah ada di video dan tidak perlu direkam.
