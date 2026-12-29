---
name: visual-kokgitu
description: Aturan gambar, gerak, dan fisika untuk semua adegan KOK GITU? Baca sebelum membuat atau mengubah adegan, properti, hewan, atau isi layar di gitu-3d.
---

# Aturan visual KOK GITU?

Tujuan: gerak dan sentuhan serealistis mungkin, gaya tetap kartun 3D milik kita.

## Dilarang
- Menggambar anatomi manusia, hewan, atau tangan dengan garis, kotak, dan oval di canvas 2D atau SVG. Ini juga berlaku untuk isi layar, papan, dan monitor.
- Menaruh benda di dekat kepalan tangan lalu menggesernya dengan angka. Benda harus digenggam lewat `pegang.js`.
- Bentuk setengah jadi. Kalau aset belum ada: buat model 3D-nya, minta aset ke pemilik channel, atau pakai piktogram tegas yang memang disengaja.

## Gaya yang dikunci
- Semua benda memakai `toon()` dan garis luar yang sama; warna diambil dari palet yang ada.
- Bentuk organik dibuat menyatu dengan SDF (`sdf.js`) lalu diberi tulang, seperti `gitu.js` dan `kuda.js`. Jangan menumpuk potongan terpisah di sendi.
- Penampang tubuh mengikuti proporsi manusia asli: profil wajah, tulang, otak berlipat, lidah, dan rongga di letak yang benar, tiap organ satu mesh bergaris luar (contoh: `kepala.js`). Bukan bola dengan lubang.
- Isi layar adalah adegan 3D yang dirender ke tekstur (`film.js`), jadi garis dan bayangannya sama dengan pemeran.

## Memegang benda (`pegang.js`)
- `hold`: benda menempel ke tulang pergelangan. Pilih bentuk tangan sesuai benda: `genggam:tebal:lebar` untuk batang, gelas, HP; `jepit:tebal` untuk kartu dan uang.
- Benda pipih selebar tangan atau lebih (HP, papan cek, batang cokelat) wajib `sangga:tebal:lebar`: jari di belakang, jempol di depan. `genggam` hanya untuk benda yang memang muat dilingkari jari (lebar paling banyak 0.45, kecuali benda bulat). Panjang jari tidak boleh ikut lebar benda.
- HP dilihat sendiri = tangan di depan perut, `balik: true` (penonton melihat punggung HP). HP dipamerkan = tangan di samping badan, layar ke penonton.
- `touch`: telapak menempel di permukaan benda (`buka` untuk kardus, `cekung` untuk benda bulat); lengan menyesuaikan lewat IK.
- Saat mengambil atau menyerahkan: tangan sampai dulu, menahan 1-2 frame, baru benda bergerak.

## Fisika
- Karakter setinggi sekitar 7,5 satuan. Benda jatuh memakai `jatuh()` di `episode.js`, lalu memantul kecil dan diam di lantai.
- Kaki yang menapak tidak boleh meluncur; latar bergerak secepat langkah.
- Jalan: tumit mendarat, badan turun, kaki lewat, badan naik. Hewan: tiap sendi menekuk, badan naik turun, ekor dan surai menyusul.
- Bunyi tepat di frame kontak.

## Sebelum render
- Lihat cuplikan dari dekat di tiap adegan yang memegang benda, dan beberapa fase dari tiap gerak berulang.

## Registri dan gerbang (WAJIB)
- Baca `AGENTS.md` di root repo: token (`token.js`), baris kartu (`barisKartu()` di `ikon.js`), registri benda (`properti.js`), dan matriks pegangan.
- Sebelum render: `node gitu-3d/cek.mjs <episode>` lalu lihat lembar cuplikannya.
