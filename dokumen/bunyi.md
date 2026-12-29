# Panduan bunyi efek dan musik

Bunyi efek dibuat langsung di kode, di bagian `beeps` tiap episode. Tidak ada berkas efek yang diunduh, jadi tidak ada urusan lisensi.

## Dua jenis bunyi

| Jenis | Ditulis | Terdengar seperti |
|---|---|---|
| Nada | `[detik, frekuensi, lama]` | Tit, ting, tuk |
| Desis | `[detik, frekuensi awal, lama, frekuensi akhir]` | Angin, sobekan, gesekan |

## Daftar bunyi baku

Pakai ini dulu supaya bunyi yang sama selalu berarti hal yang sama.

| Bunyi | Resep | Arti |
|---|---|---|
| Stempel logo | 150 Hz, 0,16 detik | Penutup. Otomatis, jangan ditulis lagi |
| Berhasil | 1320 Hz 0,1 detik, lalu 1760 Hz 0,2 detik setelah 0,12 detik | Pembayaran masuk, jawaban ketemu |
| Muncul | 780 sampai 1300 Hz, 0,07 detik, naik tiap benda | Ikon atau tanda tanya muncul satu per satu |
| Tekan tombol | 900 sampai 1500 Hz, 0,07 detik | Tombol, layar HP |
| Ketik atau detik jam | 900 sampai 1000 Hz, 0,04 detik | Diulang teratur |
| Gagal | 300 Hz, 0,12 detik | Salah, kosong, gag Nova |
| Benda jatuh | 120 sampai 170 Hz, 0,09 sampai 0,16 detik | Benturan |
| Langkah | 160 dan 190 Hz bergantian, 0,03 sampai 0,07 detik | Jalan kaki |
| Lewat cepat | Desis 500 ke 900 atau 1500 Hz, 0,13 sampai 0,35 detik | Benda melesat, ganti klip |
| Jatuh atau lemas | Desis 700 ke 200 Hz, 0,7 sampai 1,1 detik | Turun, mengempis |
| Sobekan | Desis 1800 ke 4200 Hz, 0,35 detik | Bungkus dibuka |

## Aturan

- Bunyi jatuh **tepat di frame kontak**, bukan saat benda mulai bergerak.
- Bunyi tidak menutupi kata penting. Taruh di jeda atau di suku kata yang ringan.
- Benda berat bernada rendah, benda kecil bernada tinggi.
- Setiap stempel tulisan yang berupa bunyi ("BUK!", "TING!") harus ada bunyinya.
- Jangan meniru nada merek, lagu, atau notifikasi aplikasi yang bisa dikenali.

## Kerasnya

Diatur otomatis di `alat.js`: suara orang paling depan dan diratakan tiap kalimat, desis di tengah, nada paling pelan. Cek terakhir dilakukan di speaker HP, bukan hanya di headphone.

## Musik

**Diputuskan: pakai lagu tema asli, satu versi untuk tiap kategori.** Daftar lagunya ada di [`gitu-3d/musik/`](../gitu-3d/musik/README.md). Belum dipasang di video mana pun; musik ikut saat render bersama suara.

Pemasangannya otomatis lewat `gitu-3d/musik.js`:

- Lagu dipilih dari kategori episodenya.
- Musik berhenti tepat sebelum "Bentar, bongkar dulu!", lalu masuk lagi saat pindah tempat.
- Bar terakhir jatuh tepat di stempel logo, jadi tiga nada penutup selalu menutup video.
- Musik mengecil sendiri selama ada yang bicara.
- Tidak perlu kredit musik di caption.
