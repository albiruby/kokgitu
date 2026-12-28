# KOK GITU?

Video pendek 9:16 (1080×1920, 30 fps) dibuat dengan three.js dan JavaScript biasa di `gitu-3d/`. Tidak ada React atau TypeScript.

## Global Visual & Asset Rules (WAJIB)

1. Selalu pakai ukuran dari `gitu-3d/token.js`, baris kartu dari `barisKartu()` di `gitu-3d/ikon.js`, dan pegangan dari `grab()` / `pegangProp()`.
2. Dilarang menggambar anatomi manusia/hewan, kendaraan, atau QR code dengan primitif SVG/Canvas mentah. Ikon datar: pakai SVG jadi di `gitu-3d/aset/ikon/`, daftarkan di `ikon.js`, dan catat asal serta lisensinya di `gitu-3d/aset/SUMBER.md`. Benda dalam adegan: model 3D dengan `toon()` dan garis luar yang sama.
3. Setiap benda yang dipegang wajib didaftarkan di `gitu-3d/properti.js` dengan `physics`, `allowedGrips`, `anchor`, dan `pivot`. Jangan pernah memakai `wrap_grip` untuk benda `SOFT_HANGING`.
4. Sebelum selesai, jalankan `node gitu-3d/cek.mjs <episode>` lalu lihat lembar cuplikannya: apakah ada benda melayang, grip salah jenis, ikon mepet tepi, atau garis luar yang belang.

## Matriks pegangan

| physics | grip | lapisan |
|---|---|---|
| `RIGID_FLAT`: HP, cokelat, kartu, papan kecil | `side_hold`, `palm_cradle` | telapak + jari belakang → benda → jempol depan |
| `RIGID_CYLINDER`: botol, scanner, mikrofon, gagang | `wrap_grip` | telapak → benda → 4 jari melingkar di depan |
| `SOFT_HANGING`: kaus kaki, baju, kantong plastik, kertas lemas | `top_pinch` dari atas | pivot di ujung yang dijepit, ayunan 5–10° menyusul lengan 3 frame |

## Kartu ikon

- Tiga kolom, lebar baris paling besar 88% kanvas dan minimal 64px dari tepi, jarak 24px.
- Kartu: radius 20px, garis 4px, padding 20px, slot ikon 180px, slot label 56px, ikon paling besar 140×140px.
- Keadaan mati: ikon abu-abu 35% dan silang 65% tinggi slot dengan garis putih tipis. Jangan menutup kartu dengan kotak abu-abu.
