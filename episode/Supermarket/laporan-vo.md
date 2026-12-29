# Laporan VO: Kok susu di supermarket sering ada di paling belakang?

Video tanpa suara orang berdurasi 42 detik. Yang kurang tinggal rekaman ini: **satu kali Run, 5 blok, satu berkas WAV.** Setelah ada rekamannya, waktu tiap adegan disesuaikan ke suara, lalu video dirender ulang.

## Yang harus dibuat

| | |
|---|---|
| Tempat | Google AI Studio, TTS, mode dua pembicara |
| Max | Suara **Puck**, blok 1 sampai 4 |
| Nova | Suara **Achernar**, blok 5 |
| Hasil | Satu berkas WAV, simpan sebagai `episode/Supermarket/audio/semua.wav` |
| Total bicara | Sekitar 30 detik, di luar jeda |

Salin gaya bicara ke kolom Style, bukan ke teks. Tanda seperti `<whispers>` tetap ikut di teks.

- **Style Max:** Cowok 18 tahun, santai, penasaran, ekspresif, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.
- **Style Nova:** Cewek 18 tahun, datar, cuek, sedikit malas, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.

### Blok 1, Max (target 3 detik)

```text
Aku cuma mau beli susu!

<gasp> Bentar, bongkar dulu!
```

### Blok 2, Max (target 13 detik)

```text
Susu sering ditaruh di paling belakang.

Jadi kita lewatin rak yang lain dulu.

Di satu penelitian, makin jauh jalannya, makin banyak belanjanya.

Tiap nambah tujuh belas meter, nambah sekitar satu dolar.
```

### Blok 3, Max (target 7 detik)

```text
<whispers> Tapi, tahu nggak?

Alasannya bisa juga sederhana: kulkasnya diisi dari gudang.

Biar aman, bawa daftar belanja!
```

### Blok 4, Max (target 4 detik)

```text
<surprised> Eh, susunya mana?

<laugh> Oke, kebongkar!
```

### Blok 5, Nova (target 2 detik)

```text
Itu trolinya penuh.

Kelupaan.
```

## Target tiap kalimat

Urutannya mengikuti video. Kolom "Mulai" adalah detik di video sekarang. Lama bicara hanya perkiraan: beda sedikit tidak apa-apa, karena adegan mengikuti rekaman.

| # | Siapa | Kalimat | Mulai | Lama | Cara baca |
|---|---|---|---|---|---|
| 1 | Max | Aku cuma mau beli susu! | 1,0 | 2,0 dtk | Bingung lihat troli sendiri |
| 2 | Nova | Itu trolinya penuh. | 3,5 | 1,5 dtk | Datar |
| 3 | Max | (tarikan napas kaget) | 5,4 | 0,5 dtk |  |
| 4 | Max | Bentar, bongkar dulu! | 5,9 | 0,8 dtk | Frasa khas, paling ekspresif |
| 5 | Max | Susu sering ditaruh di paling belakang. | 7,6 | 2,5 dtk | Mulai menjelaskan |
| 6 | Max | Jadi kita lewatin rak yang lain dulu. | 10,7 | 2,5 dtk | Pelan, mulai curiga |
| 7 | Max | Di satu penelitian, makin jauh jalannya, makin banyak belanjanya. | 13,9 | 4,3 dtk | Takjub |
| 8 | Max | Tiap nambah tujuh belas meter, nambah sekitar satu dolar. | 18,8 | 3,6 dtk | Angka dibaca jelas |
| 9 | Max | Tapi, tahu nggak? | 23,4 | 1,1 dtk | Berbisik |
| 10 | Max | Alasannya bisa juga sederhana: kulkasnya diisi dari gudang. | 25,0 | 4,1 dtk | Membuka rahasia |
| 11 | Max | Biar aman, bawa daftar belanja! | 29,9 | 2,2 dtk | Memberi tips, ceria |
| 12 | Max | Eh, susunya mana? | 33,4 | 1,3 dtk | Panik cari-cari |
| 13 | Nova | Kelupaan. | 35,3 | 1,0 dtk | Datar |
| 14 | Max | (tawa pendek) | 37,1 | 0,5 dtk |  |
| 15 | Max | Oke, kebongkar! | 37,7 | 2,4 dtk | Hangat, penutup |

## Cek sebelum diunduh

- [ ] Semua kalimat ada, dan tidak ada yang diulang.
- [ ] Ada jeda hening di antara paragraf, supaya kalimat bisa dipotong bersih.
- [ ] Tanda gaya seperti "whispers" tidak ikut dibacakan.
- [ ] Suara Max dan Nova tidak tertukar.
- [ ] Ada dua alasan: belanja tambahan dan urusan rantai dingin. Jangan ditulis sebagai satu-satunya sebab.

Kalau hanya satu kalimat yang jelek, generate ulang blok itu saja dan simpan sebagai berkas tambahan di folder yang sama.

## Setelah VO ada (dikerjakan Claude)

1. Salin rekaman ke `gitu-3d/audio/supermarket.wav`.
2. Di `gitu-3d/supermarket.js`, tambahkan `vo: 'audio/supermarket.wav'` dan `cut` (detik mulai dan selesai tiap kalimat) pada `direct({ ... })`.
3. Cek lembar cuplikan, render ulang, lalu simpan sebagai `episode/Supermarket/supermarket.mp4`.

Bunyi efek sudah ada di video dan tidak perlu direkam.
