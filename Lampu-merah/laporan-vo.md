# Laporan VO: Kok lampu merah tahu kapan harus ganti?

Video tanpa suara orang berdurasi 47 detik. Yang kurang tinggal rekaman ini: **satu kali Run, 5 blok, satu berkas WAV.** Setelah ada rekamannya, waktu tiap adegan disesuaikan ke suara, lalu video dirender ulang.

## Yang harus dibuat

| | |
|---|---|
| Tempat | Google AI Studio, TTS, mode dua pembicara |
| Gitu | Suara **Puck**, blok 1 sampai 4 |
| Tara | Suara **Achernar**, blok 5 |
| Hasil | Satu berkas WAV, simpan sebagai `Lampu-merah/audio/semua.wav` |
| Total bicara | Sekitar 35 detik, di luar jeda |

Salin gaya bicara ke kolom Style, bukan ke teks. Tanda seperti `<whispers>` tetap ikut di teks.

- **Style Gitu:** Cowok 18 tahun, santai, penasaran, ekspresif, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.
- **Style Tara:** Cewek 18 tahun, datar, cuek, sedikit malas, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.

### Blok 1, Gitu (target 4 detik)

```text
Lama banget! Padahal jalannya kosong!

<gasp> Kok gitu?!
```

### Blok 2, Gitu (target 13 detik)

```text
Ada lampu yang ganti pakai jadwal tetap.

Mau rame, mau kosong, hitungannya sama aja.

Ada juga yang pakai sensor.

Misalnya, kumparan kabel di bawah aspal.

Ada mobil di atasnya, lampunya dikasih tahu.
```

### Blok 3, Gitu (target 8 detik)

```text
<whispers> Tapi, tahu nggak?

<surprised> Yang dirasakan bukan beratnya, tapi logamnya!

Di Jakarta, sebagian lampu malah dibantu kamera dan e-ai.
```

### Blok 4, Gitu (target 6 detik)

```text
Kalau aku bawa wajan, lampunya tahu nggak?

<laugh> Hal biasa, ternyata luar biasa.
```

### Blok 5, Tara (target 4 detik)

```text
Lampunya nggak tahu kamu di situ.

Nggak. Malu-maluin, iya.
```

## Target tiap kalimat

Urutannya mengikuti video. Kolom "Mulai" adalah detik di video sekarang. Lama bicara hanya perkiraan: beda sedikit tidak apa-apa, karena adegan mengikuti rekaman.

| # | Siapa | Kalimat | Mulai | Lama | Cara baca |
|---|---|---|---|---|---|
| 1 | Gitu | Lama banget! Padahal jalannya kosong! | 0,9 | 2,4 dtk | Kesal |
| 2 | Tara | Lampunya nggak tahu kamu di situ. | 3,8 | 2,2 dtk | Datar |
| 3 | Gitu | (tarikan napas kaget) | 6,3 | 0,5 dtk |  |
| 4 | Gitu | Kok gitu?! | 6,8 | 0,8 dtk | Frasa khas, paling ekspresif |
| 5 | Gitu | Ada lampu yang ganti pakai jadwal tetap. | 8,5 | 2,7 dtk | Mulai menjelaskan |
| 6 | Gitu | Mau rame, mau kosong, hitungannya sama aja. | 11,7 | 3,1 dtk | Pasrah |
| 7 | Gitu | Ada juga yang pakai sensor. | 15,5 | 2,0 dtk | Semangat |
| 8 | Gitu | Misalnya, kumparan kabel di bawah aspal. | 17,9 | 2,5 dtk | Istilah penting, jelas |
| 9 | Gitu | Ada mobil di atasnya, lampunya dikasih tahu. | 20,9 | 3,1 dtk | Ceria |
| 10 | Gitu | Tapi, tahu nggak? | 25,0 | 1,1 dtk | Berbisik |
| 11 | Gitu | Yang dirasakan bukan beratnya, tapi logamnya! | 26,6 | 2,9 dtk | Takjub |
| 12 | Gitu | Di Jakarta, sebagian lampu malah dibantu kamera dan e-ai. | 30,7 | 4,1 dtk | "AI" dibaca "e-ai" |
| 13 | Gitu | Kalau aku bawa wajan, lampunya tahu nggak? | 36,1 | 2,9 dtk | Penuh harap |
| 14 | Tara | Nggak. Malu-maluin, iya. | 39,6 | 1,7 dtk | Datar |
| 15 | Gitu | (tawa pendek) | 42,0 | 0,5 dtk |  |
| 16 | Gitu | Hal biasa, ternyata luar biasa. | 42,6 | 2,4 dtk | Hangat, penutup |

## Cek sebelum diunduh

- [ ] Semua kalimat ada, dan tidak ada yang diulang.
- [ ] Ada jeda hening di antara paragraf, supaya kalimat bisa dipotong bersih.
- [ ] Tanda gaya seperti "whispers" tidak ikut dibacakan.
- [ ] Suara Gitu dan Tara tidak tertukar.
- [ ] "AI" dibaca "e-ai". Bilang "sebagian lampu" di Jakarta, bukan semua.

Kalau hanya satu kalimat yang jelek, generate ulang blok itu saja dan simpan sebagai berkas tambahan di folder yang sama.

## Setelah VO ada (dikerjakan Claude)

1. Salin rekaman ke `gitu-3d/audio/lampu.wav`.
2. Di `gitu-3d/lampu.js`, tambahkan `vo: 'audio/lampu.wav'` dan `cut` (detik mulai dan selesai tiap kalimat) pada `direct({ ... })`.
3. Cek lembar cuplikan, render ulang, lalu simpan sebagai `Lampu-merah/lampu-merah.mp4`.

Bunyi efek sudah ada di video dan tidak perlu direkam.
