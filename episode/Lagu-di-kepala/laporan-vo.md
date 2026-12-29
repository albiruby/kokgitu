# Laporan VO: Kok lagu bisa nyangkut di kepala?

Video tanpa suara orang berdurasi 44 detik. Yang kurang tinggal rekaman ini: **satu kali Run, 5 blok, satu berkas WAV.** Setelah ada rekamannya, waktu tiap adegan disesuaikan ke suara, lalu video dirender ulang.

## Yang harus dibuat

| | |
|---|---|
| Tempat | Google AI Studio, TTS, mode dua pembicara |
| Max | Suara **Puck**, blok 1 sampai 4 |
| Nova | Suara **Achernar**, blok 5 |
| Hasil | Satu berkas WAV, simpan sebagai `episode/Lagu-di-kepala/audio/semua.wav` |
| Total bicara | Sekitar 32 detik, di luar jeda |

Salin gaya bicara ke kolom Style, bukan ke teks. Tanda seperti `<whispers>` tetap ikut di teks.

- **Style Max:** Cowok 18 tahun, santai, penasaran, ekspresif, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.
- **Style Nova:** Cewek 18 tahun, datar, cuek, sedikit malas, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.

### Blok 1, Max (target 3 detik)

```text
Na na na... Aduh, nggak mau berhenti!

<gasp> Bentar, bongkar dulu!
```

### Blok 2, Max (target 16 detik)

```text
Namanya irworm, alias cacing telinga.

Tenang, bukan cacing beneran!

Biasanya lagunya gampang diingat dan baru kita dengar.

Potongannya nyangkut, terus diulang-ulang sama otak.

<surprised> Di satu survei, lebih dari sembilan dari sepuluh orang ngalamin tiap minggu!
```

### Blok 3, Max (target 7 detik)

```text
<whispers> Tapi, tahu nggak?

Ngunyah permen karet bisa bantu ngusir!

Mulutnya sibuk, jadi otak susah nyanyi diam-diam.
```

### Blok 4, Max (target 4 detik)

```text
Wah, hilang!

<laugh> Oke, kebongkar!
```

### Blok 5, Nova (target 2 detik)

```text
Udah tiga jam.

Na na na...
```

## Target tiap kalimat

Urutannya mengikuti video. Kolom "Mulai" adalah detik di video sekarang. Lama bicara hanya perkiraan: beda sedikit tidak apa-apa, karena adegan mengikuti rekaman.

| # | Siapa | Kalimat | Mulai | Lama | Cara baca |
|---|---|---|---|---|---|
| 1 | Max | Na na na... Aduh, nggak mau berhenti! | 0,3 | 2,2 dtk | Bersenandung, lalu panik. Nadanya bebas, jangan pakai lagu yang sudah ada |
| 2 | Nova | Udah tiga jam. | 3,0 | 1,1 dtk | Datar, capek |
| 3 | Max | (tarikan napas kaget) | 4,6 | 0,5 dtk |  |
| 4 | Max | Bentar, bongkar dulu! | 5,1 | 0,8 dtk | Frasa khas, paling ekspresif |
| 5 | Max | Namanya irworm, alias cacing telinga. | 6,7 | 2,5 dtk | "Earworm" dibaca "ir-worm" |
| 6 | Max | Tenang, bukan cacing beneran! | 9,9 | 1,8 dtk | Menenangkan, geli |
| 7 | Max | Biasanya lagunya gampang diingat dan baru kita dengar. | 12,3 | 3,6 dtk | Mulai jelas |
| 8 | Max | Potongannya nyangkut, terus diulang-ulang sama otak. | 16,5 | 3,2 dtk | Seperti kaset rusak |
| 9 | Max | Di satu survei, lebih dari sembilan dari sepuluh orang ngalamin tiap minggu! | 20,4 | 5,0 dtk | Takjub |
| 10 | Max | Tapi, tahu nggak? | 26,4 | 1,1 dtk | Berbisik |
| 11 | Max | Ngunyah permen karet bisa bantu ngusir! | 28,0 | 2,4 dtk | Membuka rahasia |
| 12 | Max | Mulutnya sibuk, jadi otak susah nyanyi diam-diam. | 31,1 | 3,2 dtk | Menjelaskan, sambil geli |
| 13 | Max | Wah, hilang! | 36,2 | 0,8 dtk | Lega banget |
| 14 | Nova | Na na na... | 37,7 | 0,8 dtk | Datar, tanpa sadar bersenandung |
| 15 | Max | (tawa pendek) | 39,3 | 0,5 dtk |  |
| 16 | Max | Oke, kebongkar! | 39,9 | 2,4 dtk | Hangat, penutup |

## Cek sebelum diunduh

- [ ] Semua kalimat ada, dan tidak ada yang diulang.
- [ ] Ada jeda hening di antara paragraf, supaya kalimat bisa dipotong bersih.
- [ ] Tanda gaya seperti "whispers" tidak ikut dibacakan.
- [ ] Suara Max dan Nova tidak tertukar.
- [ ] Permen karet mengurangi, bukan menghilangkan. Jangan memakai lagu berhak cipta.

Kalau hanya satu kalimat yang jelek, generate ulang blok itu saja dan simpan sebagai berkas tambahan di folder yang sama.

## Setelah VO ada (dikerjakan Claude)

1. Salin rekaman ke `gitu-3d/audio/lagu.wav`.
2. Di `gitu-3d/lagu.js`, tambahkan `vo: 'audio/lagu.wav'` dan `cut` (detik mulai dan selesai tiap kalimat) pada `direct({ ... })`.
3. Cek lembar cuplikan, render ulang, lalu simpan sebagai `episode/Lagu-di-kepala/lagu-di-kepala.mp4`.

Bunyi efek sudah ada di video dan tidak perlu direkam.
