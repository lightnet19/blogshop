# Spesifikasi Desain UI/UX
# Tema Toko Online Blogger

**Versi:** 1.2.0  
**Tanggal:** 16 Juni 2026  

---

## 1. Design System (Urban Noir Minimalist)

### 1.1 Color Palette

```
┌────────────────────────────────────────────────────────────┐
│  COLOR PALETTE — BlogShop Premium (Urban Noir Minimalist)   │
├────────────────────────────────────────────────────────────┤
│                                                            │
│  Primary (Noir) ██████  #111827  (Near-Black)              │
│  Secondary      ██████  #059669  (Emerald-600)             │
│  Accent         ██████  #059669  (Success Green)           │
│                                                            │
│  Danger/Error   ██████  #ba1a1a  (Red-600)                 │
│  Warning        ██████  #ffdad6  (Soft Red Container)      │
│                                                            │
│  Background     ██████  #f9f9f9  (Off-White)               │
│  Surface        ██████  #ffffff  (White)                   │
│  Border Light   ██████  #E5E7EB  (Gray-200)                │
│                                                            │
│  Text Primary   ██████  #111827  (Near-Black)              │
│  Text Muted     ██████  #6B7280  (Gray-500)                │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

### 1.2 CSS Custom Properties

```css
:root {
  /* Colors */
  --color-primary: #111827;
  --color-primary-light: #fafafa;
  --color-secondary: #059669;
  --color-accent: #059669;
  --color-danger: #ba1a1a;
  --color-bg: #f9f9f9;
  --color-surface: #ffffff;
  --color-border: #E5E7EB;
  --color-text: #111827;
  --color-text-muted: #6B7280;

  /* Typography */
  --font-family-headline: 'Barlow Condensed', sans-serif;
  --font-family-body: 'Inter', sans-serif;
  --font-size-xs: 0.75rem;    /* 12px */
  --font-size-sm: 0.875rem;   /* 14px */
  --font-size-base: 1rem;     /* 16px */
  --font-size-lg: 1.125rem;   /* 18px */
  --font-size-xl: 1.25rem;    /* 20px */
  --font-size-2xl: 1.5rem;    /* 24px */
  --font-size-3xl: 2rem;      /* 32px */

  /* Spacing */
  --space-unit: 4px;
  --space-gutter: 24px;
  --margin-mobile: 16px;
  --margin-desktop: 40px;

  /* Shape & Elevation */
  --radius-sm: 2px;
  --radius-md: 4px;     /* Default corner roundness */
  --radius-lg: 8px;
  --radius-full: 9999px;

  /* Elevation (No drop shadows, flat clean look) */
  --shadow-none: none;
}
```

### 1.3 Typography Rules

| Elemen | Font Family | Size | Weight | Uppercase | Letter Spacing |
|--------|-------------|------|--------|-----------|----------------|
| Display Headline | Barlow Condensed | 64px (40px mobile) | 900 | Ya | -0.02em |
| Page/Section Header | Barlow Condensed | 32px / 24px | 700 | Ya | -0.01em |
| Product Title (Card) | Barlow Condensed | 16px | 700 | Tidak | Normal |
| Price | Inter | 16px | 700 | Tidak | Normal |
| Labels (Form/Caps) | Inter | 11px | 600 | Ya | 0.1em |
| Body Text | Inter | 14px | 400 | Tidak | Normal |
| Button Label | Inter (label-caps) | 11px | 600 | Ya | 0.1em |

---

### 1.4 Referensi Desain Stitch (Stitch Workspace Reference)

Untuk visualisasi interaktif dan mockup UI resolusi tinggi, proyek ini telah diimplementasikan dalam Stitch:
- **Project ID:** `5010641487038319258`
- **Design System Asset ID:** `a1eedc03f047480f9b2b56dd4855cfb7` (Urban Noir Minimalist)
- **Screens:**
  1. **Screen 1 (Hero/Homepage):** `a9f788ae3e5a49548a10a59b39937ef4`
  2. **Screen 2 (Product Listing Grid):** `96d04a85f0bf4087affae16fc8837348`
  3. **Screen 3 (Cart Sidebar + Checkout Form):** `3ab194d857d44f59ac2146286f2a36c6`
  4. **Screen 4 (Mobile Cart Bottom Drawer):** `81aa1cbbc14e4cbcb52100c303a81cd1`
  5. **Screen 5 (UI Component Showcase):** `1d0f8e69346b48488db63000be388c77`

---

## 2. Responsive Breakpoints

| Breakpoint | Lebar | Grid Produk | Cart UI | Container |
|------------|-------|-------------|---------|-----------|
| Mobile (S) | < 480px | 1 kolom | Bottom drawer | Padding 16px |
| Mobile (L) | 480-767px | 2 kolom | Bottom drawer | Padding 16px |
| Tablet | 768-1023px | 2 kolom | Bottom drawer | Padding 24px |
| Desktop | 1024-1279px | 2+1 sidebar | Sticky sidebar | Max 1024px |
| Wide | ≥ 1280px | 3+1 sidebar | Sticky sidebar | Max 1280px |

---

## 3. Komponen UI

### 3.1 Header Navigation

```
Mobile:
┌──────────────────────────────────┐
│  🛍️ NamaToko              🛒(3) │
└──────────────────────────────────┘

Desktop:
┌──────────────────────────────────────────────────────┐
│  🛍️ NamaToko           [🔍 Cari produk...]    🛒(3) │
└──────────────────────────────────────────────────────┘
```

**Spesifikasi:**
- Position: `sticky`, top: 0, z-index: 50
- Background: `var(--color-surface)` dengan `box-shadow` saat scroll
- Height: 64px (mobile), 72px (desktop)
- Logo/nama toko: font-weight 700, color primary
- Cart icon: SVG 24x24, badge counter merah (border-radius full)
- Search bar (desktop only): rounded input, placeholder "Cari produk..."

### 3.2 Product Card

```
┌─────────────────────────────┐
│  ┌───────────────────────┐  │
│  │                       │  │
│  │     Product Image     │  │  ← aspect-ratio: 4/3
│  │     (object-cover)    │  │    loading="lazy"
│  │                       │  │
│  └───────────────────────┘  │
│                             │
│  Nama Produk Lengkap        │  ← max 2 lines, line-clamp
│  Yang Bisa Panjang          │
│                             │
│  Rp 150.000                 │  ← font-bold, amber-500
│  500 gram                   │  ← font-sm, text-muted
│                             │
│  ┌───────────────────────┐  │
│  │  + Tambah Keranjang   │  │  ← bg-primary, white text
│  └───────────────────────┘  │    hover: bg-primary-dark
└─────────────────────────────┘    active: scale(0.97)
```

**Spesifikasi:**
- Background: `var(--color-surface)`
- Border: 1px solid `var(--color-border)`
- Border-radius: `var(--radius-lg)` (12px)
- Shadow: `var(--shadow-md)` → hover: `var(--shadow-lg)`
- Hover transform: `translateY(-4px)`
- Image: `object-fit: cover`, `border-radius: var(--radius-md)` top only
- Button: full width, padding 12px, uppercase, letter-spacing 0.5px

### 3.3 Cart Sidebar (Desktop ≥ 1024px)

```
┌───────────────────────────────┐
│  Keranjang Belanja       (3)  │ ← Header
├───────────────────────────────┤
│                               │
│  ┌─────────────────────────┐  │
│  │ 📷  Kaos Premium        │  │ ← Item row
│  │     [-] 2 [+]           │  │    Qty stepper
│  │     Rp 300.000   [🗑️]   │  │    Delete button
│  └─────────────────────────┘  │
│                               │
│  ┌─────────────────────────┐  │
│  │ 📷  Topi Keren          │  │
│  │     [-] 1 [+]           │  │
│  │     Rp 75.000    [🗑️]   │  │
│  └─────────────────────────┘  │
│                               │
├───────────────────────────────┤
│  Subtotal:      Rp 375.000   │ ← Summary
│  Berat Total:       750 g    │
│  Ongkos Kirim:  Rp  25.000   │
│  ─────────────────────────    │
│  TOTAL BAYAR:   Rp 400.000   │ ← Bold, primary color
├───────────────────────────────┤
│  [Nama Lengkap            ]  │ ← Form fields
│  [No. WhatsApp             ] │
│  [Pilih Provinsi          ▼] │
│  [Pilih Kota/Kabupaten    ▼] │
│  [JNE                     ▼] │
│  [Alamat Lengkap           ] │
│                               │
│  ┌─────────────────────────┐  │
│  │  📱 PESAN VIA WHATSAPP  │  │ ← CTA Button
│  └─────────────────────────┘  │
└───────────────────────────────┘
```

**Spesifikasi:**
- Position: `sticky`, top: 88px (below header)
- Max-height: `calc(100vh - 96px)`, overflow-y: auto
- Width: ~350px (1 kolom grid)
- Qty stepper: inline buttons 32x32px, border 1px
- Delete button: icon trash, color danger, hover opacity
- CTA button: bg-primary, font-bold, py 14px, shadow-md

### 3.4 Cart Bottom Drawer (Mobile < 1024px)

```
┌──────────────────────────────────┐
│             ━━━━━                │ ← Drag handle (40x4px, rounded)
│                                  │
│  Keranjang Belanja (3)      [✕]  │ ← Header + close button
├──────────────────────────────────┤
│                                  │
│  (Same layout as sidebar,        │
│   scrollable content area)       │
│                                  │
│  ┌────────────────────────────┐  │
│  │   📱 PESAN VIA WHATSAPP    │  │ ← Fixed bottom CTA
│  └────────────────────────────┘  │
└──────────────────────────────────┘
```

**Spesifikasi:**
- Position: `fixed`, bottom: 0, left: 0, right: 0
- Max-height: 85vh
- Background: `var(--color-surface)`
- Border-radius: `var(--radius-xl)` top corners only
- Shadow: `var(--shadow-xl)` ke atas
- Backdrop: `rgba(0, 0, 0, 0.5)`, click-to-dismiss
- Animasi open: `transform: translateY(100%) → translateY(0)`, 300ms ease
- Animasi close: `transform: translateY(0) → translateY(100%)`, 250ms ease
- Drag handle: 40x4px centered, bg slate-300, rounded

### 3.5 Toast Notification

```
                    ┌──────────────────────────────────┐
                    │ ✅ Berhasil ditambahkan!          │
                    │    Kaos Premium x1                │
                    └──────────────────────────────────┘
                          ↑ Slide in from top-right
                          Auto dismiss 3 seconds
```

**Tipe Toast:**

| Tipe | Icon | Border-left Color |
|------|------|-------------------|
| Success | ✅ | `var(--color-primary)` (green) |
| Error | ❌ | `var(--color-danger)` (red) |
| Warning | ⚠️ | `var(--color-accent)` (amber) |
| Info | ℹ️ | `--color-info` (blue) |

**Spesifikasi:**
- Position: fixed, top: 80px, right: 16px
- Width: max 360px
- Padding: 12px 16px
- Background: white, border-left 4px solid [type color]
- Shadow: `var(--shadow-lg)`
- Border-radius: `var(--radius-md)`
- Animasi masuk: slideInRight 300ms
- Animasi keluar: fadeOut 200ms
- Auto-dismiss: 3000ms
- Stack: multiple toasts stack ke bawah (gap 8px)
- Z-index: 100

### 3.6 Custom Modal Dialog

```
     ┌─────────────────────────────────┐
     │                                 │
     │   ⚠️ Berat Melebihi Batas       │
     │                                 │
     │   Total berat keranjang:        │
     │   31.200 gram (31.2 kg)         │
     │                                 │
     │   Batas maksimal pengiriman:    │
     │   30.000 gram (30 kg)           │
     │                                 │
     │   Kurangi jumlah produk untuk   │
     │   melanjutkan checkout.         │
     │                                 │
     │           ┌──────────┐          │
     │           │  Mengerti │          │
     │           └──────────┘          │
     │                                 │
     └─────────────────────────────────┘
```

**Spesifikasi:**
- Centered secara horizontal dan vertikal
- Width: max 420px, min 300px
- Padding: 24px
- Background: white
- Border-radius: `var(--radius-xl)`
- Shadow: `var(--shadow-xl)`
- Backdrop: `rgba(0, 0, 0, 0.6)` dengan `backdrop-filter: blur(4px)`
- Animasi open: scale(0.9, 1) + fade 250ms
- Z-index: 200
- Focus trap: Tab navigation terkunci di dalam modal

### 3.7 Quantity Stepper

```
┌───┬───────┬───┐
│ - │   2   │ + │
└───┴───────┴───┘
```

**Spesifikasi:**
- Button size: 32x32px
- Font: 14px, bold
- Border: 1px solid `var(--color-border)`
- Minus: border-radius left
- Plus: border-radius right
- Number: text-align center, width 40px, no spin buttons
- Minus disabled (opacity 0.5) jika qty = 1
- Click animation: active scale(0.9)

### 3.8 Loading Skeleton

```
Product Card Skeleton:
┌─────────────────────────────┐
│  ████████████████████████   │ ← pulse animation
│  ████████████████████████   │
│  ████████████████████████   │
│  ██████████████████         │
│  ████████                   │
│  ████████████████████████   │
└─────────────────────────────┘

Dropdown Loading:
┌──────────────────────────────┐
│  Loading Kota...          ▼  │ ← disabled, italic, pulse
└──────────────────────────────┘
```

**Spesifikasi:**
- Background: linear-gradient shimmer effect
- Animation: pulse (opacity 0.4 → 1), 1.5s infinite
- Border-radius: match parent element

### 3.9 Halaman Detail Produk (v1.2.0)

```
┌──────────────────────────────────────────────────┐
│  🔙 Kembali ke Toko                              │
├──────────────────────────────────────────────────┤
│                                                  │
│         ┌──────────────────────────────┐         │
│         │                              │         │
│         │        Product Image         │         │
│         │                              │         │
│         └──────────────────────────────┘         │
│                                                  │
│  Nama Produk Premium Bold                        │
│                                                  │
│  Rp 250.000             Weight: 350g             │
│                                                  │
│  Pilihan Ukuran:                                 │
│  ┌────────────────────────────────────────────┐  │
│  │ [ S / M / L / XL ]                         │  │
│  └────────────────────────────────────────────┘  │
│                                                  │
│  Deskripsi Produk:                               │
│  Bahan katun premium 100% combed cotton, sangat  │
│  adem dan nyaman untuk penggunaan sehari-hari.   │
│                                                  │
│  Jumlah:                                         │
│  ┌───┬───┬───┐    ┌───────────────────────────┐  │
│  │ - │ 1 │ + │    │ Tambah Keranjang          │  │
│  └───┴───┴───┘    └───────────────────────────┘  │
└──────────────────────────────────────────────────┘
```

**Spesifikasi:**
- **Layout**: Grid 2 kolom di desktop (kiri gambar, kanan detail), 1 kolom di mobile.
- **Header**: Tombol kembali dengan icon back, styling inline clean, font Barlow Condensed uppercase.
- **Varian**: Render dropdown `<select>` minimalis yang hanya muncul bila terdapat tag `.p-variants` di postingan.
- **Kuantitas & CTA**: Flex container horizontal, tombol tambah keranjang menonjol dengan warna `--color-primary` (hitam Noir).

### 3.10 Sticky Mobile Checkout (v1.2.0)

```
Mobile View (Form active):
┌──────────────────────────────────┐
│  Nama: [ Input Nama ]            │
│  Alamat: [ Input Alamat ]        │
│                                  │
│  (Scrollable checkout form area) │
├──────────────────────────────────┤
│  [ PESAN SEKARANG VIA WHATSAPP ] │ ← Sticky pinned bottom
└──────────────────────────────────┘
```

**Spesifikasi:**
- **Position**: `fixed` di bagian bawah layar mobile (viewport < 768px).
- **Z-Index**: 90 (menimpa konten form tapi di bawah modal dialog).
- **Behavior**: Otomatis melayang nempel di bawah viewport saat form pengisian checkout diaktifkan / drawer terbuka.

### 3.11 Navigasi Filter Kategori (v1.2.0)

```
┌────────────────────────────────────────────────────────┐
│  Kategori:  [ SEMUA ]  [ KAOS ]  [ SWEATER ]  [ TOPI ]  │
└────────────────────────────────────────────────────────┘
```

**Spesifikasi:**
- **Visual**: Horizontal scrolling container (touch swipe friendly) di mobile, flex row di desktop.
- **Style**: Pill button dengan border minimalis, teks uppercase Barlow Condensed 11px, letter-spacing 0.1em.
- **Active state**: Background Noir (`var(--color-primary)`) dengan teks putih (`var(--color-surface)`), pill lainnya ber-border abu-abu tipis.

---

## 4. Micro-Animations

| # | Elemen | Trigger | Animasi | Duration | Easing |
|---|--------|---------|---------|----------|--------|
| 1 | Product Card | Hover | translateY(-4px) + shadow-lg | 300ms | ease |
| 2 | Add to Cart btn | Click | scale(0.97) → scale(1) | 200ms | ease-out |
| 3 | Cart badge | Item added | scale(1.3) → scale(1) bounce | 400ms | spring |
| 4 | Toast | Appear | translateX(120%) → translateX(0) | 300ms | ease-out |
| 5 | Toast | Auto-dismiss | opacity(1) → opacity(0) | 200ms | ease-in |
| 6 | Cart Drawer | Open | translateY(100%) → translateY(0) | 300ms | ease |
| 7 | Cart Drawer | Close | translateY(0) → translateY(100%) | 250ms | ease-in |
| 8 | Modal | Open | scale(0.9) → scale(1) + fade | 250ms | ease-out |
| 9 | Modal Backdrop | Open | opacity(0) → opacity(1) | 200ms | ease |
| 10 | Skeleton | Loading | opacity(0.4) ↔ opacity(1) | 1500ms | ease loop |
| 11 | Shipping cost | Updated | color flash (highlight) | 500ms | ease |
| 12 | Qty stepper btn | Click | scale(0.9) → scale(1) | 150ms | ease-out |
| 13 | Remove item | Click | slideLeft + fadeOut | 300ms | ease |

---

## 5. Aksesibilitas (A11Y)

| Aspek | Implementasi |
|-------|-------------|
| **Semantic HTML** | `<header>`, `<main>`, `<nav>`, `<article>`, `<aside>`, `<footer>` |
| **ARIA Labels** | Semua button dan interactive elements memiliki `aria-label` |
| **Focus Styles** | Outline visible 2px pada keyboard focus (`:focus-visible`) |
| **Focus Trap** | Modal dan drawer trap focus saat terbuka |
| **Roles** | `role="dialog"` pada modal, `role="alert"` pada toast |
| **Contrast** | Minimum ratio 4.5:1 untuk semua teks |
| **Form Labels** | Setiap input memiliki `<label>` atau `aria-label` |
| **Image Alt** | Semua gambar produk memiliki `alt` text |
| **Keyboard** | Navigasi penuh tanpa mouse (Tab, Enter, Escape) |
| **Screen Reader** | Live region untuk update cart count & toast |

---

## 6. Empty & Error States

### Keranjang Kosong (v1.2.0)
```
┌───────────────────────────────┐
│                               │
│        🛒                     │
│                               │
│   Keranjang Anda masih        │
│   kosong                      │
│                               │
│   Jelajahi produk kami dan    │
│   temukan yang Anda suka!     │
│                               │
│   ┌─────────────────────┐     │
│   │ Lihat Produk        │     │
│   └─────────────────────┘     │
│                               │
└───────────────────────────────┘
```

**Spesifikasi:**
- **Deteksi State**: Terpicu otomatis jika jumlah item di cart = 0.
- **Visibilitas Form**: Menyembunyikan form detail pembeli, pemilihan kurir, rincian biaya, dan tombol checkout secara keseluruhan.
- **Tindakan**: Menyediakan tombol CTA "Lihat Produk" yang menutup drawer keranjang dan mengembalikan fokus pembeli ke halaman katalog utama.

### Gagal Memuat Ongkir
```
┌───────────────────────────────┐
│  Ongkos Kirim:                │
│  ⚠️ Gagal memuat data ongkir  │
│  [Coba Lagi]                  │
└───────────────────────────────┘
```

### Tidak Ada Produk
```
┌───────────────────────────────────┐
│                                   │
│   📦 Belum ada produk             │
│                                   │
│   Merchant belum menambahkan      │
│   produk ke toko ini.             │
│                                   │
└───────────────────────────────────┘
```
