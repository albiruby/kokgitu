# Laporan VO: Ada orang yang kerjanya tidur di hotel?

Video tanpa suara orang berdurasi 41 detik. Yang kurang tinggal rekaman ini: **satu kali Run, 5 blok, satu berkas WAV.** Setelah ada rekamannya, waktu tiap adegan disesuaikan ke suara, lalu video dirender ulang.

## Yang harus dibuat

| | |
|---|---|
| Tempat | Google AI Studio, TTS, mode dua pembicara |
| Gitu | Suara **Puck**, blok 1 sampai 4 |
| Tara | Suara **Achernar**, blok 5 |
| Hasil | Satu berkas WAV, simpan sebagai `Tidur-di-hotel/audio/semua.wav` |
| Total bicara | Sekitar 29 detik, di luar jeda |

Salin gaya bicara ke kolom Style, bukan ke teks. Tanda seperti `<whispers>` tetap ikut di teks.

- **Style Gitu:** Cowok 18 tahun, santai, penasaran, ekspresif, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.
- **Style Tara:** Cewek 18 tahun, datar, cuek, sedikit malas, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.

### Blok 1, Gitu (target 3 detik)

```text
<surprised> Dia tidur, terus dibayar?!

<gasp> Kok gitu?!
```

### Blok 2, Gitu (target 12 detik)

```text
Namanya inspektur hotel, atau tamu misterius.

Dia nginap diam-diam, kayak tamu biasa.

Yang dicatat: disambutnya cepat nggak?

Kamarnya bersih nggak? Rambut di seprai juga dicari!
```

### Blok 3, Gitu (target 7 detik)

```text
<whispers> Tapi, tahu nggak?

Ada yang sengaja ngacak sepatunya sendiri.

Buat ngecek: dirapiin, atau dibiarin?
```

### Blok 4, Gitu (target 5 detik)

```text
Aku juga bisa tidur seharian!

<laugh> Hal biasa, ternyata luar biasa.
```

### Blok 5, Tara (target 2 detik)

```text
Jangan iri.

Laporannya mana?
```

## Target tiap kalimat

Urutannya mengikuti video. Kolom "Mulai" adalah detik di video sekarang. Lama bicara hanya perkiraan: beda sedikit tidak apa-apa, karena adegan mengikuti rekaman.

| # | Siapa | Kalimat | Mulai | Lama | Cara baca |
|---|---|---|---|---|---|
| 1 | Gitu | Dia tidur, terus dibayar?! | 0,9 | 1,8 dtk | Nggak percaya |
| 2 | Tara | Jangan iri. | 3,2 | 1,0 dtk | Datar |
| 3 | Gitu | (tarikan napas kaget) | 4,6 | 0,5 dtk |  |
| 4 | Gitu | Kok gitu?! | 5,1 | 0,8 dtk | Frasa khas, paling ekspresif |
| 5 | Gitu | Namanya inspektur hotel, atau tamu misterius. | 6,8 | 3,2 dtk | Sok misterius |
| 6 | Gitu | Dia nginap diam-diam, kayak tamu biasa. | 10,5 | 2,9 dtk | Pelan |
| 7 | Gitu | Yang dicatat: disambutnya cepat nggak? | 14,0 | 2,2 dtk | Serius |
| 8 | Gitu | Kamarnya bersih nggak? Rambut di seprai juga dicari! | 16,7 | 3,2 dtk | Agak geli |
| 9 | Gitu | Tapi, tahu nggak? | 20,9 | 1,1 dtk | Berbisik |
| 10 | Gitu | Ada yang sengaja ngacak sepatunya sendiri. | 22,5 | 2,9 dtk | Membuka rahasia |
| 11 | Gitu | Buat ngecek: dirapiin, atau dibiarin? | 26,0 | 2,9 dtk | Penasaran |
| 12 | Gitu | Aku juga bisa tidur seharian! | 31,4 | 2,4 dtk | Yakin banget |
| 13 | Tara | Laporannya mana? | 34,3 | 1,3 dtk | Datar |
| 14 | Gitu | (tawa pendek) | 36,4 | 0,5 dtk |  |
| 15 | Gitu | Hal biasa, ternyata luar biasa. | 37,0 | 2,4 dtk | Hangat, penutup |

## Cek sebelum diunduh

- [ ] Semua kalimat ada, dan tidak ada yang diulang.
- [ ] Ada jeda hening di antara paragraf, supaya kalimat bisa dipotong bersih.
- [ ] Tanda gaya seperti "whispers" tidak ikut dibacakan.
- [ ] Suara Gitu dan Tara tidak tertukar.
- [ ] Jangan menyebut mereka dibayar "cuma buat tidur"; tidur itu bagian kecil dari kerjanya.

Kalau hanya satu kalimat yang jelek, generate ulang blok itu saja dan simpan sebagai berkas tambahan di folder yang sama.

## Setelah VO ada (dikerjakan Claude)

1. Salin rekaman ke `gitu-3d/audio/hotel.wav`.
2. Di `gitu-3d/hotel.js`, tambahkan `vo: 'audio/hotel.wav'` dan `cut` (detik mulai dan selesai tiap kalimat) pada `direct({ ... })`.
3. Cek lembar cuplikan, render ulang, lalu simpan sebagai `Tidur-di-hotel/tidur-di-hotel.mp4`.

Bunyi efek sudah ada di video dan tidak perlu direkam.
