# Bumi Tirta Konstruksi — Website Company Profile

Website company profile statis berbasis **HTML5, CSS3, dan Vanilla JavaScript** untuk jasa konstruksi perumahan dan pembangunan kolam renang. Dirancang dengan konsep *Modern Architecture – Premium Construction – Elegant Minimalist* serta terintegrasi langsung dengan WhatsApp untuk konversi calon pelanggan.

## Struktur Folder

```text
website-konstruksi/
├── index.html             # Halaman utama (Hero, Tentang, Layanan, Portofolio, Proses, Testimoni, CTA)
├── perumahan.html         # Halaman khusus layanan konstruksi & pembangunan rumah/perumahan
├── kolam-renang.html      # Halaman khusus layanan pembuatan, renovasi & filtrasi kolam renang
├── kontak.html            # Halaman kontak & formulir konsultasi otomatis ke WhatsApp
├── css/
│   └── style.css          # Stylesheet terpusat (Design System, Responsive Layout, Komponen)
├── js/
│   ├── config.js          # Konfigurasi nomor WhatsApp, pesan otomatis & data kontak terpusat
│   └── main.js            # Logika interaktif (Navbar, Filter Portofolio, Lightbox, FAQ, Validasi Form)
├── assets/
│   ├── images/            # Foto proyek arsitektur, konstruksi rumah, dan kolam renang
│   └── icons/             # Logo & ikon SVG
└── README.md              # Dokumentasi penggunaan dan kustomisasi
```

## Cara Menjalankan Website

Website ini berjalan **100% secara statis** tanpa PHP, Node.js, maupun database.
1. Ekstrak folder `website-konstruksi`.
2. Klik dua kali file `index.html` untuk membukanya langsung di browser (Chrome, Edge, Safari, atau Firefox), atau jalankan menggunakan ekstensi *Live Server* di VS Code.
3. Untuk publikasi online, cukup unggah seluruh isi folder `website-konstruksi/` ke layanan static hosting seperti Netlify, Vercel, GitHub Pages, atau cPanel (`public_html`).

## Panduan Kustomisasi

### 1. Mengubah Nomor WhatsApp & Pesan Otomatis
Buka file `js/config.js`, lalu ubah nilai `whatsappNumber` dengan format internasional (`628...` tanpa tanda `+` atau spasi):

```javascript
const SITE_CONFIG = {
  companyName: "Bumi Tirta Konstruksi",
  whatsappNumber: "6281234567890", // Ganti dengan nomor WhatsApp bisnis Anda
  whatsappMessages: {
    general: "...",
    perumahan: "...",
    "kolam-renang": "...",
  },
  // ...
};
```
Seluruh tombol konsultasi (`[data-wa-service]`) dan formulir pada halaman `kontak.html` akan otomatis menggunakan nomor dan pesan tersebut.

### 2. Mengubah Nama Perusahaan & Logo
- **Logo:** Ganti file `assets/icons/logo.svg` dan `assets/icons/favicon.svg` dengan logo perusahaan Anda (atau arahkan tag `<img>` pada elemen `.brand` ke file `.png`/`.svg` baru).
- **Nama & Tagline:** Sesuaikan teks di dalam elemen `.brand__name` dan `.brand__sub` pada header serta footer di keempat file HTML (`index.html`, `perumahan.html`, `kolam-renang.html`, `kontak.html`), serta pada `SITE_CONFIG.companyName` di `js/config.js`.

### 3. Mengganti Foto Proyek
Letakkan foto terbaru Anda pada direktori berikut (gunakan rasio horizontal/4:3 atau 16:10 untuk hasil paling proporsional):
- `assets/images/hero-home.jpg` — Background hero utama.
- `assets/images/about.jpg` & `assets/images/build.jpg` — Foto bagian Tentang Kami.
- `assets/images/perumahan/` — Foto hero dan galeri portofolio perumahan (`hero.jpg`, `01.jpg`–`06.jpg`).
- `assets/images/kolam-renang/` — Foto hero dan galeri portofolio kolam renang (`hero.jpg`, `01.jpg`–`06.jpg`).

### 4. Mengubah Alamat, Email, Instagram & Testimoni
- Perbarui detail alamat, nomor telepon tampilan, email, dan akun Instagram di bagian **Info Kontak** (`kontak.html`), **Footer** (semua file `.html`), serta `js/config.js`.
- Konten testimoni pelanggan di `index.html` (bagian `#testimoni`) merupakan data contoh yang dapat langsung diganti dengan testimoni klien asli Anda.

## Daftar Fitur Interaktif
- Sticky navbar dengan transisi tampilan saat scroll & mobile drawer menu.
- Filter kategori portofolio (*Semua*, *Perumahan*, *Kolam Renang*).
- Lightbox modal dengan navigasi tombol panah dan keyboard (`Esc`, `ArrowLeft`, `ArrowRight`).
- FAQ accordion pada halaman `perumahan.html` dan `kolam-renang.html`.
- Validasi form konsultasi (nama, nomor WhatsApp, layanan, lokasi, deskripsi) yang otomatis menyusun pesan terstruktur ke WhatsApp.
- Tombol WhatsApp melayang (*floating*) dan tombol *Back to Top*.
