# Laporan VO: Andai semua hewan penyerbuk hilang?

Video tanpa suara orang berdurasi 44 detik. Yang kurang tinggal rekaman ini: **satu kali Run, 5 blok, satu berkas WAV.** Setelah ada rekamannya, waktu tiap adegan disesuaikan ke suara, lalu video dirender ulang.

## Yang harus dibuat

| | |
|---|---|
| Tempat | Google AI Studio, TTS, mode dua pembicara |
| Max | Suara **Puck**, blok 1 sampai 4 |
| Nova | Suara **Achernar**, blok 5 |
| Hasil | Satu berkas WAV, simpan sebagai `episode/Penyerbuk/audio/semua.wav` |
| Total bicara | Sekitar 34 detik, di luar jeda |

Salin gaya bicara ke kolom Style, bukan ke teks. Tanda seperti `<whispers>` tetap ikut di teks.

- **Style Max:** Cowok 18 tahun, santai, penasaran, ekspresif, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.
- **Style Nova:** Cewek 18 tahun, datar, cuek, sedikit malas, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.

### Blok 1, Max (target 5 detik)

```text
Hus! Hus! Lebah, pergi sana!

Coba semua serangga hilang aja!

<gasp> Bentar, bongkar dulu!
```

### Blok 2, Max (target 10 detik)

```text
Banyak tanaman butuh hewan buat bawa serbuk sari.

Mereka namanya penyerbuk.

Sekitar tujuh puluh lima persen jenis tanaman pangan terbantu mereka.
```

### Blok 3, Max (target 11 detik)

```text
Andai mereka hilang? Nasi sih masih ada.

<surprised> Tapi buah, kopi, sama cokelat bisa jauh berkurang!

<whispers> Dan, tahu nggak?

Penyerbuk andalan cokelat itu agas, serangga kecil banget!
```

### Blok 4, Max (target 5 detik)

```text
Maaf ya, kecil. Makasih cokelatnya.

<laugh> Oke, kebongkar!
```

### Blok 5, Nova (target 3 detik)

```text
Cokelatmu bisa ikut hilang.

Itu nyamuk.
```

## Target tiap kalimat

Urutannya mengikuti video. Kolom "Mulai" adalah detik di video sekarang. Lama bicara hanya perkiraan: beda sedikit tidak apa-apa, karena adegan mengikuti rekaman.

| # | Siapa | Kalimat | Mulai | Lama | Cara baca |
|---|---|---|---|---|---|
| 1 | Max | Hus! Hus! Lebah, pergi sana! | 0,7 | 1,7 dtk | Panik, mengusir |
| 2 | Max | Coba semua serangga hilang aja! | 2,9 | 2,4 dtk | Kesal |
| 3 | Nova | Cokelatmu bisa ikut hilang. | 5,7 | 2,0 dtk | Datar |
| 4 | Max | (tarikan napas kaget) | 8,1 | 0,4 dtk |  |
| 5 | Max | Bentar, bongkar dulu! | 8,6 | 0,8 dtk | Frasa khas, paling ekspresif |
| 6 | Max | Banyak tanaman butuh hewan buat bawa serbuk sari. | 10,3 | 3,2 dtk | Mulai menjelaskan |
| 7 | Max | Mereka namanya penyerbuk. | 13,9 | 1,8 dtk | Jelas, istilah penting |
| 8 | Max | Sekitar tujuh puluh lima persen jenis tanaman pangan terbantu mereka. | 16,3 | 4,5 dtk | Tekan kata "jenis" |
| 9 | Max | Andai mereka hilang? Nasi sih masih ada. | 21,5 | 2,9 dtk | Menenangkan |
| 10 | Max | Tapi buah, kopi, sama cokelat bisa jauh berkurang! | 24,8 | 3,4 dtk | Khawatir |
| 11 | Max | Dan, tahu nggak? | 28,9 | 1,0 dtk | Berbisik |
| 12 | Max | Penyerbuk andalan cokelat itu agas, serangga kecil banget! | 30,4 | 3,8 dtk | Takjub |
| 13 | Max | Maaf ya, kecil. Makasih cokelatnya. | 35,4 | 2,4 dtk | Lembut, tulus |
| 14 | Nova | Itu nyamuk. | 38,4 | 1,0 dtk | Datar |
| 15 | Max | (tawa pendek) | 39,8 | 0,5 dtk |  |
| 16 | Max | Oke, kebongkar! | 40,4 | 2,4 dtk | Hangat, penutup |

## Cek sebelum diunduh

- [ ] Semua kalimat ada, dan tidak ada yang diulang.
- [ ] Ada jeda hening di antara paragraf, supaya kalimat bisa dipotong bersih.
- [ ] Tanda gaya seperti "whispers" tidak ikut dibacakan.
- [ ] Suara Max dan Nova tidak tertukar.
- [ ] Jangan mengganti "75 persen jenis tanaman pangan" menjadi "75 persen makanan".

Kalau hanya satu kalimat yang jelek, generate ulang blok itu saja dan simpan sebagai berkas tambahan di folder yang sama.

## Setelah VO ada (dikerjakan Claude)

1. Salin rekaman ke `gitu-3d/audio/penyerbuk.wav`.
2. Di `gitu-3d/penyerbuk.js`, tambahkan `vo: 'audio/penyerbuk.wav'` dan `cut` (detik mulai dan selesai tiap kalimat) pada `direct({ ... })`.
3. Cek lembar cuplikan, render ulang, lalu simpan sebagai `episode/Penyerbuk/penyerbuk.mp4`.

Bunyi efek sudah ada di video dan tidak perlu direkam.
