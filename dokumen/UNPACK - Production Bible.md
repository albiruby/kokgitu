# UNPACK — Production Bible v2.0

*Understand what's behind everything.*

Lanjutan dari Project Brief v1.1 (bagian 12, "Next phase"). Acuan visual utama: [model sheet](../model-sheet/README.md) yang dirender langsung dari model 3D.

**Keputusan 28 Desember 2026:** karakter dan environment dibuat **3D dengan three.js**. Ini menggantikan "2D cartoon illustration" dan "limited 2D animation" di bagian 6 brief. Tampilan kartunnya tetap dipertahankan.

**Keputusan 29 Desember 2026:**

- Channel berganti nama jadi **UNPACK**. Logonya stempel merah-hitam (`merek/` dan `gitu-3d/logo.png`).
- Karakter utama bernama **Max** dan **Nova**, dengan desain baru yang sudah dikunci.
- Tiga kalimat khas: **"Bentar, bongkar dulu!"**, **"Biasa aja."**, **"Oke, kebongkar!"**.
- Nama berkas dan kunci di kode tetap (`gitu.js` = Max, `tara` = Nova).

Panduan rinci tiap bagian ada di [`dokumen/`](./README.md).

Yang ditandai **(usulan)** belum ada di brief maupun model sheet, jadi masih bisa kamu ubah.

---

## 1. Karakter Utama: Max

| | |
|---|---|
| Nama | Max |
| Umur | 17–20 tahun |
| Gender | Laki-laki |
| Sifat | Penasaran, energik, lucu, jeli |
| Gaya | Agak sci-fi: kacamata goggle di kepala |
| Peran | Membongkar hal sehari-hari bareng penonton |

### Kepribadian **(usulan)**

- **Pemicu:** tidak bisa membiarkan hal aneh lewat begitu saja.
- **Kekuatan:** melihat detail yang orang lain lewatkan.
- **Kelemahan:** gampang terdistraksi, sok yakin sebelum tahu jawabannya, kadang panik duluan. Ini sumber humor.
- **Batas:** tidak sok pintar, tidak menggurui, tidak mengejek penonton.

### Cara bicara **(usulan)**

- Bahasa Indonesia kasual, pakai "aku" dan "kamu".
- Kalimat pendek. Satu kalimat, satu ide.
- Frasa khas: **"Bentar, bongkar dulu!"** (saat heran) dan **"Oke, kebongkar!"** (penutup). Keduanya memakai klip tetap di `gitu-3d/audio/khas/`, jangan direkam ulang per episode.
- Istilah teknis langsung diterjemahkan.

Contoh: "Tunggu. Harganya cuma beda seratus perak, kok rasanya jauh banget? Bentar, bongkar dulu!"

## 2. Panduan Visual

### Warna

| Warna | Kode | Dipakai untuk |
|---|---|---|
| Merah bata | `#E8533F` | Jaket Max, headphone dan ikat rambut Nova, aksen sandal |
| Hitam arang | `#2D292E` | Celana, goggle, tas, kaus dalam Nova |
| Krem | `#FFF0D6` / `#F2E1C2` | Kaus Max, jaket Nova |
| Peach | `#FEC79B` | Kulit |
| Oranye | `#FC6A01` | Judul dan penekanan teks |
| Krem putih | `#FDF6ED` | Latar |

### Aturan konsistensi

- Proporsi chibi. Max lebih tinggi dan ramping, Nova lebih pendek (angka `tinggi` dan `lebar` ada di `gitu-3d/gitu.js`).
- **Max:** jambul tinggi cokelat tua, goggle di kepala, jaket merah bata terbuka di atas kaus krem, tas selempang, celana pendek hitam, jam tangan di **pergelangan kiri**.
- **Nova:** rambut hitam ponytail di tengah belakang dengan ikat merah, bulu mata, headphone di leher, jaket krem di atas kaus hitam, gelang merah, celana pendek biru.
- Sandal jepit bersol putih untuk semua.
- Outline hitam tebal di karakter dan objek utama. Latar lebih sederhana dan outline-nya lebih tipis.
- Ekspresi baku: Curious, Confused, Surprised, Laughing, Panic, Eureka. Pakai ulang, jangan gambar variasi baru tanpa perlu.
- Pose baku: menunjuk, berpikir, duduk santai, girang, memakai kaca pembesar, berlari.
- Efek komedi: tanda tanya, tanda seru, keringat, lampu, sparkle.

### Gaya 3D di three.js **(usulan)**

| Unsur | Cara |
|---|---|
| Warna datar | `MeshToonMaterial` dengan 2–3 tingkat terang-gelap |
| Outline hitam | `OutlineEffect` atau teknik inverted hull |
| Wajah | Mata, alis, dan mulut sebagai tekstur datar yang diganti per ekspresi, supaya tetap mirip model sheet |
| Efek komedi | Sprite 2D yang selalu menghadap kamera |
| Zoom dan push-in | Gerak kamera sungguhan |
| Cahaya | Satu cahaya utama plus cahaya isian, bayangan lembut di bawah kaki |

Hasil render harus dibandingkan berdampingan dengan turnaround sampai bentuk rambut, kepala, dan warnanya cocok. Warna di layar bisa bergeser karena pencahayaan.

### Layar 9:16 **(usulan)**

- Teks dan wajah di area tengah. Kosongkan kira-kira 250 px atas dan 400 px bawah dari 1920 px, lalu cek di tiap platform karena tombol dan caption menutupi bagian itu.
- Subtitle selalu ada, maksimal 2 baris, kata kunci diberi warna oranye.

## 3. Animation Universe: "Kota Biasa" **(usulan)**

Kota kecil 3D bergaya kartun, bernuansa Indonesia, yang kelihatannya biasa saja. Semua benda di sana punya cerita di baliknya. Lokasinya disusun dari bagian-bagian modular (dinding, rak, lapak, pohon) supaya bisa dipakai ulang.

### Aturan dunia

1. **Mode Bongkar.** Saat Max bertanya "Bentar, bongkar dulu!", kamera push-in, latar berubah jadi oranye-krem, dan benda di depannya "terbuka" (bagian-bagiannya terpisah di ruang 3D) memperlihatkan sistem di baliknya. Ini transisi khas di setiap episode.
2. **Gelembung Andai.** Skenario What If selalu dibingkai awan bergerigi berlabel "ANDAI...", supaya jelas itu bayangan, bukan fakta.
3. **Fakta tidak dibengkokkan.** Yang boleh dilebih-lebihkan hanya reaksi dan visual komedinya.

### Lokasi inti

Kamar Max, gang dengan warung, minimarket, jalan raya dan pangkalan ojol, pusat sortir paket, dan "ruang belakang" (studio, lab, kebun) untuk Invisible Jobs.

### Karakter pendukung

| Karakter | Fungsi | Penampilan |
|---|---|---|
| Nova | Teman Max yang menganggap semua hal wajar. Datar, cool. "Biasa aja." | Ponytail hitam, headphone merah, jaket krem, celana biru |
| Bapak | Figuran | Peci, kumis beruban, badan gempal, kaus krem putih, celana cokelat, sandal biru |
| Ibu | Figuran | Rambut keriting, anting, kaus merah muda keunguan, celana ungu, sandal hijau |
| Kakak | Figuran, sering jadi pekerja | Jangkung, rambut panjang cokelat dengan pita kuning, kaus biru, celana krem putih |
| Mas | Figuran | Tinggi besar, rambut jabrik, handuk di leher, kaus hijau, celana abu-abu |
| Penguji | Penguji bau | Rambut pixie, kacamata bulat, lanyard, kaus putih, celana panjang biru |
| Bu Sari | Pemilik warung | Belum pernah muncul, baru namanya di papan warung |

Gambarnya ada di [`model-sheet/`](../model-sheet/README.md), angkanya ada di `CAST` dalam `gitu-3d/gitu.js`. Hanya Max dan Nova yang bicara.

## 4. Template Episode

### Template dasar (contoh 45 detik)

| Detik | Bagian | Isi | Visual |
|---|---|---|---|
| 0–3 | Hook | Satu pertanyaan atau situasi aneh | Close-up Max atau objek, teks besar |
| 3–10 | Curiosity | Tunjukkan fenomenanya di kejadian sehari-hari | Adegan pendek, ekspresi Curious/Confused |
| 10–35 | Explanation | 2–3 poin, satu visual per poin | Mode Bongkar, zoom, ikon |
| 35–45 | Twist / Payoff | Kejutan, lalu satu gag atau kesimpulan | Eureka atau Panic, tutup dengan "Bentar, bongkar dulu!" |

- **30 detik:** Explanation cukup 2 poin (sekitar detik 7–23).
- **60 detik:** tambah 1 poin atau 1 adegan humor, jangan memanjangkan intro.
- **Panjang naskah (perkiraan):** 2–2,5 kata per detik, jadi sekitar 90–110 kata untuk 45 detik. Ukur ulang setelah rekaman pertama.
- Ganti visual setiap 2–4 detik.

### Variasi per pilar

| Pilar | Pola hook | Penekanan |
|---|---|---|
| Consumerism | "Kok kita mau beli...?" | Momen di toko atau HP, trik yang bekerja |
| What If | "Andai ... hilang?" | Gelembung Andai, efek berantai |
| Hidden Systems | "Kok bisa...?" | Ikuti satu benda dari awal sampai akhir |
| Human Behavior | "Kamu juga gini nggak?" | Situasi relatable, lalu penelitiannya |
| Invisible Jobs | "Ada orang yang kerjanya...?" | Sehari di balik layar |

## 5. 11 Konsep Episode

Sumber dicek lewat ringkasan hasil pencarian web pada 28 Desember 2026. **Sebelum menulis naskah final, buka sumbernya dan cocokkan angkanya.**

### Consumerism

#### C2. Kok kata "GRATIS" bikin kita susah nolak?
- **Alur:** Max nambah belanjaan demi gratis ongkir → eksperimen cokelat: saat harga dua cokelat diturunkan sama besar sampai yang murah jadi gratis, pilihan orang berbalik ke yang gratis.
- **Twist:** Max keluar Rp30.000 tambahan demi "hemat" Rp12.000 (ilustrasi).
- **Catatan fakta:** eksperimennya soal produk gratis, bukan ongkir. Sampaikan ongkir sebagai contoh serupa.
- **Brand:** marketplace, pesan-antar makanan.
- **Sumber:** [Shampanier, Mazar & Ariely, 2007, "Zero as a Special Price"](https://people.duke.edu/~dandan/webfiles/PapersPI/Zero%20as%20a%20Special%20Price.pdf)

#### C3. Kok ukuran paling gede kelihatan paling untung?
- **Alur:** tiga ukuran popcorn → pilihan "tengah yang nanggung" dibuat mirip harganya dengan yang besar → yang besar jadi kelihatan murah.
- **Twist:** pilihan nanggung itu nyaris nggak ada yang beli. Ia cuma "pembanding".
- **Catatan fakta:** popcorn hanya ilustrasi. Studi lanjutan menemukan efek ini tidak selalu muncul, jadi pakai kata "bisa", bukan "pasti".
- **Brand:** F&B, bioskop, paket data.
- **Sumber:** [Huber, Payne & Puto, catatan penulis 2014](https://people.duke.edu/~jch8/bio/Papers/HuberPaynePutoJMR%202014.pdf); [The Limits of Attraction](https://marketing.wharton.upenn.edu/wp-content/uploads/2016/10/The-Limits-of-Attraction.pdf)

### What If Scenarios

#### W1. Andai internet mati seharian?
- **Alur:** QRIS gagal, ojol hilang, grup keluarga sunyi → lebih dari 99% data antarbenua lewat kabel bawah laut.
- **Twist:** pada 2021, Facebook, Instagram, dan WhatsApp hilang sekitar 6 jam, berawal dari satu perintah perawatan jaringan.
- **Catatan fakta:** kejadian 2021 hanya menimpa layanan Meta, bukan seluruh internet.
- **Brand:** telekomunikasi, pembayaran digital.
- **Sumber:** [ITU, ketahanan kabel bawah laut](https://www.itu.int/en/mediacentre/backgrounders/Pages/submarine-cable-resilience.aspx); [Meta Engineering](https://engineering.fb.com/2021/10/05/networking-traffic/outage-details/)

#### W2. Andai semua hewan penyerbuk hilang?
- **Alur:** isi piring Max mulai berkurang → sekitar 75% jenis tanaman pangan dunia bergantung, setidaknya sebagian, pada penyerbuk.
- **Twist:** cokelat bergantung pada agas kecil, bukan lebah madu.
- **Catatan fakta:** 75% itu jumlah *jenis* tanaman, bukan 75% makanan.
- **Brand:** makanan cokelat, kopi, program lingkungan.
- **Sumber:** [FAO, penyerbukan](https://www.fao.org/pollination/about/en/); [FAO, laporan penyerbuk](https://www.fao.org/newsroom/detail/Pollinators-vital-to-our-food-supply-under-threat/en)

#### W3. Andai Bulan tiba-tiba hilang?
- **Alur:** pantai jadi aneh → pasang surut masih ada karena Matahari, tapi jauh lebih lemah (tarikan pasang Matahari kurang dari setengah Bulan).
- **Twist:** Bulan memang pelan-pelan menjauh, sekitar 3,8 cm per tahun, kira-kira secepat kuku tumbuh.
- **Brand:** edukasi, sains.
- **Sumber:** [NASA, pasang surut](https://science.nasa.gov/moon/tides); [NASA, pengukuran laser Bulan](https://www.nasa.gov/missions/lro/laser-beams-reflected-between-earth-and-moon-boost-science/)

### Hidden Systems

#### H1. Kok paket bisa sampai secepat itu?
- **Alur:** ikuti satu paket: dijemput → dikumpulkan di hub → disortir → dikirim antarhub → diantar kurir.
- **Twist:** paket bisa "mampir" ke kota yang arahnya nggak searah, karena mengumpulkan dan menyortir di satu titik bisa lebih efisien.
- **Catatan fakta:** alur tiap ekspedisi beda. Untuk episode sponsor, verifikasi ke brand-nya.
- **Brand:** logistik, e-commerce.
- **Sumber:** [detikFinance, hub & spoke SPX Express](https://finance.detik.com/berita-ekonomi-bisnis/d-7885853/upaya-spx-express-untuk-percepat-pengiriman-lewat-skema-hub-spoke); [Good News From Indonesia](https://www.goodnewsfromindonesia.id/2026/06/23/rahasia-di-balik-perbedaan-waktu-pengiriman-paket)

#### H2. Kok bunyi "tit" di kasir langsung tahu harganya?
- **Alur:** barcode umumnya cuma menyimpan nomor identitas → sistem toko mencari nama dan harganya → scan pertama di supermarket terjadi 26 Juni 1974, pada permen karet.
- **Twist:** awalan 899 bukan berarti barangnya buatan Indonesia, hanya nomornya diterbitkan GS1 Indonesia.
- **Brand:** retail, FMCG, pembayaran.
- **Sumber:** [GS1, isi barcode](https://support.gs1.org/support/solutions/articles/43000734158-are-the-description-and-price-of-the-item-included-in-the-barcode-); [GS1, scan pertama](https://www.gs1.org/docs/media_centre/gs1pr_260614_first_barcode_scan.pdf); [GS1, arti awalan](https://support.gs1.org/support/solutions/articles/43000734188-does-the-gs1-prefix-first-3-digits-of-the-ean-13-barcode-number-show-the-country-of-origin)

### Human Behavior

#### B1. Kok manusia suka ikut-ikutan?
- **Alur:** semua antre, Max ikut antre tanpa tahu antre apa → eksperimen garis Asch: sekitar sepertiga jawaban mengikuti mayoritas yang salah, dan sekitar 75% peserta pernah ikut minimal sekali.
- **Twist:** cukup satu orang yang beda pendapat, tekanan ikut-ikutan turun drastis.
- **Catatan fakta:** studi Amerika tahun 1950-an. Hasilnya bisa beda di budaya dan zaman lain.
- **Brand:** kampanye sosial, edukasi.
- **Sumber:** [Simply Psychology, eksperimen Asch](https://www.simplypsychology.org/asch-conformity.html)

#### B2. Kok HP terasa getar, padahal nggak?
- **Alur:** Max berkali-kali ngecek saku → ini dikenal sebagai phantom vibration → dalam survei 2010, 68% staf medis yang menjawab pernah mengalaminya.
- **Twist:** yang menaruh perangkat di saku dada lebih sering mengalaminya daripada yang di sabuk.
- **Catatan fakta:** sampelnya staf medis di satu rumah sakit, jangan digeneralisasi jadi "68% orang".
- **Brand:** smartphone, wearable, digital wellbeing.
- **Sumber:** [Rothberg dkk., BMJ 2010](https://pubmed.ncbi.nlm.nih.gov/21159761/)

### Invisible Jobs

#### J1. Ada orang yang kerjanya nyeruput kopi?
- **Alur:** Q Grader menilai kualitas kopi dengan prosedur baku → cium, seruput, catat → perlu pelatihan dan sertifikasi.
- **Twist:** nyeruputnya sengaja berisik, lalu kopinya boleh dibuang lagi.
- **Catatan fakta:** sejak 1 Oktober 2025 program Q Grader dikelola SCA (sebelumnya CQI). Detail teknik seruput dan buang perlu dicek ke protokol SCA.
- **Brand:** brand kopi, kedai kopi.
- **Sumber:** [SCA, Q Grader](https://education.sca.coffee/q-grader); [Daily Coffee News](https://dailycoffeenews.com/2025/04/25/the-specialty-coffee-association-is-taking-over-the-q-grader-program)

#### J2. Ada orang yang kerjanya bikin suara langkah kaki?
- **Alur:** adegan film tanpa suara terasa kosong → Foley artist merekam ulang langkah, gerakan, dan benda di studio sambil menonton gambarnya.
- **Twist:** suara yang kamu kira asli dari lokasi syuting bisa jadi dibuat ulang di studio. Tutup dengan Max "membocorkan" suara episode ini dibuat pakai apa.
- **Brand:** film, streaming, audio/earphone.
- **Sumber:** [Wikipedia, Foley](https://en.wikipedia.org/wiki/Foley_(sound_design)); [NPR, Jack Foley](https://www.npr.org/2005/03/24/3207126/jack-foley-feet-to-the-stars)

### Urutan tayang **(usulan: 3 per minggu, 4 minggu)**

Urutan awal untuk 11 konsep. Yang berlaku sekarang ada di [`dokumen/kalender.md`](./kalender.md).

| Minggu | Episode |
|---|---|
| 1 | W1, B1 |
| 2 | H1, J1, C2 |
| 3 | W2, B2, C3 |
| 4 | H2, J2, W3 |

### Batch 2: kopi + lima topik baru

Sudah jadi sebagai video tanpa VO: J1 (kopi), "Kok bungkus keripik isinya banyak angin?", "Andai Bumi berhenti berputar sedetik?", "Kok lampu merah tahu kapan harus ganti?", "Kok nguap bisa nular?", "Ada orang yang kerjanya nyium ketiak?".

### Antrean ide berikutnya

13 ide pilihan dari pemilik channel, 28 Desember 2026. Riset, naskah, adegan, dan suaranya sudah jadi (29 Desember 2026); tinggal dirender ulang. Judul akhirnya ada di `naskah.md` tiap folder. Judul "Gimana kalau" disamakan dengan pola pilar: "Andai".

| Pilar | Topik | Isi | Catatan |
|---|---|---|---|
| Consumerism | Kok supermarket sengaja bikin kita muter-muter? | Penempatan produk dan jalur belanja | |
| What If | Andai gravitasi Bumi hilang 10 detik? | Manusia, kendaraan, benda sekitar | Satu keluarga dengan Bumi berhenti; beri jarak tayang |
| What If | Andai manusia nggak perlu tidur lagi? | Rutinitas dan kehidupan sosial | |
| Hidden Systems | Kok ATM tahu kapan uangnya habis? | Pemantauan dan pengisian uang | |
| Hidden Systems | Kok lift tahu harus berhenti di lantai mana dulu? | Pengaturan perjalanan lift | |
| Hidden Systems | Kok pembayaran QRIS bisa langsung masuk? | Proses transaksi | |
| Hidden Systems | Ke mana perginya air setelah kita menyiram toilet? | Perjalanan air limbah | |
| Human Behavior | Kok lagu yang sama bisa muter terus di kepala? | Earworm | |
| Human Behavior | Kok waktu terasa lebih cepat saat makin tua? | Persepsi waktu | |
| Human Behavior | Kok kita lupa mau ngapain saat masuk ruangan? | Doorway effect | |
| Invisible Jobs | Ada orang yang kerjanya tidur di hotel? | Penguji pengalaman menginap | |
| Invisible Jobs | Ada orang yang kerjanya menguji perosotan air? | Keamanan wahana | |
| Invisible Jobs | Ada orang yang kerjanya membersihkan pesawat? | Tim kebersihan kabin | |

## 6. Alur Produksi

| # | Tahap | Hasil | Selesai kalau |
|---|---|---|---|
| 1 | Ide | 1 baris: pertanyaan, pilar, peluang brand | Hook bikin penasaran tanpa penjelasan |
| 2 | Riset | Daftar fakta + link | Sumber asli sudah dibuka; klaim tanpa sumber dicoret |
| 3 | Naskah | Teks per bagian template | Dibaca keras, muat di 30–60 detik |
| 4 | Storyboard | 8–15 panel dengan sudut kamera | Alur dipahami tanpa suara |
| 5 | Aset 3D | Model lokasi, objek, tekstur ekspresi | Aset lama dipakai ulang dulu |
| 6 | Voice over | Rekaman final | Durasi terkunci |
| 7 | Animasi | Adegan three.js: pose, gerak, kamera, efek | Preview lancar, waktunya pas dengan suara |
| 8 | Subtitle, render & audio | Frame 1080×1920 dirender satu per satu, lalu dijadikan MP4 30 FPS di browser (WebCodecs). Suara ikut digabung saat render | Tidak ada frame hilang; suara jelas di speaker HP; musik berlisensi |
| 9 | QA | Checklist di bawah | Semua tercentang |
| 10 | Upload & evaluasi | Catatan metrik | Dicek di hari ke-7 |

Animasi digerakkan berdasarkan nomor frame, bukan jam komputer, supaya hasil render selalu sama walaupun laptopnya lambat.

### Setup sekali di awal

Kerjakan sebelum episode pertama. Poin 1–5 sudah ada versi ujinya di `gitu-3d/`; hasil video ujinya sudah dibuang.

1. Model dan rig Max, **dibuat murni dari kode three.js** (tanpa Blender). Modelnya ada di folder `gitu-3d/`. Rig dibuat dari grup sendi di kode.
2. Template adegan: kamera 9:16, pencahayaan, material toon, outline.
3. Satu lokasi inti.
4. Skrip render ke MP4: buka `video.html?export=nama` saat `server.py` jalan, hasilnya di `gitu-3d/preview/`.
5. Video uji 10 detik untuk mengecek tampilan dan lama render.

Kerja awal ini jauh lebih besar daripada 2D. Jadwal tayang baru ditetapkan setelah video uji dan satu episode penuh selesai.

**Produksi bertahap (usulan):** kerjakan per batch 3 episode (satu minggu tayang). Selesaikan tahap 1–3 untuk ketiganya, baru lanjut ke gambar. Selesaikan satu batch cadangan sebelum mulai tayang.

**Pustaka aset** dibuat sekali lalu dipakai ulang: model Max dengan rig, 6 tekstur ekspresi, klip animasi untuk 6 pose, lokasi inti modular, transisi Mode Bongkar, Gelembung Andai, efek komedi, template teks.

### Checklist QA

- [ ] Hook muncul dalam 3 detik pertama.
- [ ] Setiap klaim cocok dengan sumbernya, dan ilustrasi tidak disajikan sebagai fakta.
- [ ] Max konsisten: rambut, goggle, warna, jam di kiri.
- [ ] Subtitle tidak typo dan tidak tertutup tombol aplikasi.
- [ ] Brand (kalau ada) menyatu dengan cerita dan ditandai sebagai sponsor.

### Evaluasi setelah 11 episode

Catat per episode: views, reach, rata-rata durasi tonton, completion rate, shares, saves, engagement rate, dan follower baru. Bandingkan per pilar dan per pola hook. Ambil metrik di hari yang sama (hari ke-7) supaya adil. Dengan hanya 2–3 episode per pilar, anggap hasilnya petunjuk awal, belum kesimpulan.

## Yang Masih Perlu Diputuskan

1. Nama universe, dan apakah karakter pendukung perlu nama sendiri.
2. Akun TikTok baru untuk UNPACK, disetel setelah semua video beres.

Sudah diputuskan: suara Max dan Nova memakai AI (Puck dan Achernar), lihat [`dokumen/suara.md`](./suara.md). Hal lain yang masih terbuka ada di [`dokumen/README.md`](./README.md).
