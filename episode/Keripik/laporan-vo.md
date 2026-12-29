# Laporan VO: Kok bungkus keripik banyak anginnya?

Video tanpa suara orang berdurasi 47 detik. Yang kurang tinggal rekaman ini: **satu kali Run, 5 blok, satu berkas WAV.** Setelah ada rekamannya, waktu tiap adegan disesuaikan ke suara, lalu video dirender ulang.

## Yang harus dibuat

| | |
|---|---|
| Tempat | Google AI Studio, TTS, mode dua pembicara |
| Max | Suara **Puck**, blok 1 sampai 4 |
| Nova | Suara **Achernar**, blok 5 |
| Hasil | Satu berkas WAV, simpan sebagai `episode/Keripik/audio/semua.wav` |
| Total bicara | Sekitar 35 detik, di luar jeda |

Salin gaya bicara ke kolom Style, bukan ke teks. Tanda seperti `<whispers>` tetap ikut di teks.

- **Style Max:** Cowok 18 tahun, santai, penasaran, ekspresif, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.
- **Style Nova:** Cewek 18 tahun, datar, cuek, sedikit malas, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.

### Blok 1, Max (target 5 detik)

```text
Asyik, keripik jumbo!

Lho... isinya cuma segini?

<gasp> Bentar, bongkar dulu!
```

### Blok 2, Max (target 13 detik)

```text
Itu bukan angin biasa.

Isinya umumnya gas nitrogen.

Soalnya, oksigen bikin minyak di keripik cepat tengik.

Jadi, oksigennya diusir, diganti nitrogen.

Gasnya juga jadi bantal, biar keripiknya nggak remuk.
```

### Blok 3, Max (target 8 detik)

```text
<whispers> Tapi, tahu nggak?

<surprised> Di pesawat, bungkusnya bisa makin menggembung!

Soalnya, tekanan udara di kabin lebih rendah daripada di darat.
```

### Blok 4, Max (target 6 detik)

```text
Berarti makan keripiknya di pesawat, biar makin banyak!

<laugh> Oke, kebongkar!
```

### Blok 5, Nova (target 3 detik)

```text
Kamu beli angin.

Yang nambah anginnya.
```

## Target tiap kalimat

Urutannya mengikuti video. Kolom "Mulai" adalah detik di video sekarang. Lama bicara hanya perkiraan: beda sedikit tidak apa-apa, karena adegan mengikuti rekaman.

| # | Siapa | Kalimat | Mulai | Lama | Cara baca |
|---|---|---|---|---|---|
| 1 | Max | Asyik, keripik jumbo! | 0,6 | 1,5 dtk | Girang |
| 2 | Max | Lho... isinya cuma segini? | 3,2 | 1,8 dtk | Kecewa, bingung |
| 3 | Nova | Kamu beli angin. | 5,5 | 1,3 dtk | Datar |
| 4 | Max | (tarikan napas kaget) | 7,2 | 0,5 dtk |  |
| 5 | Max | Bentar, bongkar dulu! | 7,7 | 0,8 dtk | Frasa khas, paling ekspresif |
| 6 | Max | Itu bukan angin biasa. | 9,4 | 1,8 dtk | Sok misterius |
| 7 | Max | Isinya umumnya gas nitrogen. | 11,6 | 2,0 dtk | Istilah penting, jelas |
| 8 | Max | Soalnya, oksigen bikin minyak di keripik cepat tengik. | 14,2 | 3,4 dtk | Menjelaskan. "Tengik" agak jijik |
| 9 | Max | Jadi, oksigennya diusir, diganti nitrogen. | 18,1 | 2,9 dtk | Tegas |
| 10 | Max | Gasnya juga jadi bantal, biar keripiknya nggak remuk. | 21,7 | 3,2 dtk | Semangat |
| 11 | Max | Tapi, tahu nggak? | 26,0 | 1,1 dtk | Berbisik |
| 12 | Max | Di pesawat, bungkusnya bisa makin menggembung! | 27,7 | 2,7 dtk | Heran |
| 13 | Max | Soalnya, tekanan udara di kabin lebih rendah daripada di darat. | 30,9 | 4,3 dtk | Menjelaskan, pelan |
| 14 | Max | Berarti makan keripiknya di pesawat, biar makin banyak! | 36,2 | 3,6 dtk | Yakin, merasa pintar |
| 15 | Nova | Yang nambah anginnya. | 40,2 | 1,3 dtk | Datar |
| 16 | Max | (tawa pendek) | 42,3 | 0,5 dtk |  |
| 17 | Max | Oke, kebongkar! | 42,9 | 2,4 dtk | Hangat, penutup |

## Cek sebelum diunduh

- [ ] Semua kalimat ada, dan tidak ada yang diulang.
- [ ] Ada jeda hening di antara paragraf, supaya kalimat bisa dipotong bersih.
- [ ] Tanda gaya seperti "whispers" tidak ikut dibacakan.
- [ ] Suara Max dan Nova tidak tertukar.
- [ ] Naskah memakai "umumnya nitrogen", karena tidak semua merek sama. Merek di layar (KRIUK!) karangan.

Kalau hanya satu kalimat yang jelek, generate ulang blok itu saja dan simpan sebagai berkas tambahan di folder yang sama.

## Setelah VO ada (dikerjakan Claude)

1. Salin rekaman ke `gitu-3d/audio/keripik.wav`.
2. Di `gitu-3d/keripik.js`, tambahkan `vo: 'audio/keripik.wav'` dan `cut` (detik mulai dan selesai tiap kalimat) pada `direct({ ... })`.
3. Cek lembar cuplikan, render ulang, lalu simpan sebagai `episode/Keripik/keripik.mp4`.

Bunyi efek sudah ada di video dan tidak perlu direkam.
