# Implementasi Tema Toko Online Blogger dengan Integrasi Ongkir & WhatsApp Checkout

## Ringkasan Proyek

Membangun **tema/template XML Blogger** yang berfungsi sebagai platform toko online lengkap dengan fitur:
- **Katalog produk dinamis** yang diekstrak dari postingan Blogger standar
- **Keranjang belanja (shopping cart)** berbasis `localStorage`
- **Kalkulator ongkir otomatis** terintegrasi RajaOngkir API via Google Apps Script proxy
- **Checkout via WhatsApp** dengan pesan terformat profesional

---

## Analisis Mendalam Kode Draft

### Aset yang Tersedia

| File | Deskripsi | Status | Catatan |
|------|-----------|--------|---------|
| [Blueprint](file:///c:/Projects/tema-onlineshop-blogger/docs/Blueprint_Tema_Toko_Online_Blogger.md) | Spesifikasi lengkap PRD, arsitektur, UI/UX, roadmap | ✅ Lengkap | Menjadi acuan utama pengembangan |
| [GAS Backend](file:///c:/Projects/tema-onlineshop-blogger/draft/gemini-code-1781162186789.js) | Google Apps Script proxy ke RajaOngkir | ⚠️ Draft | Perlu penguatan error handling & caching |
| [Blogger XML Theme](file:///c:/Projects/tema-onlineshop-blogger/draft/gemini-svg.svg) | Template XML Blogger dengan inline JS | ⚠️ Draft | Monolitik, perlu refaktor & peningkatan UX |
| [Product Metadata](file:///c:/Projects/tema-onlineshop-blogger/draft/gemini-code-1781162213546.html) | Contoh format metadata produk di postingan | ✅ Final | Format sederhana dan efektif |
| [Folder Structure](file:///c:/Projects/tema-onlineshop-blogger/draft/gemini-code-1781162166059.txt) | Rencana struktur direktori proyek | ✅ Referensi | Panduan organisasi file |

### Gap Analysis: Draft vs Blueprint

```mermaid
graph LR
    subgraph "✅ Sudah Ada di Draft"
        A["GAS Proxy Backend<br/>(3 endpoint)"]
        B["Product Parser<br/>(price & weight)"]
        C["Cart CRUD<br/>(add, remove, save)"]
        D["Shipping Calculator<br/>(province/city/cost)"]
        E["WhatsApp Checkout<br/>(formatted message)"]
    end
    
    subgraph "❌ Belum Diimplementasi"
        F["Premium UI/UX Design<br/>(masih skeleton)"]
        G["Loading States<br/>(spinner, skeleton)"]
        H["Error Handling UI<br/>(toast, modal)"]
        I["Mobile Responsive<br/>(bottom drawer cart)"]
        J["Weight Validation<br/>(max 30kg warning)"]
        K["Quantity Control<br/>(+/- buttons)"]
        L["Search & Filter<br/>(product search)"]
        M["Product Detail Page<br/>(single post view)"]
        N["Image Gallery<br/>(zoom & carousel)"]
        O["SEO Optimization<br/>(structured data)"]
    end
```

### Temuan Kritis pada Draft

> [!WARNING]
> **Masalah pada Draft XML Theme (`gemini-svg.svg`)**
> 1. **Tailwind CSS CDN salah** — menggunakan `<link href>` bukan `<script src>`, Tailwind v3+ membutuhkan script CDN
> 2. **Tidak ada quantity control** — hanya bisa hapus, tidak bisa ubah jumlah item
> 3. **Infinite loop bug** — `calculateOngkir()` memanggil `updateCartUI()` yang memanggil `calculateOngkir()` lagi
> 4. **Tidak ada validasi berat maksimal** (30kg) sesuai blueprint
> 5. **Tidak ada loading/error states** yang proper
> 6. **Tidak ada mobile drawer** untuk keranjang belanja
> 7. **Desain sangat basic** — tidak memenuhi standar premium modern

> [!WARNING]  
> **Masalah pada Draft GAS Backend (`gemini-code-1781162186789.js`)**
> 1. **CORS headers tidak berfungsi** — `ContentService` di GAS mengabaikan custom headers; CORS otomatis ditangani GAS saat deploy sebagai Web App
> 2. **Tidak ada rate limiting atau caching** — setiap request menembak API RajaOngkir langsung
> 3. **API Key hardcoded** — harus dipindahkan ke `PropertiesService.getScriptProperties()`
> 4. **Tidak ada input validation** — parameter bisa dimanipulasi

---

## Arsitektur Sistem

```mermaid
flowchart TB
    subgraph "Client Browser"
        A["Blogger Frontend<br/>(XML Theme + CSS + JS)"] --> B["DOM Parser<br/>(Extract product metadata)"]
        B --> C["Cart Engine<br/>(localStorage state)"]
        C --> D["Shipping UI<br/>(Province → City → Cost)"]
        D --> E["Checkout Generator<br/>(WhatsApp deep link)"]
    end
    
    subgraph "Google Infrastructure"
        F["Blogger CMS<br/>(Content Hosting)"]
        G["Google Apps Script<br/>(API Proxy + Cache)"]
    end
    
    subgraph "External API"
        H["RajaOngkir API<br/>(Starter Plan)"]
    end
    
    A -.->|"Load posts"| F
    D -->|"HTTP GET"| G
    G -->|"Server-to-Server"| H
    E -->|"Redirect"| I["WhatsApp<br/>(Merchant Chat)"]
    
    style A fill:#10b981,color:#fff
    style G fill:#3b82f6,color:#fff
    style H fill:#f59e0b,color:#fff
    style I fill:#22c55e,color:#fff
```

---

## User Review Required

> [!IMPORTANT]
> **Keputusan Desain yang Perlu Dikonfirmasi:**
> 1. **CSS Framework** — Blueprint menyebut Tailwind CSS. Apakah tetap menggunakan **Tailwind CDN** atau beralih ke **Vanilla CSS** murni? (Vanilla CSS lebih ringan & tanpa dependensi eksternal, tapi Tailwind lebih cepat untuk prototyping)
> 2. **Nama Toko Default** — Apa nama toko yang akan digunakan sebagai placeholder di tema? (bisa diubah user nanti)
> 3. **Color Scheme** — Blueprint menggunakan emerald/green. Apakah ingin skema warna lain yang lebih premium?
> 4. **Scope MVP** — Apakah fitur search/filter produk dan product detail page termasuk di fase pertama, atau ditangguhkan ke iterasi berikutnya?

## Open Questions

> [!IMPORTANT]
> 1. **RajaOngkir API Key** — Apakah Anda sudah punya API key RajaOngkir (Starter plan)? Ini diperlukan untuk testing integrasi ongkir.
> 2. **Google Apps Script** — Apakah deployment GAS akan dilakukan manual oleh Anda, atau perlu saya buatkan script deployment otomatis?
> 3. **Multi-product images** — Apakah setiap produk hanya punya 1 gambar (thumbnail Blogger), atau perlu mendukung gallery multiple images?
> 4. **Variasi Produk** — Apakah perlu mendukung variasi (ukuran, warna) di fase ini, atau cukup produk tunggal?

---

## Struktur Direktori Final

```
tema-onlineshop-blogger/
├── docs/
│   └── Blueprint_Tema_Toko_Online_Blogger.md   # Spesifikasi (sudah ada)
├── draft/                                       # Draft awal (referensi, tidak dimodifikasi)
│   ├── gemini-code-1781162166059.txt
│   ├── gemini-code-1781162186789.js
│   ├── gemini-code-1781162213546.html
│   └── gemini-svg.svg
├── backend/
│   └── gas-proxy.js                             # [NEW] Google Apps Script backend (production)
├── frontend/
│   ├── theme.xml                                # [NEW] Template XML utama Blogger
│   ├── css/
│   │   └── style.css                            # [NEW] Custom CSS (inline di XML)
│   └── js/
│       ├── cart.js                               # [NEW] Shopping cart engine
│       ├── shipping.js                           # [NEW] Shipping calculator & API fetcher
│       ├── checkout.js                           # [NEW] WhatsApp checkout generator
│       ├── parser.js                             # [NEW] Product metadata DOM parser
│       └── ui.js                                 # [NEW] UI utilities (toast, modal, drawer)
├── assets/
│   ├── icons/                                   # [NEW] SVG icons (cart, search, etc.)
│   └── screenshots/                             # [NEW] Preview screenshots
├── preview/
│   └── index.html                               # [NEW] Local preview (standalone HTML)
└── README.md                                    # [NEW] Dokumentasi penggunaan tema
```

> [!NOTE]
> Pada Blogger, semua CSS dan JS akan di-**inline** ke dalam file `theme.xml` karena Blogger tidak mendukung file terpisah. File-file JS dan CSS terpisah di atas dibuat untuk **development & maintainability**, kemudian di-bundle ke XML saat build final.

---

## Proposed Changes

### Phase 1: Foundation — Backend GAS Proxy (Hari 1)

#### [NEW] [gas-proxy.js](file:///c:/Projects/tema-onlineshop-blogger/backend/gas-proxy.js)

Refaktor total dari draft `gemini-code-1781162186789.js`:

- **API Key Security** — Pindahkan dari hardcoded ke `PropertiesService.getScriptProperties()`
- **Server-side Caching** — Implementasi `CacheService` untuk cache data provinsi (6 jam) dan kota (6 jam) agar tidak membuang kuota API
- **Input Validation** — Validasi semua parameter: `provinceId` harus integer, `weight` harus integer positif ≤ 30000, `courier` harus salah satu dari `['jne', 'pos', 'tiki']`
- **Error Response Standardization** — Format error response yang konsisten: `{ success: false, error: "message" }`
- **Hapus CORS headers yang tidak berfungsi** — GAS Web App otomatis menangani CORS
- **3 Endpoint tetap**: `getProvinces`, `getCities`, `getCost`

---

### Phase 2: Frontend — Blogger XML Theme & CSS (Hari 1-2)

#### [NEW] [theme.xml](file:///c:/Projects/tema-onlineshop-blogger/frontend/theme.xml)

Template XML Blogger lengkap dengan desain premium:

**Struktur Layout:**
- `<header>` — Sticky navigation: logo, nama toko, search bar, cart icon dengan badge counter
- `<main>` — Grid produk responsif (1 kolom mobile / 2 kolom tablet / 3 kolom desktop)
- `<aside>` — Sidebar keranjang (desktop) / Bottom sheet drawer (mobile)
- `<footer>` — Info toko, link sosial media

**Komponen UI Premium:**
- **Product Card** — Rounded corners, shadow hover effect, image aspect ratio fixed, price badge, add-to-cart button dengan micro-animation
- **Cart Drawer (Mobile)** — Slide-up bottom sheet dengan drag handle, backdrop overlay
- **Cart Sidebar (Desktop)** — Sticky sidebar dengan scroll internal
- **Toast Notifications** — Slide-in notification untuk "Berhasil ditambahkan ke keranjang"
- **Loading Skeletons** — Placeholder animasi saat loading data provinsi/kota
- **Custom Modal** — Untuk warning berat maksimal (bukan `alert()` browser)
- **Quantity Stepper** — Tombol +/- untuk mengubah jumlah item di keranjang

#### [NEW] [style.css](file:///c:/Projects/tema-onlineshop-blogger/frontend/css/style.css)

Design system dengan CSS custom properties (variables):

```css
:root {
  --color-primary: #059669;      /* Emerald-600 */
  --color-primary-dark: #047857; /* Emerald-700 */
  --color-accent: #f59e0b;       /* Amber-500 (harga) */
  --color-bg: #f8fafc;           /* Slate-50 */
  --color-surface: #ffffff;
  --color-text: #1e293b;         /* Slate-800 */
  --color-text-muted: #64748b;   /* Slate-500 */
  --shadow-card: 0 1px 3px rgba(0,0,0,0.08);
  --shadow-card-hover: 0 8px 25px rgba(0,0,0,0.12);
  --radius: 12px;
  --transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
```

---

### Phase 3: Cart Logic & Product Parser (Hari 2-3)

#### [NEW] [parser.js](file:///c:/Projects/tema-onlineshop-blogger/frontend/js/parser.js)

- Parsing metadata dari `<div class="product-metadata">` di setiap post body
- Ekstrak `data-value` dari `.p-price` dan `.p-weight`
- Render harga terformat ke UI (dengan `Intl.NumberFormat('id-ID')`)
- Mendukung multi-image extraction (jika ada)

#### [NEW] [cart.js](file:///c:/Projects/tema-onlineshop-blogger/frontend/js/cart.js)

Refaktor total dari inline script di draft:

- **`addToCart(id, title, price, weight, imageUrl)`** — Tambah item atau increment qty jika sudah ada
- **`removeItem(id)`** — Hapus berdasarkan ID (bukan index, lebih aman)
- **`updateQty(id, delta)`** — Ubah quantity (+1/-1), hapus otomatis jika qty = 0
- **`clearCart()`** — Kosongkan seluruh keranjang
- **`getCartTotal()`** — Return `{ subtotal, totalWeight, itemCount }`
- **`saveCart()` / `loadCart()`** — Sinkronisasi dengan `localStorage`
- **Event system** — Emit custom events saat cart berubah untuk reactive UI update
- **Fix infinite loop** — Pisahkan update UI dan calculate ongkir dengan event-driven approach

#### [NEW] [ui.js](file:///c:/Projects/tema-onlineshop-blogger/frontend/js/ui.js)

- **`showToast(message, type)`** — Toast notification (success/error/warning)
- **`showModal(title, message, actions)`** — Custom modal dialog (ganti `alert()`)
- **`toggleCartDrawer()`** — Open/close mobile cart drawer
- **`renderCartItems()`** — Render daftar item keranjang ke DOM
- **`updateSummary(subtotal, weight, shipping, total)`** — Update ringkasan biaya
- **`showSkeleton(elementId)` / `hideSkeleton(elementId)`** — Loading state management

---

### Phase 4: Shipping Engine (Hari 3)

#### [NEW] [shipping.js](file:///c:/Projects/tema-onlineshop-blogger/frontend/js/shipping.js)

- **`loadProvinces()`** — Fetch & populate dropdown provinsi, dengan caching di `sessionStorage`
- **`loadCities(provinceId)`** — Fetch & populate dropdown kota, loading state proper
- **`calculateCost(destination, weight, courier)`** — Kalkulasi ongkir dengan validasi:
  - Berat minimal: 100 gram (jika total berat 0 atau kurang)
  - Berat maksimal: 30.000 gram (tampilkan modal warning jika melebihi)
  - Validasi parameter sebelum request
- **Multiple shipping options display** — Tampilkan semua opsi layanan kurir (REG, OKE, YES, dll) bukan hanya yang pertama
- **Error recovery** — Retry mechanism dengan exponential backoff

---

### Phase 5: WhatsApp Checkout (Hari 3-4)

#### [NEW] [checkout.js](file:///c:/Projects/tema-onlineshop-blogger/frontend/js/checkout.js)

- **Form validation** — Validasi semua field sebelum submit (nama, phone, alamat, provinsi, kota)
- **Phone number formatting** — Auto-format nomor HP ke format internasional (08xx → 628xx)
- **Order summary generation** — Template pesan WhatsApp yang rapi dan profesional:
  ```
  🛒 *PESANAN BARU*
  ━━━━━━━━━━━━━━━━
  
  👤 *Data Pembeli:*
  Nama: [nama]
  HP: [phone]
  Alamat: [alamat lengkap]
  
  📦 *Daftar Produk:*
  1. [Nama Produk] (2x) — Rp 598.000
  2. [Nama Produk] (1x) — Rp 150.000
  
  💰 *Rincian Biaya:*
  Subtotal: Rp 748.000
  Kurir: JNE REG
  Ongkir: Rp 25.000
  ━━━━━━━━━━━━━━━━
  *TOTAL: Rp 773.000*
  
  Mohon segera diproses 🙏
  ```
- **Post-checkout** — Clear cart, tampilkan success message sebelum redirect

---

### Phase 6: Build & Polish (Hari 4-5)

#### [NEW] [preview/index.html](file:///c:/Projects/tema-onlineshop-blogger/preview/index.html)

Standalone HTML preview untuk testing lokal tanpa Blogger:
- Mock data produk (3-6 produk sample)
- Simulasi Blogger post structure
- Bisa diakses langsung via browser

#### [MODIFY] [theme.xml](file:///c:/Projects/tema-onlineshop-blogger/frontend/theme.xml)

Bundle final:
- Inline semua CSS ke dalam `<b:skin>` block
- Inline semua JS ke dalam `<script>` block di footer
- Minifikasi kode untuk performa optimal
- Tambahkan komentar konfigurasi yang jelas untuk user

#### [NEW] [README.md](file:///c:/Projects/tema-onlineshop-blogger/README.md)

Dokumentasi pengguna:
- Panduan instalasi tema di Blogger
- Cara setup Google Apps Script backend
- Cara membuat postingan produk dengan format metadata yang benar
- Konfigurasi nomor WhatsApp dan ID kota asal
- FAQ dan troubleshooting

---

## Verification Plan

### Automated Tests

1. **Local Preview Test** — Buka `preview/index.html` di browser, verifikasi:
   - Product cards render dengan benar
   - Cart CRUD berfungsi (add, remove, update qty)
   - localStorage persistence (refresh halaman)
   - UI responsif di berbagai viewport (mobile/tablet/desktop)

2. **Browser DevTools Inspection** — Via Chrome DevTools MCP:
   - Lighthouse audit (accessibility, SEO, best practices)
   - Console error check (zero errors target)
   - Network waterfall analysis
   - Mobile viewport emulation

3. **Cart Logic Validation** — Via JavaScript console:
   - `addToCart()` → item count bertambah
   - `updateQty()` → qty berubah, subtotal terupdate
   - `removeItem()` → item hilang dari cart
   - Page refresh → cart tetap tersimpan

### Manual Verification

1. **Blogger Integration Test** — Deploy XML ke blog test Blogger:
   - Buat 3-5 postingan produk dengan metadata
   - Verifikasi parser mengekstrak harga & berat
   - Test full checkout flow ke WhatsApp

2. **GAS Backend Test** — Deploy ke Google Apps Script:
   - Test endpoint `getProvinces`
   - Test endpoint `getCities` dengan berbagai provinsi
   - Test endpoint `getCost` dengan berbagai parameter
   - Verifikasi caching berfungsi (response time menurun)

3. **Cross-Browser Testing** — Test di Chrome, Firefox, Safari mobile
4. **WhatsApp Message Test** — Verifikasi pesan terformat rapi di WhatsApp mobile & desktop
