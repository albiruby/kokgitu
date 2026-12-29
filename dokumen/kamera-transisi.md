# Panduan kamera dan transisi

Kamera diatur di `shots` tiap episode. Satu baris berisi `[detik, x, y, tinggi]`. "Tinggi" adalah berapa satuan dunia yang terlihat dari atas ke bawah layar: makin kecil, makin dekat. Max tingginya 7,5 satuan.

## Ukuran gambar

| Gambar | Tinggi | Dipakai untuk |
|---|---|---|
| Sangat dekat | 4,5 sampai 7 | Pembuka yang mengejutkan. Jarang, paling banyak sekali per video |
| Dekat | 8 sampai 9,6 | Hook, "Bentar, bongkar dulu!", dan "Tapi, tahu nggak?" |
| Sedang | 11 sampai 15 | Dialog, tangan memegang benda, gag |
| Lebar | 16 sampai 20 | Penjelasan di studio dengan benda besar |
| Penutup | 19,5 ke 19,9 | Stempel logo, mundur pelan |

## Gerak

- Kamera selalu bergerak pelan. Tidak ada gambar yang benar-benar diam.
- Masuk pelan saat penasaran, mundur saat gambaran besarnya dibuka.
- "Bentar, bongkar dulu!" didekati cepat, sekitar 0,3 sampai 0,5 detik.
- Lensa 30 derajat untuk semua adegan. Jangan diganti per episode.
- Kamera lurus dari depan. Kalau perlu sudut lain, putar benda atau pemerannya.
- Guncangan hanya untuk benturan, dan langsung mereda.

## Ritme

- Ganti gambar atau visual tiap 2 sampai 4 detik.
- Satu video biasanya punya 4 sampai 6 potongan.
- Potongan jatuh 0,3 sampai 0,4 detik sebelum kalimat baru, supaya gambar datang lebih dulu dari suara.

## Transisi

| Transisi | Lama | Kapan |
|---|---|---|
| **Lingkaran oranye** (`wipe`) | 0,3 detik menutup, 0,3 detik membuka | Pindah tempat. Wajib setelah "Bentar, bongkar dulu!" |
| Potong langsung | Seketika | Masih di tempat yang sama, hanya ganti sudut |
| Kilat krem | 0,1 detik di tiap sisi | Montase beberapa klip, sejauh ini hanya di teaser |
| Gelembung Andai | 0,4 detik | Masuk ke andai-andai |

Jangan menambah transisi lain seperti geser, putar, atau glitch.

**Gelembung Andai belum konsisten.** Production Bible mewajibkannya untuk pilar What If, tapi bingkai awannya baru ada di `bulan.js`. `internet.js` memakai stempel "ANDAI..." saja, dan empat episode What If lainnya belum memakainya. Tentukan salah satu: dipasang di semua, atau aturannya dicabut.

## Gerak pemeran

- Pose punya ancang-ancang kecil, lalu sedikit lewat, lalu diam.
- Kepala dan mata bergerak lebih dulu, badan menyusul.
- Semua pemeran berkedip, dan waktunya tidak bersamaan.
- Kaki yang menapak tidak meluncur.
- Aturan memegang benda dan fisika ada di [`AGENTS.md`](../AGENTS.md) dan [skill visual](../.claude/skills/visual-kokgitu/SKILL.md).
