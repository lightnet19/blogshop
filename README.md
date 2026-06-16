<div align="center">
  <h1>🛍️ BlogShop Premium</h1>
  <p><strong>Tema Toko Online Blogger v1.2.0 (Serverless & Zero-Effort Merchant)</strong></p>
</div>

BlogShop Premium adalah tema Toko Online Blogger yang sangat ringan, super cepat, modern, dan mandiri (serverless). Dilengkapi dengan fitur kalkulator ongkos kirim otomatis (RajaOngkir via Google Apps Script Proxy) dan sistem checkout otomatis ke WhatsApp Merchant. 

Versi **v1.2.0** membawa filosofi *"Zero-Effort Merchant"*, di mana seluruh fitur canggih (seo, filter, dan varian) diimplementasikan tanpa mengharuskan penjual membongkar/mengubah postingan lama mereka.

---

## 🌟 Fitur Utama (v1.2.0)

### 🎨 Premium UI/UX ("Urban Noir Minimalist")
- **Desain Flat Modern:** Estetika *flat* tanpa bayangan (shadow) yang terkesan eksklusif, rapi, dan ritel-standar dengan tipografi **Barlow Condensed** & **Inter**.
- **Cart Sidebar & Drawer:** Manajemen keranjang belanja dengan visual sidebar untuk Desktop dan bottom sheet drawer interaktif di Mobile.
- **Sticky Mobile Checkout:** Tombol *fixed bottom* pintar di HP yang hanya muncul saat keranjang terisi, mempercepat proses checkout tanpa perlu *scrolling*.

### 🛒 Zero-Effort Merchant Experience
- **Katalog Produk Dinamis:** Mengubah otomatis postingan standar Blogger menjadi kartu produk berkelas.
- **Halaman Detail Produk Terisolasi:** Menampilkan halaman khusus produk (`pageType == "item"`) lengkap dengan breadcrumb dan gambar ukuran besar tanpa memuat elemen beranda.
- **Pilihan Variasi Otomatis (Baru!):** Sistem deteksi otomatis (*silent & optional*) untuk atribut variasi produk (warna, ukuran). Jika variasi terdeteksi, dropdown pilihan akan dirender dan divalidasi sebelum masuk keranjang.
- **Filter Kategori Cerdas:** Menghasilkan navigasi *pill filter* di beranda secara otomatis berdasarkan Label Blogger.

### 🚀 Integrasi Ongkir & Checkout
- **Kalkulator Ongkos Kirim:** Ongkir dihitung *real-time* via API RajaOngkir melalui *Google Apps Script (GAS) proxy* yang aman (menyembunyikan API Key).
- **Validasi Berat & Pengiriman:** Membatasi pesanan maksimal 30 kg dan menormalkan berat minimum 100 gram.
- **Checkout WhatsApp Profesional:** Otomatis memformat rincian produk, varian yang dipilih, subtotal berat, tarif ongkir, total pembayaran, dan alamat pengiriman menjadi satu struk teks yang rapi via API WhatsApp Click-to-Chat.

### 🔍 SEO & Kinerja Maksimal
- **JSON-LD Schema.org (Baru!):** Menyisipkan struktur data `@type: Product` secara dinamis pada halaman detail untuk performa maksimal di *Google Search* dan *Google Shopping* (*Rich Results*).
- **Open Graph Meta Tags:** Memberikan *preview link* yang cantik saat dibagikan ke media sosial (WhatsApp, Facebook, Twitter).
- **Manajemen State Lokal:** Penyimpanan keranjang menggunakan `localStorage` yang aman terhadap eksploitasi XSS dan membuat data keranjang persisten walau halaman ditutup.

---

## 📁 Struktur Repositori

```text
tema-onlineshop-blogger/
├── backend/
│   └── gas-proxy.js        # Script Proxy Google Apps Script untuk API Ongkir
├── docs/                   # Arsitektur, Devlog, UI/UX Specs
│   └── 07_Panduan_Deployment.md # 📖 PANDUAN UTAMA (WAJIB DIBACA)
├── frontend/
│   └── theme.xml           # Template Produksi XML Blogger Utama (Tinggal Upload)
├── preview/
│   └── index.html          # Halaman simulasi/offline preview web store
└── README.md               # Dokumentasi Repositori
```

---

## 🚀 Panduan Instalasi & Penggunaan

Untuk petunjuk langkah demi langkah yang sangat detail—mulai dari cara mengatur Google Apps Script, konfigurasi XML, hingga format penulisan postingan produk beserta contoh kodenya—silakan **wajib** merujuk pada:

👉 **[docs/07_Panduan_Deployment.md](file:///c:/Projects/tema-onlineshop-blogger/docs/07_Panduan_Deployment.md)**

### Ringkasan Cepat:
1. Deploy `backend/gas-proxy.js` di Google Apps Script (sebagai *Web App*, Akses: *Anyone*).
2. Salin URL Web App yang didapat dan nomor WhatsApp Anda, lalu tempelkan ke variabel konfigurasi di dalam file `frontend/theme.xml`.
3. Upload kode `frontend/theme.xml` ke menu "Edit HTML" di dashboard Blogger.
4. Tulis produk di Blogger, gunakan mode HTML di akhir postingan untuk menyematkan *metadata harga, berat, dan variasi*.

---

## 🛠️ Offline Preview & Simulasi Lokal

Anda dapat mensimulasikan desain dan fungsionalitas keranjang toko online ini secara offline sebelum mengunggahnya ke Blogger.

1. Jalankan server lokal di dalam *root* direktori repositori:
   ```bash
   # Jika menggunakan Python 3
   python -m http.server 8000
   ```
2. Buka browser dan akses alamat simulasi:
   `http://localhost:8000/preview/index.html`

Lingkungan *preview* lokal sudah dilengkapi data produk tiruan (termasuk produk dengan fitur variasi) serta simulasi *mock-response* API Pengiriman sehingga Anda dapat menguji seluruh alur UX secara aman.

---
*© 2026 BlogShop Premium v1.2.0 - Developed for Zero-Effort E-Commerce.*
