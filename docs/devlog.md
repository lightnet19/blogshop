# Development Log (DevLog)
# Tema Toko Online Blogger — "BlogShop Premium"

Dokumen ini mencatat seluruh kronologi pengembangan, pembaruan fitur, keputusan arsitektur, dan perubahan visual sepanjang siklus pembuatan tema **BlogShop Premium** (Urban Noir Minimalist).

---

## 1. Profil Proyek

* **Nama Proyek:** BlogShop Premium
* **Platform Utama:** Blogger (Blogspot)
* **Desain Visual:** Urban Noir Minimalist (Premium Light Mode)
* **Arsitektur:** Serverless Decoupled Front-end (Blogger + Google Apps Script)
* **Versi Saat Ini:** `1.2.0` (Production Ready - Zero-Effort Merchant & SEO)
* **Tanggal Rilis Log:** 16 Juni 2026

---

## 2. Kronologi Pengembangan (Sprint Log)

### Sprint 1: Perencanaan & Setup Backend Proxy
**Periode:** Hari 1  
**Fokus Utama:** Penyusunan dokumen inisiasi (PRD, Arsitektur, DevPlan) dan pembuatan Google Apps Script (GAS) Proxy.

* **Pencapaian:**
  * Menyelesaikan dokumen **PRD (01_PRD.md)** dan **Arsitektur (02_Arsitektur.md)**.
  * Merancang **ADR-001 (00_ADR_Strategi_Ongkir.md)** yang menetapkan penggunaan API Agregator Multi-Kurir (Komerce/BinderByte) di atas GAS Proxy untuk mengatasi masalah CORS browser dan menyembunyikan API key secara aman di serverless environment.
  * Mengimplementasikan `backend/gas-proxy.js` dengan fitur:
    * Caching data provinsi dan kota selama 6 jam menggunakan `CacheService` untuk menghemat kuota API.
    * Proteksi API Key melalui `PropertiesService.getScriptProperties()`.
    * Penanganan endpoint dinamis untuk `getProvinces`, `getCities`, dan `getCost`.

### Sprint 2: Struktur Inti XML & Desain UI Awal
**Periode:** Hari 2  
**Fokus Utama:** Penyusunan kerangka XML Blogger v2 dan styling awal.

* **Pencapaian:**
  * Merancang file XML utama (`frontend/theme.xml`) yang kompatibel dengan parser Blogger.
  * Mengatur struktur layout `<b:skin>` untuk memisahkan style kustom dari style internal Blogger.
  * Membuat layout responsif menggunakan grid CSS untuk catalog produk (1 kolom di mobile, 2 di tablet, 3 di desktop).
  * Merancang struktur visual cart drawer/bottom sheet untuk tampilan mobile.

### Sprint 3: Mesin Keranjang & DOM Metadata Parser
**Periode:** Hari 3  
**Fokus Utama:** Logic frontend untuk ekstraksi data produk dan state management keranjang belanja.

* **Pencapaian:**
  * Membuat parser metadata produk (`parser.js`) berbasis `DOMParser` untuk mengambil data harga (`.p-price`) dan berat (`.p-weight`) yang disisipkan secara tidak terlihat di postingan Blogger.
  * Membangun engine keranjang belanja (`cart.js`) yang tersinkronisasi secara real-time dengan `localStorage`.
  * Menerapkan validasi input yang kuat untuk mencegah XSS (Cross-Site Scripting) dengan menggunakan properti `.textContent` dan menolak injeksi HTML manual ke dalam elemen UI dinamis.

### Sprint 4: Integrasi Ongkir & WhatsApp Checkout
**Periode:** Hari 4  
**Fokus Utama:** Logic kalkulasi biaya pengiriman real-time dan generator link pemesanan WhatsApp.

* **Pencapaian:**
  * Mengembangkan modul pengiriman (`shipping.js`) dengan fitur *cascading dropdown* (memilih Provinsi otomatis memicu pemuatan Kota/Kabupaten).
  * Mengintegrasikan kalkulasi biaya ongkir akumulatif berdasarkan berat total keranjang dengan dukungan banyak kurir (JNE, J&T, SiCepat, TIKI, POS, dll.).
  * Mengimplementasikan validasi batasan berat belanja:
    * Berat minimal belanja otomatis dibulatkan ke **100 gram** untuk mencegah kalkulasi nol ongkir.
    * Berat maksimal dibatasi hingga **30.000 gram (30 kg)**, dengan peringatan modal interaktif jika batas dilampaui.
  * Membuat generator pesan WhatsApp (`checkout.js`) dengan auto-format nomor telepon merchant ke format internasional (misalnya `0812...` dikonversi menjadi `62812...`) dan pembersihan keranjang setelah checkout.

### Sprint 5: Redesain Visual "Urban Noir Minimalist" (Stitch)
**Periode:** Hari 5 (Pagi)  
**Fokus Utama:** Pemolesan visual berstandar ritel tinggi (seperti Adidas/Nike) menggunakan Stitch.

* **Pencapaian:**
  * Membuat Stitch Project: `BlogShop Premium` (Project ID: `5010641487038319258`).
  * Mendefinisikan Design System Asset (`a1eedc03f047480f9b2b56dd4855cfb7`):
    * **Warna:** Near-Black (`#111827`), Emerald Green (`#059669`), Off-White (`#F9F9F9`), dan White (`#FFFFFF`).
    * **Tipografi:** Barlow Condensed (Headline) & Inter (Body text).
    * **Shape:** Sudut radius tajam `4px` untuk tombol, kartu, dan form.
    * **Elevation:** Penghapusan semua drop-shadows demi tampilan *flat minimalist* yang modern.
  * Memvalidasi layout lewat 5 layar mockup Stitch (Homepage, Grid Produk, Cart Sidebar Desktop, Cart Mobile Drawer, dan Showcase Komponen).

### Sprint 6: Penyelarasan Kode & Pengujian Akhir
**Periode:** Hari 5 (Sore)  
**Fokus Utama:** Integrasi hasil redesain visual ke kode produksi dan verifikasi offline preview.

* **Pencapaian:**
  * Mentransfer seluruh design token dan visual styling dari Stitch ke dalam tag `<style>` pada `frontend/theme.xml`.
  * Memperbarui lingkungan pengujian lokal (`preview/index.html`) agar 100% identik secara visual dengan versi XML Blogger.
  * Melakukan pengujian end-to-end secara visual dan fungsional (menambahkan produk, penambahan jumlah barang, simulasi pemilihan kota asal-tujuan, pengecekan kurir, validasi form, dan eksekusi checkout WhatsApp). Hasil pengujian tercatat di `docs/scratchpad_3032ykam.md`.

### Sprint 7: Zero-Effort Merchant Enhancements
**Periode:** Hari 6 (Pagi) — Selesai & Teruji  
**Fokus Utama:** Halaman Detail Produk tunggal, sticky mobile checkout button, empty state keranjang, dan parsing variasi produk opsional.

* **Pencapaian:**
  * Membuat visual detail produk yang dipicu kondisional `b:blog.pageType == "item"` untuk menampilkan detail item yang premium secara terisolasi.
  * Menambahkan CSS fixed bottom sticky checkout button untuk perangkat mobile untuk meminimalkan scrolling pembeli saat checkout.
  * Mengatur Empty State pada Cart Drawer untuk otomatis menyembunyikan form pengiriman dan menunjukkan petunjuk belanja yang interaktif.
  * Mengintegrasikan deteksi opsional tag `<span class="p-variants">` di postingan guna mendukung variasi ukuran/warna (Zero-Effort Migration).

### Sprint 8: SEO & Navigation Refinements
**Periode:** Hari 6 (Sore) — Selesai & Teruji  
**Fokus Utama:** Implementasi JSON-LD Schema.org, Open Graph, dan menu filter kategori berbasis Label Blogger.

* **Pencapaian:**
  * Menulis generator JSON-LD otomatis untuk menyematkan skema `@type: Product` pada halaman detail item demi performa SEO Google Search & Google Shopping yang optimal.
  * Menambahkan meta tags Open Graph untuk preview share sosial media yang lebih rapi (termasuk detil harga & gambar produk).
  * Membuat modul filter kategori otomatis di beranda yang mem-parse Label bawaan postingan Blogger menjadi navigasi pill filter kategori (Urban Noir Minimalist style).

---

## 3. Keputusan Arsitektur Utama (Architectural Decisions)

### [ADR-001] Strategi Penanganan Ongkos Kirim
* **Masalah:** Pembatasan CORS jika frontend memanggil API RajaOngkir langsung dari browser, serta risiko keamanan terbukanya API Key.
* **Keputusan:** Menggunakan Google Apps Script (GAS) sebagai reverse proxy serverless gratis yang menyembunyikan API Key di properti script rahasia, serta melengkapi dengan CacheService untuk meminimalisasi overhead panggilan API eksternal.

### [ADR-002] Visual Aesthetic: Flat Minimalist vs Skeuomorphism
* **Masalah:** Desain default e-commerce lokal cenderung padat dan menggunakan banyak bayangan (*shadow elevation*) yang terkesan kurang premium.
* **Keputusan:** Mengadopsi visual "Urban Noir Minimalist" yang menggunakan flat borders tipis (`#E5E7EB`), tipografi uppercase bold Barlow Condensed yang berkarakter kuat, dan interaksi micro-animation yang halus saat elemen di-hover untuk memicu kesan premium dan eksklusif.

### [ADR-003] Zero-Effort Merchant Migration untuk Fitur Baru (v1.2.0)
* **Masalah:** Penambahan fitur baru seperti variasi produk berisiko menyulitkan merchant untuk meng-update puluhan postingan produk lama mereka.
* **Keputusan:** Fitur variasi dirancang bersifat **silen & opsional**. Parser frontend mendeteksi keberadaan tag variasi di DOM produk; jika tidak ditemukan, tombol beli berfungsi langsung seperti biasa tanpa memblokir pembeli (tidak ada migration effort dari sisi merchant).

---

## 4. Keamanan & Logika Bisnis yang Diterapkan

1. **XSS Mitigation:** Menggunakan API DOM aman seperti `textContent` untuk data dinamis. Jika data mengandung karakter berpotensi jahat, data tersebut akan di-escape secara aman dan tidak dieksekusi oleh browser.
2. **Nomor WhatsApp Internasional:** Menyertakan regex parser untuk mengubah nomor handphone berformat lokal (`08...` atau `+62...`) menjadi angka bersih berformat internasional (`628...`) agar tidak merusak link API WhatsApp Click-to-Chat.
3. **Validasi Batas Berat Belanja:** Membatasi kapasitas kirim hingga maksimal 30 kg demi mencegah kegagalan kalkulasi tarif pengiriman ekspedisi reguler, dan menormalkan berat minimum ke 100 gram untuk akurasi data.
4. **Validasi Pilihan Varian (v1.2.0):** Jika produk memiliki variasi, sistem memvalidasi pilihan dropdown pembeli sebelum mengizinkan penambahan barang ke keranjang demi mencegah pesanan tanpa spesifikasi varian.

---

## 5. Ringkasan Status File & Dokumen

| Path File | Deskripsi | Status |
|-----------|-----------|--------|
| `backend/gas-proxy.js` | Kode Proxy Serverless Google Apps Script | Selesai & Teruji |
| `frontend/theme.xml` | Template Produksi Blogger XML terintegrasi | Selesai & Teruji |
| `preview/index.html` | File Simulasi Toko Offline (HTML) | Selesai & Teruji |
| `docs/01_PRD.md` | Product Requirements Document | Terperbarui (v1.2.0) |
| `docs/02_Arsitektur.md` | Dokumen Arsitektur Sistem | Terperbarui (v1.2.0) |
| `docs/03_DevPlan.md` | Roadmap & Rencana Pengembangan | Terperbarui (v1.2.0) |
| `docs/04_Desain_UI_UX.md`| Panduan Gaya & Spesifikasi Desain Stitch | Terperbarui (v1.2.0) |
| `docs/07_Panduan_Deployment.md`| Petunjuk Pemasangan Tema | Selesai (v1.2.0) |
| `docs/devlog.md` | Log Perkembangan Proyek ini | Terperbarui (v1.2.0) |

---

*Log ini diperbarui untuk mencatat keberhasilan implementasi dan pengujian fitur v1.2.0 (Zero-Effort Merchant & SEO).
