# Panduan suara

Semua suara karakter dibuat dengan Google AI Studio (TTS). Bunyi efek dibuat di kode, lihat [`bunyi.md`](./bunyi.md).

## Suara tiap karakter

| Karakter | Suara | Umur | Nada | Ciri yang harus selalu terdengar |
|---|---|---|---|---|
| Gitu | **Puck** | 18 | Santai, penasaran, ekspresif | Naik turun jelas. Kaget dan senang terdengar beda. |
| Tara | **Achernar** | 18 | Datar, cuek, sedikit malas | Tidak ikut heboh walaupun Gitu heboh. Hampir selalu satu kalimat pendek. |

Bapak, Ibu, Kakak, Mas, dan Penguji **belum pernah bicara**. Kalau nanti perlu suara, pilih satu suara untuk satu karakter, catat di tabel ini, lalu jangan diganti.

## Isi kolom Style

Tempel persis seperti ini di kolom Style, bukan di teks yang dibaca.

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
| `<gasp>` | Tepat sebelum "Kok gitu?!" |
| `<surprised>` | Hook dan fakta yang mengejutkan |
| `<whispers>` | "Tapi, tahu nggak?" |
| `<excited>` | Senang, ajakan, kabar baik |
| `<laugh>` | Tepat sebelum "Hal biasa, ternyata luar biasa." |
| `<yawn>`, `<confused>`, `<tired>` | Hanya kalau adegannya memang begitu |

Tara tidak memakai tanda gaya. Nadanya sudah diatur lewat Style.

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
2. Di AI Studio, pilih TTS mode dua pembicara: Gitu = Puck, Tara = Achernar.
3. Tempel Style, lalu semua blok. Jalankan satu kali untuk satu episode.
4. Dengarkan sampai habis dengan daftar cek di bawah.
5. Simpan sebagai `audio/semua.wav` di folder episode.

Kalau hanya satu kalimat yang jelek, ulangi bloknya saja dan simpan sebagai berkas tambahan di folder yang sama.

## Daftar cek rekaman

- [ ] Semua kalimat ada, tidak ada yang diulang.
- [ ] Ada jeda hening di antara paragraf, supaya bisa dipotong bersih.
- [ ] Tanda gaya tidak ikut dibacakan.
- [ ] Suara Gitu dan Tara tidak tertukar.
- [ ] "Kok gitu?!" jadi kalimat paling ekspresif di video.
- [ ] Catatan khusus di akhir `laporan-vo.md` sudah dipenuhi.

## Contoh acuan

Rekaman yang sudah dipakai di video jadi, untuk dibandingkan dengan rekaman baru:

- [`Barcode/audio/semua.wav`](../Barcode/audio/semua.wav)
- [`Bulan-hilang/audio/semua.wav`](../Bulan-hilang/audio/semua.wav)
- [`Ikut-ikutan/audio/gitu.wav`](../Ikut-ikutan/audio/gitu.wav) dan [`tara.wav`](../Ikut-ikutan/audio/tara.wav)

## Label AI saat mengunggah

Suaranya buatan AI. TikTok [mewajibkan label](https://support.tiktok.com/en/using-tiktok/creating-videos/ai-generated-content) untuk konten AI yang gambar, suara, atau videonya terlihat atau terdengar nyata. Paling aman, nyalakan label AI di TikTok. Untuk platform lain, cek pilihan di layar unggah karena aturannya bisa berubah.
