# Panduan suara

Semua suara karakter dibuat dengan Google AI Studio (TTS). Bunyi efek dibuat di kode, lihat [`bunyi.md`](./bunyi.md).

## Suara tiap karakter

| Karakter | Suara | Umur | Nada | Ciri yang harus selalu terdengar |
|---|---|---|---|---|
| Max | **Puck** | 18 | Santai, penasaran, energik | Naik turun jelas. Kaget dan senang terdengar beda. |
| Nova | **Achernar** | 18 | Datar, cool, sedikit nyindir | Tidak ikut heboh walaupun Max heboh. Hampir selalu satu kalimat pendek. |

Bapak, Ibu, Kakak, Mas, dan Penguji **belum pernah bicara**. Kalau nanti perlu suara, pilih satu suara untuk satu karakter, catat di tabel ini, lalu jangan diganti.

## Celetukan khas (klip tetap)

Tiga kalimat ini sudah direkam sekali dan dipakai ulang di semua video, supaya nadanya selalu sama. Jangan direkam ulang per episode.

| Kalimat | Yang bicara | Berkas | Style saat direkam |
|---|---|---|---|
| "Bentar, bongkar dulu!" | Max | `gitu-3d/audio/khas/bentar.wav` | Cowok 18 tahun, persuasif, mengajak pendengar ikut penasaran, hangat dan meyakinkan, sedikit menggoda, tempo sedang |
| "Biasa aja." | Nova | `gitu-3d/audio/khas/biasa.wav` | Cewek 18 tahun, datar, santai tapi percaya diri, cool, sedikit nyindir |
| "Oke, kebongkar!" | Max | `gitu-3d/audio/khas/kebongkar.wav` | Cowok 18 tahun, ceria dan antusias, diucapkan menyambung tanpa jeda antar kata |

## Isi kolom Style

Untuk dialog biasa. Tempel persis seperti ini di kolom Style, bukan di teks yang dibaca.

```text
Cowok 18 tahun, santai, penasaran, ekspresif, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.
```

```text
Cewek 18 tahun, datar, cuek, sedikit malas, bahasa Indonesia sehari-hari. Beri jeda hening sekitar 1 detik di antara paragraf. Baca satu kali saja, jangan diulang.
```

## Tanda gaya bicara

Ditulis di awal kalimat. Pakai yang ada di tabel ini dulu sebelum menambah yang baru.

| Tanda | Dipakai untuk |
|---|---|
| `<gasp>` | Tepat sebelum "Bentar, bongkar dulu!" |
| `<surprised>` | Hook dan fakta yang mengejutkan |
| `<whispers>` | "Tapi, tahu nggak?" |
| `<excited>` | Senang, ajakan, kabar baik |
| `<laugh>` | Tepat sebelum "Oke, kebongkar!" |
| `<yawn>`, `<confused>`, `<tired>` | Hanya kalau adegannya memang begitu |

Nova tidak memakai tanda gaya. Nadanya sudah diatur lewat Style.

## Cara baca

Subtitle boleh memakai angka dan singkatan. Teks untuk suara harus ditulis seperti diucapkan.

| Di layar | Di teks suara |
|---|---|
| 1974 | sembilan belas tujuh empat |
| 2021 | dua ribu dua puluh satu |
| 68% | enam puluh delapan persen |
| Rp45.000 | empat puluh lima ribu |
| 1,5 meter | satu setengah meter |
| ATM | a te em |
| AI | e-ai |
| PR (tugas) | pe er |
| hub | hab |
| switching | switcing |
| slide tester | slaid tester |
| earworm | irworm |
| Foley | foli |

Kalau ada kata baru yang dibaca salah, tambahkan di sini setelah ketemu ejaan yang pas.

## Langkah merekam

1. Buka `laporan-vo.md` di folder episode. Teks di situ sudah siap salin.
2. Di AI Studio, pilih TTS mode dua pembicara: Max = Puck, Nova = Achernar.
3. Tempel Style, lalu semua blok. Jalankan satu kali untuk satu episode.
4. Dengarkan sampai habis dengan daftar cek di bawah.
5. Simpan sebagai `audio/semua.wav` di folder episode.

Kalau hanya satu kalimat yang jelek, ulangi bloknya saja dan simpan sebagai berkas tambahan di folder yang sama.

## Daftar cek rekaman

- [ ] Semua kalimat ada, tidak ada yang diulang.
- [ ] Ada jeda hening di antara paragraf, supaya bisa dipotong bersih.
- [ ] Tanda gaya tidak ikut dibacakan.
- [ ] Suara Max dan Nova tidak tertukar.
- [ ] "Bentar, bongkar dulu!" jadi kalimat paling ekspresif di video.
- [ ] Catatan khusus di akhir `laporan-vo.md` sudah dipenuhi.

## Berkas yang dipakai video

Rekaman tiap episode ada di `gitu-3d/audio/<episode>.wav`. Untuk membandingkan nada rekaman baru, pakai klip di `gitu-3d/audio/khas/`.

## Label AI saat mengunggah

Suaranya buatan AI. TikTok [mewajibkan label](https://support.tiktok.com/en/using-tiktok/creating-videos/ai-generated-content) untuk konten AI yang gambar, suara, atau videonya terlihat atau terdengar nyata. Paling aman, nyalakan label AI di TikTok. Untuk platform lain, cek pilihan di layar unggah karena aturannya bisa berubah.
