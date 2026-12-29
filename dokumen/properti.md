# Katalog properti

21 benda yang dipegang tangan. Sumber aslinya `gitu-3d/properti.js`; kalau isinya berbeda, yang di kode yang benar.

## Pipih dan kaku (`RIGID_FLAT`)

Jari di belakang benda, jempol di depan.

| Benda | ID | Pegangan | Tangan | Episode |
|---|---|---|---|---|
| HP dengan layar QRIS | `hp` | `side_hold` | kiri | QRIS |
| HP belanja | `hp_belanja` | `side_hold` | kanan | Gratis |
| Batang cokelat | `cokelat` | `side_hold` | kanan | Penyerbuk |
| Papan cek inspektur | `papan_cek` | `side_hold` | kanan | Tidur-di-hotel |
| Dompet terbuka | `dompet` | `side_hold` | kiri | ATM |
| Uang mainan | `uang_mainan` | `side_hold` | kanan | Internet-mati |
| Sobekan bungkus keripik | `sobekan_bungkus` | `side_hold` | kanan | Keripik |
| Sekeping keripik | `keripik` | `side_hold` | kanan | Keripik |
| Sendok cicip | `sendok` | `side_hold` | kanan | Nyeruput-kopi |

## Bulat atau bergagang (`RIGID_CYLINDER`)

Empat jari melingkar di depan.

| Benda | ID | Pegangan | Tangan | Episode |
|---|---|---|---|---|
| Cangkir kopi | `cangkir` | `wrap_grip` | kiri | Nyeruput-kopi |
| Mangkuk uji kopi | `mangkuk_cuci` | `wrap_grip` | kiri | Nyeruput-kopi |
| Deodoran | `deodoran` | `wrap_grip` | kanan | Penguji-bau |
| Botol sampel bau | `botol_sampel` | `wrap_grip` | kanan | Penguji-bau |
| Papan nilai bergagang | `papan_nilai` | `wrap_grip` | kanan | Penguji-bau |
| Wajan | `wajan` | `wrap_grip` | kanan | Lampu-merah |
| Kaca pembesar | `kaca_pembesar` | `wrap_grip` | kanan | Teaser |
| Koper bergagang | `koper` | `wrap_grip` | kanan | Tidur-di-hotel |
| Pegangan bus | `pegangan_bus` | `wrap_grip` | kanan | Bumi-berhenti |
| Bungkus keripik kembung | `bungkus_keripik` | `wrap_grip` | kiri | Keripik |

## Lemas (`SOFT_HANGING`)

Dijepit dari atas dan berayun 8 sampai 9 derajat. Jangan pernah digenggam seperti botol.

| Benda | ID | Pegangan | Tangan | Episode |
|---|---|---|---|---|
| Kantong sampah | `kantong_sampah` | `top_pinch` | kiri/kanan | Pembersih-pesawat |
| Kaus kaki | `kaus_kaki` | `top_pinch` | kiri/kanan | Gratis, Paket |

## Benda dan model yang tidak dipegang

| Benda | Kode | Dipakai di |
|---|---|---|
| Ranjang, selimut | `sarana.js` | Tidur-di-hotel (ranjang juga di Tanpa-tidur) |
| Gelas | `sarana.js#gelas` | Pembersih-pesawat, Gravitasi, Lupa-pas-masuk |
| Sepatu | `sarana.js#sepatu` | Gravitasi, Tidur-di-hotel, Lupa-pas-masuk, Tanpa-tidur |
| Amplop | `sarana.js#amplop` | Lupa-pas-masuk, QRIS |
| Jam dinding | `sarana.js#jamDinding` | Tidur-di-hotel, Lagu-di-kepala, Lupa-pas-masuk, Tanpa-tidur, Waktu-cepat |
| Orang kecil untuk hitungan | `sarana.js#orang` | Pembersih-pesawat, Lagu-di-kepala, Lift, Penguji-perosotan |
| Mobil | `mobil.js` | Bumi-berhenti, Lampu-merah, Tanpa-tidur |
| Anjing | `anjing.js` | Nguap |
| Kuda | `kuda.js` | Foley |
| Otak | `otak.js` | HP-getar, Tanpa-tidur |
| Kepala dibelah | `kepala.js` | Nyeruput-kopi |

## Menambah benda baru

1. Cek dulu daftar di atas. Kalau sudah ada, pakai lagi.
2. Buat modelnya dengan `toon()` dan garis luar yang sama.
3. Kalau dipegang, daftarkan di `properti.js` lengkap dengan `physics`, `allowedGrips`, `anchor`, dan `pivot`.
4. Jalankan `node gitu-3d/cek.mjs <episode>` dan lihat cuplikannya.
5. Tambahkan barisnya di katalog ini.

Asal dan lisensi ikon datar ada di [`SUMBER.md`](../gitu-3d/aset/SUMBER.md).
