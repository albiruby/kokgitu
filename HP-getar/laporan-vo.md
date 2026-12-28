# Laporan VO: Kok HP terasa getar, padahal nggak?

Video tanpa suara orang berdurasi 44 detik. Yang kurang tinggal rekaman ini: **satu kali Run, 5 blok, satu berkas WAV.** Setelah ada rekamannya, waktu tiap adegan disesuaikan ke suara, lalu video dirender ulang.

## Yang harus dibuat

| | |
|---|---|
| Tempat | Google AI Studio, TTS, mode dua pembicara |
| Gitu | Suara **Puck**, blok 1 sampai 4 |
| Tara | Suara **Achernar**, blok 5 |
| Hasil | Satu berkas WAV, simpan sebagai `HP-getar/audio/semua.wav` |
| Total bicara | Sekitar 32 detik, di luar jeda |

Salin gaya bicara ke kolom Style, bukan ke teks. Tanda seperti `<whispers>` tetap ikut di teks.

- **Style Gitu:** Cowok 18 tahun, santai, penasaran, ekspresif, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.
- **Style Tara:** Cewek 18 tahun, datar, cuek, sedikit malas, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.

### Blok 1, Gitu (target 4 detik)

```text
Eh, HP-ku getar!

Lho, berhenti?

Eh, getar lagi!

<gasp> Kok gitu?!
```

### Blok 2, Gitu (target 15 detik)

```text
Ini ada namanya: getaran hantu!

Di satu survei staf rumah sakit, enam puluh delapan persen pernah ngalamin.

Penyebabnya belum pasti.

Dugaannya, otak kita salah baca rasa di kulit.

<surprised> Gesekan baju aja bisa dikira getaran!
```

### Blok 3, Gitu (target 6 detik)

```text
<whispers> Tapi, tahu nggak?

Yang nyimpen di saku dada lebih sering ngalamin...

daripada yang di sabuk.
```

### Blok 4, Gitu (target 4 detik)

```text
Ah, paling getaran hantu.

<laugh> Hal biasa, ternyata luar biasa.
```

### Blok 5, Tara (target 3 detik)

```text
HP-mu di meja.

Itu ibumu. Udah lima kali.
```

## Target tiap kalimat

Urutannya mengikuti video. Kolom "Mulai" adalah detik di video sekarang. Lama bicara hanya perkiraan: beda sedikit tidak apa-apa, karena adegan mengikuti rekaman.

| # | Siapa | Kalimat | Mulai | Lama | Cara baca |
|---|---|---|---|---|---|
| 1 | Gitu | Eh, HP-ku getar! | 0,6 | 1,0 dtk | Kaget, "hape" |
| 2 | Gitu | Lho, berhenti? | 2,2 | 1,0 dtk | Bingung |
| 3 | Gitu | Eh, getar lagi! | 3,7 | 1,1 dtk | Lebih heboh |
| 4 | Tara | HP-mu di meja. | 5,3 | 1,0 dtk | Datar |
| 5 | Gitu | (tarikan napas kaget) | 6,8 | 0,5 dtk |  |
| 6 | Gitu | Kok gitu?! | 7,3 | 0,8 dtk | Frasa khas, paling ekspresif |
| 7 | Gitu | Ini ada namanya: getaran hantu! | 9,0 | 2,4 dtk | Sok misterius |
| 8 | Gitu | Di satu survei staf rumah sakit, enam puluh delapan persen pernah ngalamin. | 11,9 | 4,6 dtk | Angka dibaca jelas |
| 9 | Gitu | Penyebabnya belum pasti. | 17,2 | 1,7 dtk | Jujur |
| 10 | Gitu | Dugaannya, otak kita salah baca rasa di kulit. | 19,2 | 3,2 dtk | Menjelaskan, pelan |
| 11 | Gitu | Gesekan baju aja bisa dikira getaran! | 22,8 | 2,9 dtk | Heran |
| 12 | Gitu | Tapi, tahu nggak? | 26,4 | 1,1 dtk | Berbisik |
| 13 | Gitu | Yang nyimpen di saku dada lebih sering ngalamin... | 28,0 | 2,9 dtk | Membuka rahasia |
| 14 | Gitu | daripada yang di sabuk. | 31,2 | 1,7 dtk | Menutup kalimat |
| 15 | Gitu | Ah, paling getaran hantu. | 34,7 | 1,7 dtk | Sok tahu, santai |
| 16 | Tara | Itu ibumu. Udah lima kali. | 36,9 | 2,2 dtk | Datar |
| 17 | Gitu | (tawa pendek) | 39,9 | 0,5 dtk | Tawa gugup |
| 18 | Gitu | Hal biasa, ternyata luar biasa. | 40,5 | 2,4 dtk | Hangat, penutup |

## Cek sebelum diunduh

- [ ] Semua kalimat ada, dan tidak ada yang diulang.
- [ ] Ada jeda hening di antara paragraf, supaya kalimat bisa dipotong bersih.
- [ ] Tanda gaya seperti "whispers" tidak ikut dibacakan.
- [ ] Suara Gitu dan Tara tidak tertukar.
- [ ] Penyebabnya belum pasti, jadi naskah memakai "dugaannya". Angka saku dada adalah hubungan, bukan bukti penyebab.

Kalau hanya satu kalimat yang jelek, generate ulang blok itu saja dan simpan sebagai berkas tambahan di folder yang sama.

## Setelah VO ada (dikerjakan Claude)

1. Salin rekaman ke `gitu-3d/audio/getar.wav`.
2. Di `gitu-3d/getar.js`, tambahkan `vo: 'audio/getar.wav'` dan `cut` (detik mulai dan selesai tiap kalimat) pada `direct({ ... })`.
3. Cek lembar cuplikan, render ulang, lalu simpan sebagai `HP-getar/hp-getar.mp4`.

Bunyi efek sudah ada di video dan tidak perlu direkam.
