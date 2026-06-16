# Arsitektur Sistem
# Tema Toko Online Blogger

**Versi:** 1.2.0  
**Tanggal:** 16 Juni 2026  

---

## 1. Gambaran Umum

Sistem menggunakan pola **Decoupled Serverless Front-end** dengan empat lapisan:

```
┌─────────────────────────────────────────────────────────────────┐
│                     CLIENT BROWSER                               │
│                                                                  │
│  ┌──────────┐   ┌──────────┐   ┌───────────┐   ┌────────────┐  │
│  │ Product   │──▶│ Cart     │──▶│ Shipping  │──▶│ Checkout   │  │
│  │ Parser    │   │ Engine   │   │ Module    │   │ Generator  │  │
│  └──────────┘   └──────────┘   └───────────┘   └────────────┘  │
│       ▲              │              │                  │         │
│       │              ▼              │                  │         │
│  ┌──────────┐   ┌──────────┐       │                  │         │
│  │ Blogger  │   │ Local    │       │                  │         │
│  │ DOM/HTML │   │ Storage  │       │                  │         │
│  └──────────┘   └──────────┘       │                  │         │
└─────────────────────────────────────│──────────────────│─────────┘
                                     │                  │
                                     ▼                  ▼
                          ┌──────────────────┐  ┌──────────────┐
                          │ Google Apps      │  │ WhatsApp     │
                          │ Script Proxy    │  │ Click-to-Chat│
                          │ (+ CacheService)│  └──────────────┘
                          └──────────────────┘
                                     │
                                     ▼
                          ┌──────────────────┐
                          │ Komerce API /    │
                          │ BinderByte API   │
                          └──────────────────┘
```

---

## 2. Komponen Sistem

### Layer 1: Content & Hosting — Blogger

| Aspek | Detail |
|-------|--------|
| **Platform** | Blogger (Blogspot) oleh Google |
| **Fungsi** | Hosting halaman, menyimpan data produk sebagai postingan |
| **Data Produk** | Setiap postingan = 1 produk (judul, gambar, deskripsi, metadata harga/berat) |
| **Template Engine** | Blogger XML v2 (`<b:section>`, `<b:widget>`, `<b:loop>`, `<data:post.*>`) |
| **CDN** | Google global CDN, SSL otomatis |

### Layer 2: Client Application — Vanilla JavaScript

| Modul | File | Tanggung Jawab |
|-------|------|----------------|
| **Product Parser** | `parser.js` | Ekstrak metadata harga, berat, serta variasi opsional (`data-size`, `data-color`) dari DOM postingan |
| **Cart Engine** | `cart.js` | CRUD keranjang, penanganan variasi terpilih, state management, localStorage sync |
| **Shipping Module** | `shipping.js` | Fetch provinsi/kota/ongkir, validasi berat (min 100g, max 30kg) |
| **Checkout Generator** | `checkout.js` | Validasi form, formatting WA checkout (termasuk detil variasi), redirect |
| **UI Controller** | `ui.js` | Toast, modal, drawer, loading states, sticky checkout mobile, render empty cart state, animations |

### Layer 3: API Proxy — Google Apps Script

| Aspek | Detail |
|-------|--------|
| **Platform** | Google Apps Script (serverless) |
| **Fungsi** | Proxy aman antara frontend dan Komerce API / BinderByte |
| **Keamanan** | API Key tersimpan di `PropertiesService` (sisi server) |
| **Caching** | `CacheService` — provinsi & kota di-cache 6 jam |
| **Deploy** | Web App dengan akses "Anyone" |
| **Endpoint** | `getProvinces`, `getCities`, `getCost` |

### Layer 4: External Services

| Service | Fungsi | Biaya | Kurir |
|---------|--------|-------|-------|
| **Komerce API** *(Primer)* | Data ongkir multi-kurir seluruh Indonesia | Gratis (kuota besar) | 30+ |
| **BinderByte** *(Alternatif)* | Data ongkir multi-kurir | Gratis (kuota terbatas) | 20+ |
| **WhatsApp Click-to-Chat** | Channel checkout & komunikasi merchant-buyer | Gratis | — |
| **Google Fonts** | Typography (Inter font family) | Gratis | — |

**Ekspedisi yang tersedia via agregator:**

| Ekspedisi | Kode API | Layanan Utama |
|-----------|----------|---------------|
| JNE | `jne` | REG, OKE, YES, JTR |
| J&T Express | `jnt` | EZ, Reguler |
| SiCepat | `sicepat` | BEST, HALU, Reguler |
| TIKI | `tiki` | REG, ONS, ECO |
| Anteraja | `anteraja` | Next Day, Reguler |
| Ninja Xpress | `ninja` | Standard, Same Day |
| POS Indonesia | `pos` | Biasa, Kilat Khusus |
| Gosend | `gosend` | Instant, Same Day |
| Grab Express | `grab` | Instant, Same Day |

---

## 3. Alur Data (Data Flow)

### 3.1 Page Load → Product Rendering

```
1. Browser memuat halaman Blogger
2. Blogger mengirim HTML dengan postingan produk
3. Setiap postingan memiliki <div class="product-metadata"> tersembunyi
4. parser.js menjalankan DOMParser pada setiap post body
5. Mengekstrak data-value dari .p-price dan .p-weight
6. Merender harga terformat ke elemen UI
7. Menyimpan data numerik ke atribut DOM untuk diakses cart.js
```

### 3.2 Add to Cart → State Update

```
1. User klik "Tambah Keranjang"
2. cart.js membaca price & weight dari atribut DOM
3. Cek array cart: jika item sudah ada → increment qty, jika baru → push
4. Simpan array ke localStorage sebagai JSON
5. Dispatch custom event 'cart:updated'
6. UI listeners react: update badge, sidebar/drawer, subtotal, berat
7. Tampilkan toast "Berhasil ditambahkan"
```

### 3.3 Shipping Calculation

```
1. User memilih Provinsi → fetch GAS ?action=getProvinces
2. GAS cek CacheService → jika hit, return cached; jika miss, fetch Komerce API
3. User memilih Kota → fetch GAS ?action=getCities&provinceId=X
4. User memilih Kurir (dari daftar 30+) → fetch GAS ?action=getCost&origin=A&destination=Y&weight=W&couriers=jne,jnt,sicepat
5. Frontend menampilkan daftar layanan per kurir + estimasi ongkir + estimasi waktu
6. User memilih kurir + layanan → total terupdate
```

### 3.4 WhatsApp Checkout

```
1. User mengisi form (nama, HP, alamat, provinsi, kota, opsi varian terpilih)
2. Klik "Pesan via WhatsApp"
3. checkout.js memvalidasi semua field
4. Generate template teks pesanan (emoji + formatting, mencantumkan varian terpilih per item)
5. encodeURIComponent(orderText)
6. Clear cart dari localStorage
7. Redirect ke https://api.whatsapp.com/send?phone=62xxx&text=encoded
```

### 3.5 Halaman Detail Produk Dinamis (v1.2.0)

```
1. User mengunjungi URL postingan tunggal (/2026/06/product-name.html)
2. Blogger mendeteksi cond="data:view.isPost" (b:blog.pageType == "item")
3. Halaman dirender menggunakan template Detail Produk khusus
4. Elemen grid catalog dinonaktifkan secara otomatis
5. parser.js mem-parse konten halaman detail untuk menampilkan gambar besar, detail deskripsi, harga, berat, dan pilihan variasi (bila ada)
6. Menyediakan form kuantitas dan tombol "Tambah ke Keranjang" yang dihubungkan langsung ke cart.js
```

### 3.6 Deteksi dan Validasi Varian Opsional (v1.2.0)

```
1. parser.js memeriksa keberadaan elemen <span class="p-variants"> pada DOM postingan
2. Jika ada, parser.js memisahkan nilai variasi (misal: "Ukuran: M, L, XL" atau "Warna: Hitam, Putih")
3. UI Controller me-render elemen dropdown (<select>) untuk masing-masing variasi di halaman detail
4. Saat user mengeklik "Tambah ke Keranjang", cart.js memvalidasi apakah pilihan variasi sudah dipilih
5. Jika belum dipilih, tampilkan toast peringatan; jika sudah, tambahkan ke keranjang beserta metadata varian terpilih
6. Jika elemen <span class="p-variants"> TIDAK ditemukan, produk langsung ditambahkan ke keranjang tanpa validasi dropdown (Zero-Effort Merchant)
```

---

## 4. Model Data

### 4.1 Cart Item Object

```javascript
{
  id: "8234567890123456",  // String — Blogger Post ID (unik)
  title: "Kaos Premium",   // String — Judul postingan Blogger
  price: 150000,           // Number — Harga dalam Rupiah (integer, tanpa desimal)
  weight: 250,             // Number — Berat dalam gram (integer)
  qty: 2,                  // Number — Jumlah item (integer, min 1)
  image: "https://...",    // String — URL thumbnail gambar produk
  selectedVariants: {      // Object — Opsional, pasangan key-value varian terpilih (v1.2.0)
    "Ukuran": "L",
    "Warna": "Hitam"
  }
}
```

### 4.2 Product Metadata Format (di postingan Blogger)

```html
<div class="product-metadata">
  <span class="p-price" data-value="150000">Rp 150.000</span>
  <span class="p-weight" data-value="500">500 gram</span>
  <!-- Tag Varian Opsional (v1.2.0) -->
  <span class="p-variants" data-size="S,M,L,XL" data-color="Hitam,Putih,Navy"></span>
</div>
```

- `data-value` = nilai numerik murni (integer)
- `data-size` / `data-color` = deretan opsi varian dipisahkan tanda koma
- Inner text = nilai terformat untuk fallback display
- CSS `display: none` diterapkan via `<b:skin>` agar tidak terlihat pembeli

### 4.3 GAS API Response Format

```javascript
// Sukses
{
  success: true,
  data: { /* response dari Komerce API atau BinderByte */ },
  provider: "komerce",  // string — provider yang digunakan
  cached: true          // boolean — apakah data dari cache
}

// Error
{
  success: false,
  error: "Deskripsi error yang user-friendly"
}
```

### 4.4 localStorage Keys

| Key | Tipe | Keterangan |
|-----|------|------------|
| `blogger_cart` | JSON string (Array) | Array of cart item objects |
| `provinces_cache` | JSON string (Array) | Cache data provinsi (sessionStorage) |
| `cities_cache_{id}` | JSON string (Array) | Cache data kota per provinsi (sessionStorage) |

---

## 5. State Management

### Strategi: Event-Driven + localStorage Persistence

```
                    ┌─────────────────┐
                    │   User Action   │
                    │ (click, select) │
                    └────────┬────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │   Mutate State  │
                    │ (cart array)    │
                    └────────┬────────┘
                             │
                    ┌────────┴────────┐
                    │                 │
                    ▼                 ▼
           ┌──────────────┐  ┌──────────────┐
           │ Persist to   │  │ Dispatch     │
           │ localStorage │  │ Custom Event │
           └──────────────┘  └──────┬───────┘
                                    │
                    ┌───────────────┬┴──────────────┐
                    ▼               ▼               ▼
             ┌───────────┐  ┌───────────┐  ┌───────────┐
             │ Update UI │  │ Recalc    │  │ Update    │
             │ (badge,   │  │ Shipping  │  │ Summary   │
             │  items)   │  │ (debounce)│  │ (totals)  │
             └───────────┘  └───────────┘  └───────────┘
```

**Design Decisions:**
1. **Event-driven** — Mencegah infinite loop (problem di draft awal)
2. **Single source of truth** — Array `cart` di memory, sync ke localStorage per mutasi
3. **Debounced shipping** — Kalkulasi ongkir di-debounce 500ms agar tidak spam API
4. **sessionStorage untuk cache API** — Data provinsi/kota di-cache per browser session

---

## 6. Struktur Direktori Proyek

```
tema-onlineshop-blogger/
│
├── docs/                           # Dokumentasi proyek
│   ├── Blueprint_Tema_Toko_Online_Blogger.md
│   ├── 01_PRD.md                   # Product Requirements Document
│   ├── 02_Arsitektur.md            # Dokumen ini
│   ├── 03_DevPlan.md               # Development Plan & Roadmap
│   ├── 04_Desain_UI_UX.md          # Spesifikasi Desain
│   ├── 05_Keamanan.md              # Security Plan
│   ├── 06_Pengujian.md             # Testing Matrix
│   ├── 07_Panduan_Deployment.md    # Deployment Guide
│   ├── 08_Analisis_Draft.md        # Code Review Draft
│   └── 00_ADR_Strategi_Ongkir.md  # Architecture Decision Record
│
├── draft/                          # Kode draft awal (referensi)
│   ├── gemini-code-*.txt/js/html
│   └── gemini-svg.svg
│
├── backend/                        # Google Apps Script
│   └── gas-proxy.js                # Proxy backend (deploy ke GAS)
│
├── frontend/                       # Kode sumber frontend
│   ├── theme.xml                   # Template XML utama Blogger
│   ├── css/
│   │   └── style.css               # Custom CSS (design system)
│   └── js/
│       ├── parser.js               # Product metadata DOM parser
│       ├── cart.js                  # Shopping cart engine
│       ├── shipping.js             # Shipping calculator
│       ├── checkout.js             # WhatsApp checkout generator
│       └── ui.js                   # UI utilities (toast, modal, drawer)
│
├── preview/                        # Local preview untuk testing
│   └── index.html                  # Standalone HTML dengan mock data
│
├── assets/                         # Aset visual
│   └── screenshots/                # Screenshot preview tema
│
└── README.md                       # Panduan penggunaan tema
```

> **Catatan Penting:** Pada Blogger, semua CSS dan JS harus di-**inline** ke dalam `theme.xml` karena Blogger tidak mendukung file terpisah. File-file terpisah di atas untuk development & maintainability, kemudian di-bundle saat build final.

---

## 7. Teknologi Stack

| Layer | Teknologi | Versi | Alasan |
|-------|-----------|-------|--------|
| Hosting | Blogger (Blogspot) | v2/v3 | Gratis, stabil, CDN global |
| Frontend | Vanilla JavaScript | ES6+ | Zero dependencies, ringan |
| Styling | Vanilla CSS (Custom Properties) | CSS3 | Tanpa dependensi eksternal |
| Typography | Google Fonts (Inter) | — | Gratis, performa baik |
| Backend Proxy | Google Apps Script | V8 Runtime | Serverless gratis |
| Ongkir API | **Komerce API** (primer) / BinderByte (alt) | v1 | Gratis, 30+ kurir, lebih modern dari RajaOngkir |
| Checkout | WhatsApp Click-to-Chat API | — | Gratis, universal |

