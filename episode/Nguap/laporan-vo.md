# Laporan VO: Kok nguap bisa nular?

Video tanpa suara orang berdurasi 49 detik. Yang kurang tinggal rekaman ini: **satu kali Run, 5 blok, satu berkas WAV.** Setelah ada rekamannya, waktu tiap adegan disesuaikan ke suara, lalu video dirender ulang.

## Yang harus dibuat

| | |
|---|---|
| Tempat | Google AI Studio, TTS, mode dua pembicara |
| Max | Suara **Puck**, blok 1 sampai 4 |
| Nova | Suara **Achernar**, blok 5 |
| Hasil | Satu berkas WAV, simpan sebagai `episode/Nguap/audio/semua.wav` |
| Total bicara | Sekitar 36 detik, di luar jeda |

Salin gaya bicara ke kolom Style, bukan ke teks. Tanda seperti `<whispers>` tetap ikut di teks.

- **Style Max:** Cowok 18 tahun, santai, penasaran, ekspresif, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.
- **Style Nova:** Cewek 18 tahun, datar, cuek, sedikit malas, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.

### Blok 1, Max (target 6 detik)

```text
Kamu ngantuk, ya?

<yawn> Lho, kok aku ikutan nguap?

<gasp> Bentar, bongkar dulu!
```

### Blok 2, Max (target 15 detik)

```text
Nguap memang bisa nular.

Di satu penelitian, tiga ratus dua puluh delapan orang nonton video orang nguap.

<surprised> Sekitar dua pertiganya ikut nguap!

Penyebabnya? Belum pasti.

Sering dikaitkan sama empati, tapi buktinya masih campur.
```

### Blok 3, Max (target 4 detik)

```text
<whispers> Dan, tahu nggak?

Anjing juga bisa ketularan nguap dari manusia!
```

### Blok 4, Max (target 5 detik)

```text
Kamu yang nonton, ikut nguap nggak?

<laugh> Oke, kebongkar!
```

### Blok 5, Nova (target 5 detik)

```text
<yawn> Kamu ketularan.

Tadi aku cuma pura-pura.
```

## Target tiap kalimat

Urutannya mengikuti video. Kolom "Mulai" adalah detik di video sekarang. Lama bicara hanya perkiraan: beda sedikit tidak apa-apa, karena adegan mengikuti rekaman.

| # | Siapa | Kalimat | Mulai | Lama | Cara baca |
|---|---|---|---|---|---|
| 1 | Nova | (menguap panjang) | 0,3 | 1,9 dtk | Menguap panjang |
| 2 | Max | Kamu ngantuk, ya? | 2,5 | 1,1 dtk | Perhatian |
| 3 | Max | (menguap panjang) | 3,9 | 1,9 dtk | Menguap lebih heboh |
| 4 | Max | Lho, kok aku ikutan nguap? | 6,1 | 1,8 dtk | Bingung |
| 5 | Nova | Kamu ketularan. | 8,5 | 1,3 dtk | Datar |
| 6 | Max | (tarikan napas kaget) | 10,2 | 0,4 dtk |  |
| 7 | Max | Bentar, bongkar dulu! | 10,7 | 0,8 dtk | Frasa khas, paling ekspresif |
| 8 | Max | Nguap memang bisa nular. | 12,3 | 1,7 dtk | Mulai menjelaskan |
| 9 | Max | Di satu penelitian, tiga ratus dua puluh delapan orang nonton video orang nguap. | 14,5 | 5,5 dtk | Angka dibaca jelas |
| 10 | Max | Sekitar dua pertiganya ikut nguap! | 20,7 | 2,5 dtk | Takjub |
| 11 | Max | Penyebabnya? Belum pasti. | 24,7 | 1,7 dtk | Jujur |
| 12 | Max | Sering dikaitkan sama empati, tapi buktinya masih campur. | 26,9 | 3,8 dtk | Menjelaskan, pelan |
| 13 | Max | Dan, tahu nggak? | 31,3 | 1,0 dtk | Berbisik |
| 14 | Max | Anjing juga bisa ketularan nguap dari manusia! | 32,8 | 3,4 dtk | Gemas |
| 15 | Max | Kamu yang nonton, ikut nguap nggak? | 38,8 | 2,0 dtk | Ke penonton, jail |
| 16 | Nova | Tadi aku cuma pura-pura. | 41,4 | 2,0 dtk | Sangat datar |
| 17 | Max | (tawa pendek) | 44,3 | 0,5 dtk |  |
| 18 | Max | Oke, kebongkar! | 44,9 | 2,4 dtk | Hangat, penutup |

## Cek sebelum diunduh

- [ ] Semua kalimat ada, dan tidak ada yang diulang.
- [ ] Ada jeda hening di antara paragraf, supaya kalimat bisa dipotong bersih.
- [ ] Tanda gaya seperti "whispers" tidak ikut dibacakan.
- [ ] Suara Max dan Nova tidak tertukar.
- [ ] Dua suara menguap (Nova dulu, lalu Max) harus terdengar panjang dan alami. Kalau AI Studio tidak bisa, rekam sendiri.

Kalau hanya satu kalimat yang jelek, generate ulang blok itu saja dan simpan sebagai berkas tambahan di folder yang sama.

## Setelah VO ada (dikerjakan Claude)

1. Salin rekaman ke `gitu-3d/audio/menguap.wav`.
2. Di `gitu-3d/menguap.js`, tambahkan `vo: 'audio/menguap.wav'` dan `cut` (detik mulai dan selesai tiap kalimat) pada `direct({ ... })`.
3. Cek lembar cuplikan, render ulang, lalu simpan sebagai `episode/Nguap/nguap.mp4`.

Bunyi efek sudah ada di video dan tidak perlu direkam.
