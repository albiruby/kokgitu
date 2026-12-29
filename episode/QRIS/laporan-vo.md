# Laporan VO: Kok pembayaran QRIS bisa langsung masuk?

Video tanpa suara orang berdurasi 42 detik. Yang kurang tinggal rekaman ini: **satu kali Run, 5 blok, satu berkas WAV.** Setelah ada rekamannya, waktu tiap adegan disesuaikan ke suara, lalu video dirender ulang.

## Yang harus dibuat

| | |
|---|---|
| Tempat | Google AI Studio, TTS, mode dua pembicara |
| Max | Suara **Puck**, blok 1 sampai 4 |
| Nova | Suara **Achernar**, blok 5 |
| Hasil | Satu berkas WAV, simpan sebagai `episode/QRIS/audio/semua.wav` |
| Total bicara | Sekitar 30 detik, di luar jeda |

Salin gaya bicara ke kolom Style, bukan ke teks. Tanda seperti `<whispers>` tetap ikut di teks.

- **Style Max:** Cowok 18 tahun, santai, penasaran, ekspresif, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.
- **Style Nova:** Cewek 18 tahun, datar, cuek, sedikit malas, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.

### Blok 1, Max (target 3 detik)

```text
<surprised> Lho, udah masuk? Cepat banget!

<gasp> Bentar, bongkar dulu!
```

### Blok 2, Max (target 13 detik)

```text
Kode QR itu semacam alamat si penjual.

Begitu dibayar, aplikasimu ngecek: saldonya cukup?

Pesannya lewat lembaga switcing, semacam kantor pos pusat.

Terus diterusin ke aplikasi penjual, dan... ting!
```

### Blok 3, Max (target 8 detik)

```text
<whispers> Tapi, tahu nggak?

Yang sampai duluan itu cuma pesannya.

Uangnya bisa masuk rekening belakangan, misalnya besoknya.
```

### Blok 4, Max (target 4 detik)

```text
Kalau saldoku kosong?

<laugh> Oke, kebongkar!
```

### Blok 5, Nova (target 3 detik)

```text
Itu baru kabarnya.

Yang masuk malunya.
```

## Target tiap kalimat

Urutannya mengikuti video. Kolom "Mulai" adalah detik di video sekarang. Lama bicara hanya perkiraan: beda sedikit tidak apa-apa, karena adegan mengikuti rekaman.

| # | Siapa | Kalimat | Mulai | Lama | Cara baca |
|---|---|---|---|---|---|
| 1 | Max | Lho, udah masuk? Cepat banget! | 1,5 | 1,8 dtk | Kaget senang |
| 2 | Nova | Itu baru kabarnya. | 3,8 | 1,5 dtk | Datar |
| 3 | Max | (tarikan napas kaget) | 5,7 | 0,5 dtk |  |
| 4 | Max | Bentar, bongkar dulu! | 6,2 | 0,8 dtk | Frasa khas, paling ekspresif |
| 5 | Max | Kode QR itu semacam alamat si penjual. | 7,9 | 2,7 dtk | Mulai menjelaskan |
| 6 | Max | Begitu dibayar, aplikasimu ngecek: saldonya cukup? | 11,2 | 3,4 dtk | Agak deg-degan |
| 7 | Max | Pesannya lewat lembaga switcing, semacam kantor pos pusat. | 15,3 | 3,4 dtk | "Switching" dibaca "swicing" |
| 8 | Max | Terus diterusin ke aplikasi penjual, dan... ting! | 19,3 | 3,1 dtk | Makin semangat, "ting" ceria |
| 9 | Max | Tapi, tahu nggak? | 23,4 | 1,1 dtk | Berbisik |
| 10 | Max | Yang sampai duluan itu cuma pesannya. | 25,0 | 2,7 dtk | Membuka rahasia |
| 11 | Max | Uangnya bisa masuk rekening belakangan, misalnya besoknya. | 28,3 | 3,8 dtk | Heran |
| 12 | Max | Kalau saldoku kosong? | 33,3 | 1,7 dtk | Penasaran polos |
| 13 | Nova | Yang masuk malunya. | 35,5 | 1,3 dtk | Datar |
| 14 | Max | (tawa pendek) | 37,6 | 0,5 dtk |  |
| 15 | Max | Oke, kebongkar! | 38,2 | 2,4 dtk | Hangat, penutup |

## Cek sebelum diunduh

- [ ] Semua kalimat ada, dan tidak ada yang diulang.
- [ ] Ada jeda hening di antara paragraf, supaya kalimat bisa dipotong bersih.
- [ ] Tanda gaya seperti "whispers" tidak ikut dibacakan.
- [ ] Suara Max dan Nova tidak tertukar.
- [ ] Waktu dana masuk ke rekening beda-beda tiap penyedia. Kode QR di video hanya berisi tulisan UNPACK, bukan kode pembayaran.

Kalau hanya satu kalimat yang jelek, generate ulang blok itu saja dan simpan sebagai berkas tambahan di folder yang sama.

## Setelah VO ada (dikerjakan Claude)

1. Salin rekaman ke `gitu-3d/audio/qris.wav`.
2. Di `gitu-3d/qris.js`, tambahkan `vo: 'audio/qris.wav'` dan `cut` (detik mulai dan selesai tiap kalimat) pada `direct({ ... })`.
3. Cek lembar cuplikan, render ulang, lalu simpan sebagai `episode/QRIS/qris.mp4`.

Bunyi efek sudah ada di video dan tidak perlu direkam.
