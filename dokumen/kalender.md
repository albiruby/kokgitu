# Kalender tayang dan catatan performa

Usulan: 3 video per minggu selama 10 minggu. Tanggal mulai belum ditentukan.

| Minggu | Video 1 | Video 2 | Video 3 |
|---|---|---|---|
| 1 | Teaser | Barcode (Hidden Systems) | Ikut ikutan (Human Behavior) |
| 2 | Bulan hilang (What If) | Nyeruput kopi (Invisible Jobs) | Keripik (Consumerism) |
| 3 | Nguap (Human Behavior) | QRIS (Hidden Systems) | Penguji bau (Invisible Jobs) |
| 4 | Internet mati (What If) | Lupa pas masuk (Human Behavior) | Paket (Hidden Systems) |
| 5 | Tidur di hotel (Invisible Jobs) | Ukuran popcorn (Consumerism) | Lagu di kepala (Human Behavior) |
| 6 | Lift (Hidden Systems) | Bumi berhenti (What If) | Foley (Invisible Jobs) |
| 7 | HP getar (Human Behavior) | ATM (Hidden Systems) | Penyerbuk (What If) |
| 8 | Gratis (Consumerism) | Pembersih pesawat (Invisible Jobs) | Lampu merah (Hidden Systems) |
| 9 | Waktu cepat (Human Behavior) | Gravitasi (What If) | Penguji perosotan (Invisible Jobs) |
| 10 | Air toilet (Hidden Systems) | Supermarket (Consumerism) | Tanpa tidur (What If) |

## Cara urutannya disusun

- Teaser paling awal, lalu disematkan di profil.
- Tiga episode yang suaranya sudah jadi (Barcode, Ikut ikutan, Bulan hilang) tayang duluan, jadi ada waktu merekam yang lain.
- Tidak ada dua pilar yang sama berturut-turut.
- Bumi berhenti dan Gravitasi dipisah tiga minggu karena idenya mirip.

Boleh ditukar, asal dua aturan terakhir tetap dijaga.

## Sebelum minggu pertama

- [ ] Suara untuk teaser dan video minggu 2 dan 3 sudah direkam.
- [ ] Satu video sudah dicoba unggah privat untuk mengecek [area aman](./teks.md#area-aman).
- [ ] Selalu ada cadangan 3 video final, supaya jadwal tidak putus.

## Jam tayang

Belum ada data dari channel sendiri. Pakai satu jam yang sama selama 4 minggu, lalu lihat kapan penonton aktif di statistik tiap platform.

## Mencatat performa

Isi [`performa.csv`](./performa.csv), satu baris untuk satu video di satu platform, **di hari ke-7** setelah tayang.

| Kolom | Isi |
|---|---|
| `tanggal_tayang`, `platform`, `episode`, `pilar` | Identitas video |
| `views`, `reach` | Jangkauan. Kosongkan kalau platformnya tidak menampilkan |
| `rata_tonton_detik`, `selesai_persen` | Seberapa lama ditonton |
| `suka`, `komentar`, `bagikan`, `simpan`, `pengikut_baru` | Reaksi penonton |
| `catatan` | Kejadian khusus, misalnya jam tayang beda atau komentar yang berulang |

## Cara membacanya

- Bandingkan video di platform yang sama saja. Cara menghitung views tiap platform berbeda.
- Selesai ditonton rendah: periksa hook dan panjang video.
- Views rendah tapi selesai ditonton tinggi: periksa cover dan judul.
- Simpan dan bagikan tinggi: topiknya layak dibuat lanjutannya.
- Satu pilar baru punya 4 sampai 7 episode, jadi anggap hasilnya petunjuk awal, bukan kesimpulan.
