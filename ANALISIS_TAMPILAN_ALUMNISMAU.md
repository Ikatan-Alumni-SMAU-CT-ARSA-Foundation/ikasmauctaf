# Analisis Tampilan Website `https://alumnismau.ctarsa.id/`

> **Tujuan Dokumen:** Referensi audit desain visual, arsitektur informasi, *design tokens*, serta evaluasi UX/UI dari situs lama `alumnismau.ctarsa.id` sebagai acuan perancangan desain baru (Figma) dan implementasi website resmi **`ikasmauctaf.or.id`** (Ikatan Alumni SMAU CT ARSA Foundation).
>
> **Metode Inspeksi:** Pengambilan langsung DOM, *computed styles*, palet warna, tipografi, dimensi layout, dan aset halaman pada viewport desktop `1280 × 718 px` (tinggi halaman total `5.263 px`) menggunakan Browser MCP.

---

## 1. Ringkasan Eksekutif & Identitas Visual

Website `alumnismau.ctarsa.id` (**CTARSA Alumni**) dibangun dengan gaya portal komunitas/institusi pendidikan klasik berbasis **Bootstrap 5** yang menonjolkan **warna emas hangat (`#CB9224`)** sebagai identitas utama CT ARSA Foundation di atas latar belakang netral terang (`#F5F5F5` dan `#FFFFFF`).

Secara struktur, halaman utamanya sudah mencakup alur narasi organisasi yang lengkap (*Hero → Statistik → Tentang Platform → Sejarah → Testimoni → Kutipan → Berita/Informasi → Donasi → Footer*), namun secara visual dan teknis masih memiliki sejumlah kelemahan (duplikasi konten carousel, inkonsistensi bahasa, *bloat* library frontend, dan kontras beberapa elemen) yang sangat layak diperbaiki saat merancang versi baru di Figma untuk `ikasmauctaf.or.id`.

---

## 2. Design Tokens (Warna, Tipografi, Radius & Layout)

### A. Palet Warna (Hasil Ekstraksi Computed Styles & CSS Variables)

| Peran | Nama Variabel / Konteks | Kode Warna | Penggunaan di Halaman |
|---|---|---|---|
| **Primary Brand** | `--color-primary` | `#CB9224` | Headline hero, tombol pill CTA, border tombol outline, nama alumni di testimoni, tombol *back-to-top* |
| **Primary Hover / Accent** | `--hover` | `#9A8743` | Status hover kartu statistik (`hover-info`), teks quote besar *("Kita tidak mengingat hari...")* |
| **Primary Tint** | Soft highlight | `rgba(203, 146, 36, 0.1)` | Latar halus aksen / highlight |
| **Page Background** | `--grey` | `#F5F5F5` | Latar belakang utama `<body>` |
| **Surface / Card** | `--color-secondary` | `#FFFFFF` | Navbar, section Informasi, kartu testimoni/berita, footer atas |
| **Text Primary** | `--color-default` / Bootstrap | `#222222` / `#212529` / `#000000` | Judul section terang, isi paragraf, teks tombol emas |
| **Text Secondary / Muted** | `--light-grey` / nav | `#555555` / `#ACACAC` / `rgba(0,0,0,0.65)` | Menu navigasi, metadata tanggal, jumlah dilihat |
| **Text On Dark** | Heading on banner | `#FFFFFF` / `#F8F8F8` | Teks di atas banner statistik & banner sejarah |
| **Accent Red** | Badge / highlight | `#E03A3C` | Aksen sekunder / indikator |
| **Overlay / Glass** | Dark translucent | `rgba(0,0,0,0.1)` & `rgba(0,0,0,0.4)` | Kartu statistik transparan & overlay popup sejarah |

### B. Tipografi

- **Font Utama:** `Mukta` (Google Fonts), fallback `sans-serif` (hanya 1 keluarga font untuk *heading* maupun *body*).
- **Bobot yang Dimuat:** Light (`300`), Regular (`400`), SemiBold (`600`), Bold (`700`).

| Elemen | Ukuran | Weight | Line-Height | Warna |
|---|---|---|---|---|
| **Hero Headline (`H1`)** | `48px` | `700` (Bold) | `57.6px` (`1.2`) | `#CB9224` |
| **Quote Banner (`H1`)** | `40px` | `700` (Bold) | `~1.2` | `#9A8743` |
| **Section Title (`CARI INFORMASI DISINI`)** | `40px` | `500` (Medium) | `normal` | `#212529` |
| **Section Title (`Sejarah Singkat`)** | `38px` | `700` (Bold) | `normal` | `#F8F8F8` |
| **Section Title (`APA ITU...`, `APA KATA...`, `SISIHKAN...`)** | `32px` | `700` (Bold) | `38.4px` (`1.2`) | `#000000` / `#222222` |
| **Stats Banner Title & Angka (`H3`, `H5`)** | `28px` | `700` / `600` | `33.6px` | `#FFFFFF` / `#F8F8F8` |
| **Nama Alumni Testimoni (`H5`)** | `18px` | `600` (SemiBold) | `normal` | `#CB9224` |
| **Body / Paragraf** | `16px` | `400` (Regular) | `1.5` | `#212529` |

### C. Bentuk (Shape & Border Radius)
- **Tombol CTA & Quick Filter:** Pill penuh (`border-radius: 90px` – `100px`).
- **Kontainer Banner & Kartu Statistik:** Sudut sangat membulat (`border-radius: 30px`).
- **Node Timeline & Avatar:** Lingkaran penuh (`border-radius: 50%`).

---

## 3. Bedah Struktur Halaman (Section by Section)

Total panjang halaman pada desktop `1280px` adalah **`5.263 px`**, tersusun atas **10 bagian utama** dari atas ke bawah:

```mermaid
flowchart TD
    S1["1. Navbar (h: 65px, Putih)"] --> S2["2. Hero Section (h: 811px, Full-bleed hero.png)"]
    S2 --> S3["3. Stats Banner / Aboutcards (h: 220px, 4 KPI)"]
    S3 --> S4["4. Tentang Platform (h: 436px, 2 Kolom: Foto Kiri + Teks Kanan)"]
    S4 --> S5["5. Sejarah Singkat (h: 816px, Timeline 5 Tahun + Popup)"]
    S5 --> S6["6. Testimoni Alumni (h: 849px, Owl Carousel Kartu)"]
    S6 --> S7["7. Quote Interlude (h: 104px, Tipografi Tengah)"]
    S7 --> S8["8. Information / Berita (h: 785px, Carousel Kartu Artikel)"]
    S8 --> S9["9. Donasi (h: 692px, Carousel Kartu Rekening + Copy)"]
    S9 --> S10["10. Footer (h: 248px, 2 Kolom + Bar Copyright)"]
```

### 1. Navigation Bar (`y: 0`, `h: 65px`, `bg: #FFFFFF`)
- **Layout:** Horizontal 3 area (*Logo Kiri – Menu Tengah – Aksi Kanan*), menggunakan Bootstrap `navbar-expand-lg`.
- **Kiri:** Logo `logos.png` (`200 × 35 px`) menuju `/home`.
- **Tengah (7 tautan):** `Information`, `Event`, `Forum`, `Repository`, `Gallery`, `Blogs`, `Donation` (teks `rgba(0,0,0,0.65)`).
- **Kanan (2 tombol pill `radius: 100px`):**
  - `Contact Us`: Outline emas (`border: 2px solid #CB9224`, teks `#CB9224`).
  - Ikon Akun (Dropdown): Solid emas (`bg: #CB9224`, teks putih) berisi sub-menu `Login` (`/user/login`) dan `Registrasi` (`/user/signup`).

### 2. Hero Section (`#hero`, `y: 0`, `h: 811px`)
- **Visual:** Latar belakang foto penuh (`hero.png`), konten rata kiri (`x: 90px`).
- **Konten:**
  - Headline 2 baris (`48px` Bold, `#CB9224`): *"Bersama Alumni Kita / Akan Membangun Negeri"*.
  - 4 tombol *quick-category* berbentuk pill emas (`#CB9224`, teks gelap `#212529`): `Kabar Alumni`, `Acara`, `Lowongan Kerja`, `Info Beasiswa`.
  - Tombol/bar `Follow Us -` berwarna abu-abu (`#808080`, `radius: 100px`) dilengkapi ikon media sosial.

### 3. Stats Banner (`section.aboutcards`, `y: 811`, `h: 220px`)
- **Visual:** Kotak kontainer besar bersudut membulat (`radius: 30px`) dengan latar grafis `aboutcard.png`.
- **Konten:**
  - Headline putih *"Dengan bangga kami sampaikan"* + tombol putih pill `Selengkapnya` (teks `#CB9224`, menuju `/dataAlumni`).
  - 4 kartu angka sejajar horizontal (*PureCounter*, latar transparan gelap `rgba(0,0,0,0.1)`, hover `#9A8743`):
    - **2** Sekolah
    - **11** Angkatan
    - **300** Lulusan
    - **142** Lulusan Unggulan

### 4. Tentang Platform (`#tabs`, `y: 1095`, `h: 436px`)
- **Layout:** Split 2 kolom seimbang:
  - **Kiri (`x: 74`, `546 × 436 px`):** Foto wisuda `wisuda_smau.png`.
  - **Kanan (`x: 632`, lebar `570 px`):** Eyebrow *"Tentang Platform"*, judul H1 *"APA ITU CTARSA ALUMNI?"*, dan 1 paragraf narasi peran wadah alumni sebagai jembatan komunikasi, informasi, dan nostalgia.

### 5. Sejarah Singkat (`#timeline`, `y: 1594`, `h: 816px`)
- **Visual:** Banner penuh dengan latar grafis gelap `framesejarah.png` dan elemen dekoratif `Vector.png` (`149 × 171 px`).
- **Layout Timeline:** 5 tonggak sejarah berbentuk ikon lingkaran putih (`75 × 75 px`, `radius: 50%`) yang disusun dalam **2 baris** (Baris 1: `2004`, `2005`, `2010`, `2015`; Baris 2 di tengah: `2018`):
  - **2004:** Bencana Tsunami melanda Nangroe Aceh Darussalam
  - **2005:** Didirikan Rumah Anak Madani di Deli Serdang
  - **2010:** Dikembangkan menjadi SMA Unggulan CT ARSA Foundations
  - **2015:** Open New Branch
  - **2018:** Didirikan SMA Unggulan CT ARSA Foundation di Sukoharjo
- **Interaksi:** Setiap item memiliki tautan `Selengkapnya` yang menampilkan popup/overlay (`popup-text`, `rgba(0,0,0,0.4)`, `radius: 30px`) berisi foto dokumentasi dan detail cerita.

### 6. Testimoni Alumni (`#testimoni`, `y: 2473`, `h: 849px`)
- **Header:** Eyebrow *"Testimoni"* + H2 *"APA KATA ALUMNI"*.
- **Komponen:** **Owl Carousel** menampilkan 6 testimoni alumni (kartu `359 × 505 px` rata tengah):
  - Foto profil alumni ukuran `200 × 200 px` (bundar).
  - Nama alumni kapital warna emas `#CB9224` (`18px` SemiBold).
  - Kutipan singkat terpotong (`...`) + tombol bawah `Lihat semua`.

### 7. Quote Interlude (`section.quotes`, `y: 3385`, `h: 104px`)
- **Visual:** Jeda visual minimalis tanpa latar foto — hanya 2 baris tipografi besar di tengah:
  > **“Kita tidak mengingat hari, kita mengingat momen”** (`40px` Bold, `#9A8743`).

### 8. Information / Kabar & Artikel (`#carouselExampleControls`, `y: 3537`, `h: 785px`, `bg: #FFFFFF`)
- **Header:** Eyebrow *"Information"*, judul *"CARI INFORMASI DISINI"*, dan tombol `Semua Informasi`.
- **Komponen:** Carousel kartu artikel (`400 × 388 px`) dengan isi:
  - Thumbnail `399 × 250 px` (rasio ~16:10).
  - Badge kategori (`Lowongan Kerja`, `Kabar Alumni`, `Lainnya`) + tanggal (`YYYY-MM-DD`).
  - Judul artikel terpotong (`...`), link `see more`, dan jumlah tayangan (`X kali dilihat`).

### 9. Donasi (`#donation`, `y: 4322`, `h: 692px`, `bg: donation.png`)
- **Header:** Eyebrow *"Donasi"*, H2 *"SISIHKAN UNTUK DAPAT LEBIH"*, dan 1 kalimat ajakan kontribusi.
- **Komponen:** Carousel kartu rekening (`362 × 330 px`) berisi logo Bank Mega (`mega.png`), label `Donasi Kegiatan`, nomor rekening, nama rekening (`CTARSA FOUNDATION`), instruksi kode unik (`+100 rupiah`), dan tombol interaktif **`Copy Account Number`**.

### 10. Footer (`#footer`, `y: 5014`, `h: 248px`)
- **Bagian Atas (`bg: #FFFFFF`, `h: 211px`):** 2 kolom — Kiri logo `logo.png` (`273 × 71 px`) + tautan media sosial; Kanan tautan navigasi ringkas (`Information`, `Event`, `Forum`, `Repository`, `Gallery`, `Donation`) serta tombol `Contact Us` dan `Donate`.
- **Bagian Bawah (`h: 37px`):** Bar copyright `© Copyright 2023 Ikatan Alumni SMAU CTARSA. All Rights Reserved`.
- **Floating Action:** Tombol bulat/kotak `back-to-top` (`40 × 40 px`, `#CB9224`) di kanan bawah layar.

---

## 4. Audit Teknis & Temuan Kelemahan UI/UX (Untuk Diperbaiki di Desain Baru)

| Kategori | Temuan di `alumnismau.ctarsa.id` | Rekomendasi Perbaikan untuk `ikasmauctaf.or.id` |
|---|---|---|
| **Inkonsistensi Bahasa** | Mencampur Inggris & Indonesia (*"Information"*, *"Blogs"*, *"Open New Branch"*, *"see more"*, *"Copy Account Number"* bercampur *"Kabar Alumni"*, *"Selengkapnya"*, *"Donasi"*). | Gunakan **Bahasa Indonesia yang konsisten** di seluruh navigasi, tombol, dan mikro-kopi (atau sediakan *toggle* bahasa yang jelas). |
| **Duplikasi Konten Carousel** | Kartu `Donasi Kegiatan` di Owl Carousel terduplikasi belasan kali dengan nomor rekening identik; beberapa data berita & testimoni masih statis tahun 2023. | Tampilkan kartu donasi unik tanpa kloning berlebihan (cukup 1–3 rekening aktif dalam grid rapi, tidak perlu dipaksa carousel). |
| **Kontras & Aksesibilitas** | Teks emas `#CB9224` di atas foto hero & teks hitam `#212529` di atas pill emas perlu cek rasio kontras WCAG; atribut `alt` pada gambar testimoni justru berisi URL file mentah. | Gunakan overlay gelap gradasi di hero, pakai warna emas yang lebih dalam (`#B57D14` / `#9A6B10`) untuk teks di latar terang, dan isi `alt` deskriptif. |
| **Tipografi Monoton** | Hanya memakai 1 font (`Mukta`) sehingga kurang terasa kesan editorial/institusional yang kuat. | Gunakan **font pairing** (mis. *Plus Jakarta Sans* / *Instrument Serif* / *Merriweather* untuk display/judul, dipadukan *Plus Jakarta Sans* / *Inter* untuk body). |
| **Bloat Library Frontend** | Memuat **3 library carousel sekaligus** (Owl, Slick, Swiper), **2 lightbox** (GLightbox, Magnific Popup), jQuery, DataTables, Evo Calendar di landing page, plus link rusak `kit.fontawesome.com/YOUR_KIT_ID.js` dan spasi ekstra pada URL gambar (`" https://assetalumni..."`). | Bangun ringan dengan stack modern (Next.js / Vite + Tailwind CSS) tanpa jQuery dan cukup 1 utilitas slider bila memang diperlukan. |
| **Identitas & Kepatuhan (Krusial untuk AWS SES)** | Copyright masih 2023, tidak ada alamat email resmi organisasi yang terlihat langsung di footer, dan belum ada ringkasan kebijakan privasi/penggunaan data alumni. | Cantumkan jelas **identitas resmi Ikatan Alumni SMAU CT ARSA Foundation**, **CTA utama menuju `https://evoting.ikasmauctaf.or.id`**, alamat email resmi **`admin@ikasmauctaf.or.id`**, dan bagian/halaman **Privasi & Penggunaan Data Alumni**. |

---

## 5. Rekomendasi Peta Section untuk Desain Baru `ikasmauctaf.or.id` (Figma)

Dengan mempertahankan karakter emas elegan CT ARSA namun diringkas agar lebih fokus, modern, dan mendukung ekosistem e-voting serta syarat verifikasi **Amazon SES**:

1. **Navbar (Sticky, bersih):** Logo IKA SMAU CT ARSA Foundation | Menu: `Tentang`, `Sejarah`, `Program`, `Kabar Alumni`, `Kontak` | CTA Utama: **`Portal E-Voting`** (`https://evoting.ikasmauctaf.or.id`).
2. **Hero Section:** Foto kegiatan/wisuda dengan *gradient scrim* elegan, headline kuat tentang persatuan alumni IKA SMAU CT ARSA Foundation, 2 tombol utama (**`Masuk Portal E-Voting`** + **`Tentang IKA`**), serta highlight pengumuman Pemilu Raya / E-Voting aktif.
3. **Statistik Dampak Alumni:** 4 metrik terbaru dalam grid bersih (Jumlah Sekolah, Angkatan, Total Alumni Terdaftar, Sebaran Kampus/Profesi).
4. **Tentang IKA SMAUCTAF (Visi, Misi & Peran):** Layout 2 kolom editorial dengan foto wisuda/alumni.
5. **Linimasa Sejarah (2004 – Sekarang):** Timeline vertikal/horizontal yang bersih, 100% Bahasa Indonesia, tanpa popup yang tersembunyi.
6. **Sorotan Portal E-Voting & Layanan Alumni:** Blok khusus yang menjelaskan sistem e-voting resmi (`evoting.ikasmauctaf.or.id`), transparansi, dan cara aktivasi akun alumni.
7. **Testimoni & Kabar Alumni:** Grid 3 kolom rapi (tanpa duplikasi slide berlebihan).
8. **Kontak Resmi, Privasi Data & Footer:** Alamat sekretariat/sekolah, email resmi **`admin@ikasmauctaf.or.id`**, tautan kebijakan privasi email/notifikasi anggota, dan copyright `© 2026 Ikatan Alumni SMAU CT ARSA Foundation`.
