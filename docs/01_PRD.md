# Product Requirements Document (PRD)
# Tema Toko Online Blogger — "BlogShop"

**Versi:** 1.2.0  
**Tanggal:** 16 Juni 2026  
**Status:** Diperbarui — Rencana Penyempurnaan v1.2.0 (Zero-Effort Merchant)  


---

## 1. Ringkasan Eksekutif

Membangun **tema/template XML Blogger** yang mengubah blog Blogspot standar menjadi platform toko online fungsional. Tema ini mengintegrasikan keranjang belanja berbasis `localStorage`, kalkulasi ongkos kirim otomatis dari **30+ ekspedisi** via agregator API multi-kurir (Komerce/BinderByte) melalui Google Apps Script proxy, dan checkout langsung ke WhatsApp — **tanpa biaya hosting, tanpa database, tanpa server berbayar**.

---

## 2. Latar Belakang & Masalah

### Masalah yang Diselesaikan

| Masalah | Dampak | Solusi Kita |
|---------|--------|-------------|
| Platform e-commerce berbayar (Shopify, WooCommerce hosting) mahal untuk UKM/solo entrepreneur | Biaya Rp 300rb-1jt+/bulan | Hosting gratis selamanya dari Google Blogger |
| Blogger tidak punya fitur e-commerce bawaan | Tidak bisa jualan online | Tema custom dengan shopping cart + ongkir calculator |
| API ongkir tidak bisa diakses langsung dari browser (CORS) | Gagal hitung ongkir | Google Apps Script sebagai proxy serverless gratis |
| Checkout rumit memerlukan payment gateway | Setup kompleks, biaya transaksi | Checkout langsung via WhatsApp, bayar manual transfer |

### Mengapa Blogger?

- **Gratis selamanya** — Hosting, bandwidth, SSL, CDN ditanggung Google
- **Uptime 99.9%** — Infrastruktur Google Cloud
- **SEO friendly** — Terindeks baik oleh Google Search
- **Mudah dikelola** — Interface sederhana untuk tambah/edit produk
- **Custom domain** — Bisa menggunakan domain sendiri (`.com`, `.id`)

---

## 3. Target Pengguna

### 3.1 Persona Primer: Merchant / Penjual

| Atribut | Detail |
|---------|--------|
| **Profil** | Solo entrepreneur, UMKM, reseller, dropshipper |
| **Kebutuhan** | Toko online instan tanpa biaya bulanan |
| **Kemampuan Teknis** | Dasar — bisa menulis blog, copy-paste kode HTML sederhana |
| **Pain Point** | Tidak mampu/mau bayar hosting e-commerce bulanan |
| **Goal** | Punya katalog produk online + terima pesanan via WhatsApp |

### 3.2 Persona Sekunder: Pembeli / Customer

| Atribut | Detail |
|---------|--------|
| **Profil** | Pengguna smartphone, terbiasa belanja online |
| **Kebutuhan** | Pengalaman belanja yang mudah dan cepat |
| **Kemampuan Teknis** | Rendah-menengah |
| **Pain Point** | Tidak mau registrasi akun, proses checkout berbelit |
| **Goal** | Lihat produk → tambah keranjang → tahu ongkir → pesan via WA |

---

## 4. Ruang Lingkup Fitur (Scope)

### 4.1 Fitur Inti (MVP — In Scope)

#### F-01: Katalog Produk Dinamis
- Setiap postingan Blogger = 1 produk
- Metadata produk (harga, berat) disisipkan sebagai HTML tersembunyi di postingan
- JavaScript parser mengekstrak metadata dan merender harga ke UI
- Grid responsif: 1 kolom (mobile) / 2 kolom (tablet) / 3 kolom (desktop)
- Gambar produk dari thumbnail postingan Blogger

#### F-02: Keranjang Belanja (Shopping Cart)
- Tambah produk ke keranjang dari halaman katalog
- Keranjang persisten menggunakan `localStorage` (survive page refresh)
- Kontrol kuantitas: tombol +/- per item
- Hapus item dari keranjang
- Kalkulasi otomatis: subtotal, total berat, jumlah item
- Cart badge counter di header navigation
- Desktop: sidebar sticky di sisi kanan
- Mobile: bottom sheet drawer (slide-up)

#### F-03: Kalkulator Ongkos Kirim Otomatis
- Dropdown cascading: Provinsi → Kota/Kabupaten (data dari API agregator)
- **Pilihan kurir 30+**: JNE, J&T Express, SiCepat, TIKI, Anteraja, Ninja Xpress, Gosend, POS Indonesia, dll
- Kalkulasi ongkir berdasarkan berat akumulatif keranjang
- Tampilkan multiple opsi layanan per kurir (REG, OKE, YES, BEST, dll) dengan estimasi waktu
- Validasi berat: minimum 100 gram, maksimum 30.000 gram (30 kg)
- Data ongkir dari **Komerce API** (atau BinderByte) via GAS proxy — bukan RajaOngkir Starter

> **Catatan Teknis (ADR-001):** Tidak ada ekspedisi Indonesia (JNE, J&T, SiCepat, TIKI, dll) yang menyediakan API publik terbuka. Akses langsung hanya bisa melalui kemitraan bisnis resmi. Agregator seperti Komerce/BinderByte adalah layer yang sudah punya kemitraan resmi dengan semua ekspedisi dan menyediakan API key gratis untuk developer.

#### F-04: Checkout via WhatsApp
- Form data pembeli: nama, nomor WhatsApp, alamat lengkap
- Auto-format nomor telepon ke format internasional (08xx → 628xx)
- Generate pesan WhatsApp terformat profesional dengan emoji
- Isi pesan: data pembeli, daftar produk, rincian biaya, total bayar
- Redirect ke WhatsApp Web/App untuk kirim pesan ke merchant
- Clear keranjang setelah checkout berhasil

#### F-05: UI/UX Premium
- Desain mobile-first yang modern dan responsif
- Toast notification saat item ditambahkan ke keranjang
- Loading skeleton saat mengambil data provinsi/kota
- Custom modal dialog (bukan `alert()` browser)
- Micro-animations: hover effects, button ripple, cart bounce
- Dark/light theme-ready CSS variables

#### F-06: Halaman Detail Produk Otomatis (v1.2.0)
- Rendering layout detail produk dinamis saat pembeli mengakses halaman produk tunggal (`pageType == "item"`)
- Menampilkan foto besar, judul bergaya headline bold, harga yang menonjol, dan area deskripsi produk yang luas
- Menyediakan tombol "Kembali ke Toko" yang jelas untuk memudahkan eksplorasi produk lainnya

#### F-07: Sticky Checkout Button di Mobile (v1.2.0)
- Di layar handphone/tablet, tombol checkout WhatsApp dipin secara dinamis di bagian bawah layar saat form pemesanan terbuka
- Pembeli tidak perlu men-scroll form yang panjang untuk mengirimkan pesan pesanan

#### F-08: Empty State Keranjang Belanja (v1.2.0)
- Mengganti area kosong pada keranjang dengan ilustrasi menarik dan teks panduan belanja ("Keranjang Kosong - Tambahkan produk untuk mulai belanja")
- Sembunyikan form pemesanan secara otomatis jika tidak ada item belanjaan

#### F-09: JSON-LD Schema.org & Meta Tags (v1.2.0)
- Menambahkan skema data terstruktur `@type: Product` secara dinamis pada halaman detail produk tunggal untuk optimalisasi SEO Google Search & Google Shopping
- Mengintegrasikan metadata Open Graph (`og:type`, `og:title`, `og:image`, `og:price`) untuk optimalisasi social sharing

#### F-10: Filter Kategori Otomatis (v1.2.0)
- Menampilkan bar navigasi kategori di atas grid produk berbasis Label Blogger
- Filter kategori aktif otomatis tersorot saat di-klik, memfilter produk tanpa menulis kode backend kustom

#### F-11: Variasi Produk (Opsional & Silen - v1.2.0)
- Kemampuan bagi merchant untuk menambahkan opsi warna/ukuran lewat tag HTML sederhana `<span class="p-variants">` di postingan baru
- Bersifat **silen/opsional**: jika produk tidak memiliki tag variasi (misalnya postingan lama), tombol beli akan berfungsi seperti biasa tanpa dropdown atau validasi variasi (Zero-Effort Migration)

### 4.2 Fitur yang TIDAK Termasuk (Out of Scope — Fase Mendatang)

| Fitur | Alasan Ditangguhkan |
|-------|---------------------|
| Payment Gateway (Midtrans, Xendit) | Kompleksitas tinggi, perlu backend stateful |
| Inventory/Stok Management | Blogger tidak punya database dinamis |
| User Account / Login | Tidak relevan untuk model checkout WA |
| Wishlist | Nice-to-have, bukan prioritas v1.2.0 |
| Pencarian produk (search) | Menghindari kompleksitas query client-side pada Blogger |
| Filter range harga | Kerumitan kalkulasi DOM dinamis |
| Review/Rating produk | Memerlukan sistem komentar terstruktur |
| Multi-bahasa | Fokus Bahasa Indonesia dulu |
| Analytics / Dashboard penjualan | Bisa pakai Google Analytics bawaan Blogger |


---

## 5. User Stories

### Merchant Stories

| ID | Story | Prioritas |
|----|-------|-----------|
| M-01 | Sebagai merchant, saya ingin menginstal tema di Blogger saya agar blog saya berubah menjadi toko online | 🔴 Must |
| M-02 | Sebagai merchant, saya ingin menambah produk baru cukup dengan menulis postingan Blogger biasa | 🔴 Must |
| M-03 | Sebagai merchant, saya ingin menerima pesanan langsung di WhatsApp saya dengan detail yang lengkap | 🔴 Must |
| M-04 | Sebagai merchant, saya ingin mengatur nomor WhatsApp dan kota asal pengiriman | 🔴 Must |
| M-05 | Sebagai merchant, saya ingin toko saya terlihat profesional dan modern | 🟡 Should |

### Customer Stories

| ID | Story | Prioritas |
|----|-------|-----------|
| C-01 | Sebagai pembeli, saya ingin melihat katalog produk dengan harga yang jelas | 🔴 Must |
| C-02 | Sebagai pembeli, saya ingin menambahkan produk ke keranjang tanpa login | 🔴 Must |
| C-03 | Sebagai pembeli, saya ingin mengetahui estimasi ongkir sebelum checkout | 🔴 Must |
| C-04 | Sebagai pembeli, saya ingin mengirim pesanan langsung via WhatsApp | 🔴 Must |
| C-05 | Sebagai pembeli, saya ingin keranjang saya tetap tersimpan meskipun refresh halaman | 🟡 Should |
| C-06 | Sebagai pembeli, saya ingin mendapat konfirmasi visual saat menambah item ke keranjang | 🟡 Should |
| C-07 | Sebagai pembeli, saya ingin bisa mengubah jumlah item di keranjang | 🟡 Should |

---

## 6. Acceptance Criteria (Kriteria Penerimaan)

### AC-01: Katalog Produk
- [ ] Postingan Blogger tampil sebagai product card dengan gambar, judul, dan harga
- [ ] Harga diekstrak otomatis dari metadata HTML di dalam postingan
- [ ] Grid responsif menyesuaikan layar (1/2/3 kolom)
- [ ] Produk tanpa metadata harga tidak menampilkan tombol "Tambah Keranjang"

### AC-02: Keranjang Belanja
- [ ] Klik "Tambah Keranjang" menambah item (increment jika sudah ada)
- [ ] Badge counter di header menunjukkan jumlah item
- [ ] Tombol +/- mengubah kuantitas item
- [ ] Tombol "Hapus" menghilangkan item dari keranjang
- [ ] Refresh halaman: isi keranjang tetap tersimpan
- [ ] Subtotal dan total berat terupdate secara real-time

### AC-03: Kalkulator Ongkir
- [ ] Dropdown provinsi terisi otomatis dari API
- [ ] Memilih provinsi memuat daftar kota yang sesuai
- [ ] Memilih kota + kurir menampilkan estimasi ongkir
- [ ] Berat > 30.000 gram menampilkan modal peringatan
- [ ] Loading state terlihat saat mengambil data

### AC-04: Checkout WhatsApp
- [ ] Form validasi: semua field wajib terisi sebelum submit
- [ ] Klik submit membuka WhatsApp dengan pesan terformat
- [ ] Pesan berisi: data pembeli, daftar produk, ongkir, total
- [ ] Keranjang dikosongkan setelah checkout

---

## 7. Metrik Keberhasilan

| Metrik | Target | Cara Ukur |
|--------|--------|-----------|
| Waktu load halaman | < 3 detik (3G) | Lighthouse Performance |
| Accessibility score | > 90 | Lighthouse Accessibility |
| Mobile-friendly | 100% | Google Mobile-Friendly Test |
| Checkout completion | Pesan terkirim ke WA | Manual testing |
| Cart persistence | Data survive refresh | Browser test |

---

## 8. Asumsi & Dependensi

### Asumsi
1. Merchant memiliki akun Google (untuk Blogger dan Google Apps Script)
2. Merchant memiliki API key dari **Komerce API** atau **BinderByte** (gratis, daftar di website masing-masing)
3. Pembeli memiliki aplikasi WhatsApp terinstal
4. Pembeli menggunakan browser modern (Chrome, Firefox, Safari, Edge)

### Dependensi Eksternal
| Dependensi | Tipe | Risiko |
|------------|------|--------|
| Blogger Platform | Hosting & CMS | Rendah — Google sangat stabil |
| Google Apps Script | API Proxy | Rendah — Kuota harian sangat besar |
| Komerce API / BinderByte | Data ongkir 30+ kurir | Medium — Rate limit, bisa down; mitigasi: GAS caching |
| WhatsApp Click-to-Chat API | Checkout channel | Rendah — Sangat stabil |
| Google Fonts CDN | Typography | Rendah — CDN global Google |

> **Mengapa tidak API langsung ke ekspedisi?** Lihat dokumen `00_ADR_Strategi_Ongkir.md` untuk penjelasan lengkap. Singkatnya: JNE, J&T, SiCepat, TIKI tidak punya API publik — akses hanya via kemitraan bisnis formal.
