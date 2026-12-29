# Katalog lokasi

Cek daftar ini sebelum membuat tempat baru. Tempat yang sama harus terlihat sama di semua episode.

## Lokasi bersama

Dipakai lagi lewat `import`, jadi perubahannya ikut ke semua episode yang memakainya.

| Lokasi | Ciri tetap | Kode | Dipakai di |
|---|---|---|---|
| **Warung Bu Sari** | Atap garis oranye-krem, papan teal "WARUNG BU SARI", papan "BUKA tiap hari", pohon di kiri, langit `#BDE7F0` | `warung.js#buildWarung` | Bumi-berhenti, HP-getar, Gratis, Gravitasi, Internet-mati, Keripik, Penguji-bau, Nyeruput-kopi, Nguap, Paket, Penyerbuk, QRIS, Tanpa-tidur, Ikut-ikutan, Teaser |
| **Studio** ("Mode Kok Gitu") | Lantai polos luas, latar satu warna, benda raksasa melayang | `episode.js#buildPanggung` | Hampir semua episode |
| **Kamar dan ruangan** | Lantai papan, dinding polos, lis putih, jendela bertirai kalau perlu | `sarana.js#kamar` | ATM, Tidur-di-hotel, Lagu-di-kepala, Lift, Lupa-pas-masuk, Supermarket, Tanpa-tidur, Air-toilet, Waktu-cepat |
| **Kabin pesawat** | Dinding melengkung, jendela dengan awan lewat, meja lipat | `sarana.js#buildKabin` | Pembersih-pesawat, Keripik |

## Lokasi khusus satu episode

| Lokasi | Ciri | Kode |
|---|---|---|
| Kasir minimarket | Lantai ubin, garis teal-oranye, papan "KASIR", meja oranye | `toko.js#buildKasir` |
| Lorong supermarket | Rak penuh, garis teal dan oranye | `supermarket.js#buildToko` |
| Bioskop | Konter popcorn | `ukuran.js#buildBioskop` |
| Pantai malam | Laut dan Bulan | `pantai.js#buildPantai` |
| Ruang eksperimen | Papan garis A, B, C dan meja panjang | `ruang.js#buildRuang` |
| Kamar hotel 107 | Malam, ranjang putih, karpet bata | `hotel.js#buildHotel` |
| Lobi Hotel Mimpi | Papan teal, meja kayu | `hotel.js#buildLobi` |
| Lobi lift | Pintu geser, layar lantai | `lift.js#buildLobi` |
| Kamar Gitu (malam) | Ranjang, meja kecil, tumpukan PR, barang berserakan | `tidur.js#buildKamar` |
| Kamar berkalender | Kalender sobek di dinding | `waktu.js#buildKamar` |
| Kamar mandi | Ubin biru muda, garis teal, kloset | `toilet.js#buildKamarMandi` |
| Rumah dua pintu | Pintu kayu dan pintu biru "TOILET" | `pintu.js#buildRumah` |
| Lab uji bau | Dinding putih kebiruan, papan teal "LAB UJI BAU" | `ketiak.js#buildLab` |
| Ruang uji kopi | Meja panjang, lima mangkuk | `kopi.js#buildMeja` |
| Studio suara | Mikrofon dan layar film | `foley.js#buildStudioSuara` |
| Taman air | Menara, perosotan berkelok, kolam | `perosotan.js#buildTaman` |
| Simpang jalan | Trotoar, zebra cross, lampu lalu lintas | `lampu.js#buildJalan` |
| Pusat sortir paket | Ban berjalan, tiga keranjang tujuan | `paket.js#buildHub` |
| Dasar laut | Kabel internet | `internet.js#buildLaut` |
| Kebun | Tanaman dan hewan penyerbuk | `penyerbuk.js#buildKebun` |
| Dalam bus | Dilihat dari samping, pegangan tangan | `bumi.js#buildBus` |

## Warna latar

| Tempat | Warna |
|---|---|
| Luar ruangan, siang | `#BDE7F0`, selalu |
| Dinding ruangan hangat | `#F6D9B0`, paling sering dipakai |
| Studio, bawaan | Latar `#F6E6CC` atau dekat dengan itu, lantai `#EDC48F` |
| Studio, tema dingin atau sains | Biru pucat, misalnya `#E6EFF6` |
| Studio, tema malam atau tidur | Ungu, misalnya `#DAD6EE` atau `#574A7D` |

## Aturan

1. Warung Bu Sari adalah tempat pembuka utama. Ruangan lain dipakai kalau kejadiannya memang tidak mungkin di warung.
2. Latar lebih pucat dari pemeran, supaya kaus teal Gitu dan kaus kuning Tara tetap menonjol.
3. Papan nama dalam bahasa Indonesia, dan nama tempatnya karangan.
4. Lokasi yang dipakai di dua episode atau lebih dipindah ke berkas bersama, bukan disalin.
5. **Kamar Gitu belum seragam.** Kamar di Tanpa-tidur, Lagu-di-kepala, dan Waktu-cepat warna dindingnya beda. Episode berikutnya yang butuh kamar Gitu memakai versi `tidur.js`.
