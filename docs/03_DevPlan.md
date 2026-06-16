# Development Plan & Roadmap
# Tema Toko Online Blogger

**Versi:** 1.2.0  
**Tanggal:** 16 Juni 2026  
**Estimasi Total:** 6.5 Hari Kerja (Fase v1.2.0 ditambahkan)  

---

## 1. Ringkasan Roadmap

```
Hari 1          Hari 2          Hari 3          Hari 4          Hari 5
┌─────────┐    ┌─────────┐    ┌─────────┐    ┌─────────┐    ┌─────────┐
│ PHASE 1 │    │ PHASE 2 │    │ PHASE 3 │    │ PHASE 4 │    │ PHASE 6 │
│ Backend │    │ Theme & │    │ Cart &  │    │Shipping │    │ Build & │
│ GAS     │    │ CSS     │    │ Parser  │    │+ Checkout│    │ Polish  │
│ Proxy   │    │ Design  │    │ Engine  │    │(Phase 5)│    │ & Docs  │
└─────────┘    └─────────┘    └─────────┘    └─────────┘    └─────────┘
     │              │              │              │              │
     ▼              ▼              ▼              ▼              ▼
  gas-proxy.js   theme.xml     cart.js       shipping.js    Final XML
                 style.css     parser.js     checkout.js    README.md
                 ui.js                                      preview/
```

---

## 2. Phase 1: Backend — GAS API Proxy (Hari 1)

**Deliverable:** `backend/gas-proxy.js`

### Tasks

| # | Task | Estimasi | Prioritas |
|---|------|----------|-----------|
| 1.1 | Setup proyek GAS baru, konfigurasi Script Properties untuk API Key | 30 menit | 🔴 Must |
| 1.2 | Implementasi endpoint `getProvinces` dengan CacheService (TTL 6 jam) | 30 menit | 🔴 Must |
| 1.3 | Implementasi endpoint `getCities` dengan CacheService per provinsi | 30 menit | 🔴 Must |
| 1.4 | Implementasi endpoint `getCost` (POST ke RajaOngkir) | 30 menit | 🔴 Must |
| 1.5 | Input validation: whitelist courier, validasi integer weight/provinceId | 45 menit | 🔴 Must |
| 1.6 | Standardisasi format response `{ success, data/error, cached }` | 30 menit | 🟡 Should |
| 1.7 | Testing manual semua endpoint via browser URL | 30 menit | 🔴 Must |

### Acceptance Criteria
- [x] API key tersimpan aman di `ScriptProperties`, tidak hardcoded
- [x] Data provinsi di-cache 6 jam di `CacheService`
- [x] Data kota di-cache 6 jam per provinsi di `CacheService`
- [x] Weight divalidasi: harus integer positif, range 1–30000
- [x] Courier divalidasi: hanya `jne`, `pos`, `tiki`
- [x] Semua response mengikuti format standar
- [x] Semua 3 endpoint berfungsi saat diakses via URL browser

### Perbedaan dari Draft

| Aspek | Draft (`gemini-code-*.js`) | Production (`gas-proxy.js`) |
|-------|---------------------------|----------------------------|
| API Key | Hardcoded di konstanta | `PropertiesService.getScriptProperties()` |
| Caching | Tidak ada | `CacheService` 6 jam TTL |
| Validation | Tidak ada | Whitelist courier, integer check |
| CORS Headers | Dibuat tapi tidak dipakai | Dihapus (GAS handle otomatis) |
| Error Format | Inkonsisten | Standar `{ success, data/error }` |
| Origin City | Hardcoded "160" (Jember) | Configurable via Script Properties |

---

## 3. Phase 2: Frontend — Theme XML & CSS Design (Hari 2)

**Deliverable:** `frontend/theme.xml`, `frontend/css/style.css`, `frontend/js/ui.js`

### Tasks

| # | Task | Estimasi | Prioritas |
|---|------|----------|-----------|
| 2.1 | Setup skeleton XML Blogger v2 dengan HTML5 semantic | 45 menit | 🔴 Must |
| 2.2 | Buat design system CSS (custom properties, base styles, reset) | 1 jam | 🔴 Must |
| 2.3 | Implementasi header navigation (sticky, logo, cart icon + badge) | 45 menit | 🔴 Must |
| 2.4 | Implementasi product card grid (responsif 1/2/3 kolom) | 1 jam | 🔴 Must |
| 2.5 | Implementasi cart sidebar (desktop — sticky) | 1 jam | 🔴 Must |
| 2.6 | Implementasi cart bottom drawer (mobile — slide up) | 1.5 jam | 🟡 Should |
| 2.7 | Implementasi toast notification system | 45 menit | 🟡 Should |
| 2.8 | Implementasi custom modal dialog component | 45 menit | 🟡 Should |
| 2.9 | Implementasi loading skeleton styles | 30 menit | 🟡 Should |
| 2.10 | Micro-animations (hover, click, transitions) | 30 menit | 🟢 Nice |
| 2.11 | Footer section (info toko, social links) | 30 menit | 🟢 Nice |

### Acceptance Criteria
- [x] Template valid pada Blogger XML parser (tidak error saat di-upload)
- [x] Responsif: 360px (mobile), 768px (tablet), 1024px+ (desktop)
- [x] Cart drawer berfungsi di mobile (slide up/down)
- [x] Toast notification muncul dan auto-dismiss
- [x] Modal bisa dibuka/ditutup
- [x] Desain modern dan premium (bukan skeleton dasar)
- [x] Tidak ada konflik CSS antara Blogger skin dan custom styles

---

## 4. Phase 3: Cart Engine & Product Parser (Hari 3)

**Deliverable:** `frontend/js/cart.js`, `frontend/js/parser.js`

### Tasks

| # | Task | Estimasi | Prioritas |
|---|------|----------|-----------|
| 3.1 | Implementasi `parser.js` — DOMParser metadata extractor | 45 menit | 🔴 Must |
| 3.2 | Implementasi `cart.js` — addToCart, removeItem, updateQty, clearCart | 1 jam | 🔴 Must |
| 3.3 | Event-driven state management (CustomEvent dispatching) | 1 jam | 🔴 Must |
| 3.4 | Cart UI renderer — daftar item dengan qty stepper (+/-) | 1.5 jam | 🔴 Must |
| 3.5 | Summary calculator — subtotal, total berat, total bayar | 30 menit | 🔴 Must |
| 3.6 | localStorage sync (save on mutate, load on page init) | 30 menit | 🔴 Must |
| 3.7 | XSS prevention — `textContent` bukan `innerHTML` untuk user data | 30 menit | 🔴 Must |
| 3.8 | Testing: refresh halaman, cart tetap tersimpan | 15 menit | 🔴 Must |

### Acceptance Criteria
- [x] Add item: qty increment jika sudah ada (bukan duplikat baru)
- [x] Qty stepper: +/- berfungsi, min qty = 1, auto-remove jika dikurangi dari 1
- [x] Remove: by product ID (bukan array index)
- [x] Refresh page: cart persisten dari localStorage
- [x] Tidak ada infinite loop pada event handling
- [x] XSS safe: product title dengan karakter `<script>` tidak ter-execute

---

## 5. Phase 4: Shipping Engine (Hari 4 — Pagi)

**Deliverable:** `frontend/js/shipping.js`

### Tasks

| # | Task | Estimasi | Prioritas |
|---|------|----------|-----------|
| 4.1 | Province dropdown fetcher + sessionStorage cache | 45 menit | 🔴 Must |
| 4.2 | City dropdown fetcher (cascading dari province) | 45 menit | 🔴 Must |
| 4.3 | Cost calculator + tampilkan multiple layanan kurir | 1 jam | 🔴 Must |
| 4.4 | Weight validation (min 100g, max 30kg + modal warning) | 30 menit | 🔴 Must |
| 4.5 | Loading states (skeleton, disabled dropdown saat loading) | 30 menit | 🟡 Should |
| 4.6 | Error handling (retry logic, fallback message) | 30 menit | 🟡 Should |

### Acceptance Criteria
- [x] Province → City cascading dropdown berfungsi
- [x] Beberapa opsi layanan kurir ditampilkan (REG, OKE, YES, dll)
- [x] Berat 0 → auto set 100 gram
- [x] Berat > 30.000 gram → modal warning
- [x] Loading state terlihat saat fetch berlangsung
- [x] Error message ditampilkan jika fetch gagal (bukan crash)

---

## 6. Phase 5: WhatsApp Checkout (Hari 4 — Sore)

**Deliverable:** `frontend/js/checkout.js`

### Tasks

| # | Task | Estimasi | Prioritas |
|---|------|----------|-----------|
| 5.1 | Form validation (semua field wajib, format nomor HP) | 30 menit | 🔴 Must |
| 5.2 | Phone number auto-format (08xx → 628xx) | 15 menit | 🟡 Should |
| 5.3 | Order text template generator (emoji + formatting rapi) | 45 menit | 🔴 Must |
| 5.4 | Post-checkout flow (clear cart, success message, redirect) | 30 menit | 🔴 Must |
| 5.5 | End-to-end test (isi form → cek pesan WA) | 30 menit | 🔴 Must |

### Acceptance Criteria
- [x] Form tidak bisa di-submit jika ada field kosong
- [x] Nomor HP diformat ke format internasional (62...)
- [x] Pesan WhatsApp rapi, terbaca, dan berisi semua detail pesanan
- [x] Cart dikosongkan setelah checkout
- [x] Redirect ke WhatsApp berfungsi (mobile & desktop)

---

## 7. Phase 6: Build, Polish & Documentation (Hari 5)

**Deliverable:** Final `theme.xml`, `preview/index.html`, `README.md`

### Tasks

| # | Task | Estimasi | Prioritas |
|---|------|----------|-----------|
| 6.1 | Bundle semua CSS + JS inline ke `theme.xml` | 1 jam | 🔴 Must |
| 6.2 | Buat `preview/index.html` (standalone dengan mock data) | 1.5 jam | 🟡 Should |
| 6.3 | Lighthouse audit (accessibility, SEO, best practices) | 30 menit | 🟡 Should |
| 6.4 | Cross-browser testing (Chrome, Firefox, Safari mobile) | 1 jam | 🟡 Should |
| 6.5 | Tulis `README.md` (panduan instalasi & konfigurasi) | 1 jam | 🔴 Must |
| 6.6 | Tulis `07_Panduan_Deployment.md` | 45 menit | 🟡 Should |
| 6.7 | Screenshot preview tema untuk dokumentasi | 30 menit | 🟢 Nice |
| 6.8 | Final QA checklist verification | 30 menit | 🔴 Must |

---

## 8. Phase 7: Zero-Effort Merchant Enhancements (Hari 6 — Pagi)

**Deliverable:** Updated `theme.xml` & `preview/index.html` (detail page, sticky checkout, empty state, optional variants)

### Tasks

| # | Task | Estimasi | Prioritas |
|---|------|----------|-----------|
| 7.1 | Implementasi layout Halaman Detail Produk (`b:blog.pageType == "item"`) | 1.5 jam | 🔴 Must |
| 7.2 | Tombol Sticky Mobile Checkout (CSS fixed bottom, behavior-based trigger) | 45 menit | 🔴 Must |
| 7.3 | Desain Empty State Keranjang Belanja & Auto-hide Form Pemesanan | 45 menit | 🔴 Must |
| 7.4 | Varian Produk Opsional: parse `.p-variants` & render `<select>` dropdowns | 1 jam | 🟡 Should |
| 7.5 | Validasi pilihan varian sebelum submit & input ke format WhatsApp | 45 menit | 🟡 Should |

### Acceptance Criteria
- [x] Mengakses halaman detail produk menampilkan visual premium & breadcrumb "Kembali ke Toko"
- [x] Tombol Checkout nempel di bawah viewport pada layar mobile saat form checkout aktif
- [x] Keranjang kosong menampilkan info visual menarik; form checkout disembunyikan
- [x] Produk dengan tag `<span class="p-variants">` memiliki dropdown ukuran/warna aktif; produk tanpa tag tersebut checkout seperti biasa tanpa error/dropdown

---

## 9. Phase 8: SEO & Navigation Refinements (Hari 6 — Sore)

**Deliverable:** Structured JSON-LD generator, Open Graph tags, Category filter navigation

### Tasks

| # | Task | Estimasi | Prioritas |
|---|------|----------|-----------|
| 8.1 | JSON-LD Schema.org `@type: Product` generator di halaman detail produk | 1 jam | 🔴 Must |
| 8.2 | Integrasi Open Graph meta tags (`og:title`, `og:image`, `og:price`) | 30 menit | 🟡 Should |
| 8.3 | Navigasi Filter Kategori berbasis Label Blogger di halaman beranda | 1 jam | 🔴 Must |
| 8.4 | Penyelarasan gaya visual navigasi filter dengan Urban Noir Minimalist | 30 menit | 🟡 Should |

### Acceptance Criteria
- [x] Google Rich Results Test valid untuk schema JSON-LD halaman detail produk tunggal
- [x] Mengetuk filter kategori pada beranda menyaring produk secara instan
- [x] Tab kategori aktif tersorot sesuai dengan gaya Urban Noir Minimalist

---

## 10. Dependency Map

```
Phase 1 (GAS Backend) ─────────────────────────┐
                                                │
Phase 2 (Theme + CSS) ──┐                      │
                        ├──▶ Phase 3 (Cart) ──┬─┴──▶ Phase 4 (Shipping)
                        │                     │              │
                        │                     │              ▼
                        │                     │      Phase 5 (Checkout)
                        │                     │              │
                        └─────────────────────┴──────────────┴──▶ Phase 6 (Build)
                                                                     │
                                                                     ▼
                                                             Phase 7 (Enhancements)
                                                                     │
                                                                     ▼
                                                             Phase 8 (SEO & Navigation)
```

**Catatan:** Phase 7 dan Phase 8 merupakan tahap pemolesan akhir untuk memberikan nilai tambah premium bagi merchant dan pembeli tanpa mengubah API proxy atau arsitektur dasar.

---

## 11. Risk Register

| # | Risiko | Probabilitas | Dampak | Mitigasi |
|---|--------|-------------|--------|----------|
| R-01 | Komerce/BinderByte API down atau rate limit tercapai | Medium | High | GAS CacheService 6 jam; tampilkan pesan "Layanan ongkir sedang tidak tersedia" |
| R-02 | Blogger XML parser menolak template | Low | High | Validasi XML syntax sebelum upload; test di blog dummy |
| R-03 | localStorage disabled oleh browser | Low | Medium | Feature detection; tampilkan warning jika disabled |
| R-04 | WhatsApp URL terlalu panjang (banyak produk) | Low | Low | Truncate daftar produk jika > 15 items, tambahkan "...dan X item lainnya" |
| R-05 | CORS issue pada beberapa browser lama | Low | Medium | GAS Web App handle CORS otomatis; polyfill jika perlu |
| R-06 | Perubahan API RajaOngkir (breaking change) | Low | High | Abstraksi API layer di GAS agar mudah diubah |
| R-07 | Google deprecate Blogger | Very Low | Critical | Migrasi ke platform lain (kemungkinan sangat kecil) |
| R-08 | Varian parsing merusak data-item jika syntax tidak cocok | Low | Medium | Tolerant regex parsing, fallback otomatis tanpa varian (Zero-Effort) |
| R-09 | Peringatan schema JSON-LD Google Search Console | Medium | Low | Isi field opsional dengan default merchant (misal: brand=BlogShop, availability=InStock) |

---

## 12. Definition of Done (DoD)

Sebuah phase dianggap **selesai** jika memenuhi semua kriteria berikut:

- [x] Semua tasks dengan prioritas 🔴 Must telah diselesaikan
- [x] Semua acceptance criteria phase tersebut terpenuhi
- [x] Tidak ada error JavaScript di console browser
- [x] Kode bersih dan memiliki komentar yang memadai
- [x] Testing manual dilakukan dan hasilnya didokumentasikan
