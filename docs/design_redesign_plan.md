# Rencana Desain Ulang — Tema Toko Online Blogger
# Premium E-Commerce Redesign menggunakan StitchMCP

**Status:** 📋 PERENCANAAN — Belum dieksekusi  
**Tanggal:** 16 Juni 2026  
**Referensi:** `docs/04_Desain_UI_UX.md`, Nike.com, Adidas.co.id

---

## 1. Ringkasan Hasil Riset

### 1.1 Temuan dari Adidas & Nike (Premium Brand E-Commerce)

Berdasarkan riset dari Adidas Indonesia, Nike Indonesia, dan analisis tren e-commerce premium 2025:

| Aspek | Adidas / Nike Style | Desain Saat Ini (BlogShop) |
|-------|--------------------|-----------------------------|
| **Hero Section** | Full-bleed cinematic imagery, bold editorial headline, dark overlay | Tidak ada hero section |
| **Color** | Hitam pekat + aksen tunggal (orange/white), high-contrast | Emerald hijau + background putih, kurang impactful |
| **Tipografi** | Ultra-bold headline, ALL CAPS, negatif letter-spacing | Inter regular, kurang berkarakter |
| **Product Cards** | Clean minimal card, product floating on white/light bg, border tipis | Card standar, shadow biasa |
| **CTA Buttons** | Hitam solid full-width atau outline minimal | Hijau solid, sudah cukup baik |
| **Layout** | Grid konsisten, sangat bersih, whitespace melimpah | Sudah cukup baik secara struktur |
| **Navigation** | Mega menu tersembunyi, sticky minimal, backdrop blur | Header sederhana |
| **Price Display** | Ukuran sedang, tidak dominan (bukan accent color) | Amber/kuning, terlalu mencolok |
| **Micro-animation** | Subtle hover zoom, image fade, smooth transitions | Minimal |

### 1.2 Prinsip Desain "Premium Brand" yang Harus Diadopsi

1. **"Less is Luxury"** — Kurangi elemen dekoratif, biarkan produk berbicara
2. **Typography-First** — Headline yang kuat menggantikan elemen grafis
3. **Cinematic Hero** — Full-bleed banner dengan lifestyle imagery dan copy yang kuat
4. **Dark Accents** — Gunakan hitam/gelap sebagai warna premium, bukan hijau terang
5. **Image Dominance** — Product image mengambil 70%+ area kartu
6. **Purposeful Animation** — Setiap animasi ada tujuannya, tidak berlebihan

---

## 2. Gap Analysis: Desain Saat Ini vs Target

### Yang Perlu Dipertahankan ✅
- Struktur layout 2-kolom (produk kiri, cart sidebar kanan) di desktop
- Fungsionalitas keranjang belanja
- Toast notification system
- Responsif mobile dengan bottom drawer

### Yang Perlu Diubah Total ❌
- Tidak ada hero section/banner — perlu ditambahkan
- Palet warna kurang premium (hijau terlalu "eco", kurang "luxury")
- Tipografi kurang berkarakter (perlu upgrade ke font premium + bolder)
- Product card image aspect ratio perlu diperbaiki
- Checkout form terlalu panjang, perlu dibuat lebih compact / multi-step feel
- Tidak ada kategori/filter navigasi
- Footer perlu upgrade ke level brand besar

---

## 3. Spesifikasi Design System Baru

### 3.1 Filosofi Desain: "Urban Minimalist Luxury"

> Desain toko online yang terasa **bold, modern, dan kepercayaan tinggi** — seperti melihat produk di showroom premium, bukan di bazaar online.

**Mood board:** Hitam matte + putih bersih + aksen hijau tua (bukan terang) + foto produk dominan

---

### 3.2 Palet Warna Baru

```
DESIGN SYSTEM — BlogShop Premium (Urban Minimalist Luxury)

● Primary (Action)    #111827  (Near Black / Gray-900)
● Primary Hover       #374151  (Gray-700)

● Accent (Brand)      #065F46  (Emerald-900 — Deep Teal)
● Accent Light        #D1FAE5  (Emerald-100)

● Background          #FAFAFA  (Near-White — Gray-50)
● Surface             #FFFFFF  (Pure White)
● Surface-Dark        #111827  (For hero, dark sections)

● Border              #E5E7EB  (Gray-200)
● Border-Dark         #374151  (Gray-700, dark sections)

● Text Primary        #111827  (Gray-900 — Almost Black)
● Text Secondary      #6B7280  (Gray-500)
● Text Muted          #9CA3AF  (Gray-400)
● Text Inverted       #FFFFFF  (White — on dark bg)

● Price/Highlight     #111827  (Sama dengan teks — clean, tidak pakai warna)
● Danger              #DC2626  (Red-600)
● Success/Discount    #059669  (Emerald-600)
```

**Alasan perubahan warna:**
- Warna primer berubah dari **hijau cerah → hitam/near-black**: meningkatkan kesan premium, authority, dan kepercayaan
- Hijau dipertahankan sebagai **aksen brand** (lebih gelap, emerald-900) bukan warna dominan
- Harga menggunakan warna teks biasa, bukan amber — ini standar Nike, Adidas, Uniqlo

---

### 3.3 Tipografi Baru

| Elemen | Font | Size | Weight | Transform |
|--------|------|------|--------|-----------|
| Hero Headline | Barlow Condensed | 64-96px | 900 | UPPERCASE |
| Section Title | Barlow Condensed | 32-48px | 700 | UPPERCASE |
| Product Name | Inter | 14-16px | 600 | Normal |
| Price | Inter | 16-18px | 700 | Normal |
| Body/Caption | Inter | 13-14px | 400 | Normal |
| Button | Inter | 13-14px | 700 | UPPERCASE |
| Label/Badge | Inter | 11px | 600 | UPPERCASE |

**Font pairing:**
- **Display/Headlines:** `Barlow Condensed` — condensed, impactful, sporty (seperti Adidas)
- **UI/Body:** `Inter` — clean, readable, modern

---

### 3.4 Shape & Spacing

```
Shape:
  --radius-none: 0px       ← Untuk hero, buttons (lebih tegas)
  --radius-sm: 2px         ← Badge, chips
  --radius-md: 4px         ← Cards, inputs (minimal, modern)
  --radius-lg: 8px         ← Modal, drawer
  --radius-full: 9999px    ← Pills

Spacing:
  Container max: 1440px
  Gutter (desktop): 24px
  Gutter (mobile): 16px
  Section padding (Y): 80px desktop, 48px mobile
  Card gap: 1px (ultra-tight grid seperti Adidas catalog)
```

**Perubahan shape:** Radius dikurangi dari `radius-lg: 12px` → `radius-md: 4px` untuk kesan lebih tegas dan premium.

---

### 3.5 Elevasi & Depth

```
Filosofi: "Shadow-less by default, shadow on interaction"

Default: Border 1px #E5E7EB (bukan shadow) — clean, flat, modern
Hover:   translateY(-2px) + subtle shadow (0 4px 20px rgba(0,0,0,0.08))
Active:  scale(0.98), shadow dihapus
```

---

## 4. Screens yang Akan Dibuat di Stitch

### Overview: 5 Screen Utama

| # | Screen | Viewport | Prioritas |
|---|--------|----------|-----------|
| S1 | Hero / Homepage Section | Desktop 1280px | 🔴 Must |
| S2 | Product Listing Grid | Desktop 1280px | 🔴 Must |
| S3 | Cart Sidebar + Checkout Form | Desktop 1280px | 🔴 Must |
| S4 | Mobile Cart Bottom Drawer | Mobile 375px | 🟡 Should |
| S5 | UI Components & Empty States | Desktop 1280px | 🟢 Nice |

---

### Screen 1 — Hero / Homepage Section (Desktop)

**Elemen:**
- Sticky header: logo toko bold uppercase, nav minimal, cart icon + counter badge
- Hero section full-bleed dark background (`#111827`), 80vh height
  - Headline besar white condensed uppercase: `"KOLEKSI TERBARU 2025"`
  - Subheading kecil gray: tagline toko
  - CTA button: outline white `"LIHAT KOLEKSI"` (Nike-style)
- Section di bawah hero: label `"PRODUK UNGGULAN"` uppercase kecil + 4 product preview cards

**Stitch Prompt untuk Screen 1:**
```
Design a premium desktop e-commerce homepage for Indonesian online shop "URBANTOKO". 
Nike/Adidas inspired urban minimalist dark hero.

Header (sticky, full-width): 
- Black background (#111827), height 64px
- Left: white bold uppercase logo "URBANTOKO" in condensed font
- Center: nav links "Beranda | Produk | Tentang" in white 13px
- Right: cart icon (white, 24px) with red circular badge counter "3"

Hero Section (full-width, 80vh):
- Dark charcoal background (#111827)
- Large white bold condensed uppercase headline (72px) "KOLEKSI TERBARU 2025"
- Smaller subtext below (16px, gray #9CA3AF): "Temukan produk pilihan terbaik untuk gaya hidup aktif Anda"
- White outline button below: "LIHAT KOLEKSI" (uppercase, 13px, border 1.5px white, no fill, no radius)

Section below hero:
- White background
- Small uppercase label "PRODUK UNGGULAN" (11px, letter-spacing 2px, gray #6B7280)
- Row of 4 product cards (white bg, 1px #E5E7EB border, 4px radius):
  - 3:4 portrait image placeholder (light gray bg)
  - Product name 14px semibold black
  - Price 16px bold black (not colored)
  - "+" icon button (minimal)

Colors: Primary #111827, Accent #065F46, BG #FAFAFA, Surface #FFFFFF
Font: Barlow Condensed headlines, Inter UI
Device: Desktop 1280px wide
```

---

### Screen 2 — Product Listing Grid (Desktop)

**Elemen:**
- Same sticky header
- Breadcrumb + filter pills (horizontal: Semua | Kaos | Celana | Topi)
- Product grid 3 kolom, portrait cards (3:4 aspect ratio image)
- Mini cart summary panel (sticky right, 300px)

**Stitch Prompt untuk Screen 2:**
```
Design a premium desktop product listing page for "URBANTOKO" Indonesian online shop.
Style: Uniqlo/Adidas clean product catalog.

Header: Same as homepage (black sticky, white logo, cart badge "3")

Breadcrumb row: "Beranda > Semua Produk" (12px gray text, thin separator)

Filter bar (full width, white bg, bottom border):
- Horizontal pills: "SEMUA PRODUK | KAOS | CELANA | TOPI | AKSESORIS"
- Active pill: black bg white text, no radius
- Inactive pills: gray border, gray text
- Right side: "Urutkan:" dropdown select "Terbaru"

Main layout (2 columns, gap 32px):
Left column (flex 1): 3-column product grid (1px gap between cards):
  Each card (white bg, no border, no shadow by default):
  - Portrait image container (3:4 ratio, gray #F3F4F6 placeholder bg)
  - "NEW" text badge (11px, black, top-left overlay, uppercase)
  - Padding 12px below image
  - Product name (14px, semibold, 2-line clamp, black)
  - Price (16px, bold, black — NOT amber colored)
  - Weight (12px, gray #9CA3AF, "500 gram")
  - "TAMBAH +" button (full-width, black solid #111827, white text, uppercase, 0 radius, height 40px)
  - On hover: image zooms 1.03x, button becomes visible

Right column (300px sticky): mini cart summary panel
  - White card, 1px border, padding 20px
  - "KERANJANG" label uppercase + "(3)" count
  - Subtotal: Rp 125.000
  - Black button "LIHAT KERANJANG" (full-width)

Colors: #111827 primary, #FAFAFA background, #E5E7EB borders
Font: Barlow Condensed labels, Inter text
Device: Desktop 1280px
```

---

### Screen 3 — Cart + Checkout Sidebar (Desktop)

**Elemen:**
- Left: product grid (dimmed, blurred)
- Right: full cart sidebar 400px dengan form checkout inline minimal

**Stitch Prompt untuk Screen 3:**
```
Design a desktop cart + checkout sidebar for "URBANTOKO" (Nike/Adidas premium style).

Left side (background, dimmed 50% opacity): blurred product grid 3 columns

Right side (400px, white bg, left box-shadow): premium cart panel
  
  Header: "KERANJANG BELANJA" (16px bold uppercase black) | "(3 ITEM)" gray label | "×" close right
  
  Scrollable items area:
    Item row each: 
    - 64x64px square image thumbnail gray placeholder
    - Product name 14px semibold + price 14px bold (right-aligned)
    - Qty stepper row: small "−" button | qty number | small "+" button (all minimal 28px)
    - Trash icon (far right, gray, hover red)
    - 1px divider between items
  
  "RINGKASAN" section header label (uppercase 11px, gray)
    Subtotal: right-aligned 14px | Rp 125.000 bold
    Berat: right-aligned 12px gray | 1.500 gram
    Ongkir: right-aligned 14px teal #065F46 | Rp 15.000 (or "—" if not selected)
    Bold 1px divider
    TOTAL BAYAR row: 18px bold black left | 18px bold black right Rp 140.000
  
  "DATA PENGIRIMAN" section label (uppercase 11px, gray)
    Minimal input fields (border-bottom only, 1px #E5E7EB, no box border, padding 10px 0):
    - Nama Lengkap (text input)
    - No. WhatsApp (with 🇮🇩 flag prefix)
    - Provinsi (select dropdown)
    - Kota/Kabupaten (select dropdown)
    - Pilih Kurir dropdown
    - Pilih Layanan dropdown (shows after courier selected)
    - Alamat Lengkap (textarea 3 rows)
  
  Weight warning banner (shows if >30kg): amber #FEF3C7 bg, ⚠️ icon, warning text 12px
  
  CTA button (full-width, 52px height, black #111827, white text, 0 radius):
    "📱 PESAN VIA WHATSAPP" uppercase bold

Colors: #111827 primary, white surface, #E5E7EB border
Font: Inter all text
Device: Desktop 1280px
```

---

### Screen 4 — Mobile Cart Bottom Drawer (375px)

**Stitch Prompt untuk Screen 4:**
```
Design a mobile (375px) online shop view for "URBANTOKO" with an open cart bottom drawer.

Background (visible behind drawer, dimmed):
- Black header (40px): centered white "URBANTOKO" logo + cart icon right with "3" red badge
- 2-column product grid partially visible and dimmed

Bottom sheet cart drawer (open, 85vh, white bg, border-radius 16px top-left + top-right only):
  - Drag handle: 40x4px gray pill centered at top, 12px from top
  - Header row: "KERANJANG (3)" 16px bold uppercase black | "×" close button gray
  - Thin divider
  
  Scrollable content area:
    Cart items (3 items):
      Each: horizontal row — 52x52 square thumbnail | name (2-line) + price | [-][1][+] stepper
    
    Divider
    
    "PENGIRIMAN" label (11px uppercase gray, letter-spacing 2px)
    Grid 2 columns: Provinsi select | Kota select (each half-width)
    Full-width: Pilih Kurir select
    Full-width: REG — Rp 15.000 (2-3 hari) select (active green border)
    
    Divider
    
    "PEMESAN" label (11px uppercase gray)
    Full-width inputs: Nama | WhatsApp
    Full-width textarea: Alamat (2 rows)
  
  Fixed bottom bar (sticky, white bg, top border):
    Left: "TOTAL" (12px gray) + "Rp 140.000" (18px bold black)
    Right: "PESAN SEKARANG" black solid button (flex, uppercase, no radius, 44px height)

Colors: Black header, white drawer, teal #065F46 for active states
Font: Inter
Device: Mobile 375px
```

---

### Screen 5 — UI Components & Empty States (Desktop)

**Stitch Prompt untuk Screen 5:**
```
Design a UI component library showcase page for "URBANTOKO" premium e-commerce design system.
Layout: Clean grid of components on #FAFAFA background.

ROW 1 — TOAST NOTIFICATIONS (top-right styled):
  Success toast: white card 320px wide, left 4px solid teal #065F46 border, ✅ "Ditambahkan! Kaos Premium x1 telah masuk keranjang"
  Error toast: left 4px red border, ❌ "Gagal memuat data ongkir. Coba lagi."
  Warning toast: left 4px amber border, ⚠️ "Berat melebihi batas 30 kg"

ROW 2 — EMPTY STATES:
  Cart empty state (centered 320px card): large cart outline icon 48px gray, "Keranjang Masih Kosong" bold, "Tambahkan produk untuk mulai belanja", black full-width button "JELAJAHI PRODUK"
  No products state: box icon 48px gray, "Belum Ada Produk", "Merchant belum menambahkan produk"

ROW 3 — LOADING SKELETONS:
  3 product card skeletons: shimmer gray image placeholder 3:4, 2 gray lines (name), 1 gray line (price), 1 gray block (button)

ROW 4 — WEIGHT WARNING BANNER:
  Full-width banner amber #FEF3C7 background: ⚠️ icon + "Berat belanjaan (31.200 gram) melebihi batas pengiriman maksimal 30 kg. Kurangi item untuk melanjutkan." + red text "Atur Ulang" link

ROW 5 — BUTTONS:
  Black solid "TAMBAH +" | Black solid "PESAN VIA WHATSAPP" with 📱 | Black outline "LIHAT KOLEKSI" | Gray disabled "TAMBAH +" | Small black "BELI"

ROW 6 — INPUT STATES:
  Default (bottom border only gray) | Focus (bottom border teal glow) | Filled | Error (red border + "No. HP tidak valid" error msg)

ROW 7 — QTY STEPPER:
  Normal [−][2][+] | Min state [−][1][+] (minus muted gray) | inline in cart row context

Colors: System exact match to design system
Font: Inter body, Barlow Condensed labels
Device: Desktop 1280px
```

---

## 5. Urutan Eksekusi di StitchMCP

### Step 1: Buat Proyek Stitch Baru
- Title: `"BlogShop Premium — Urban Minimalist"`
- Device Type: `DESKTOP`

### Step 2: Buat Design System via create_design_system
Konfigurasi design system:
- Font primary (display): `Barlow Condensed` → pilih `BARLOW_CONDENSED` jika tersedia, fallback `INTER`
- Font body: `INTER`
- Primary color: `#111827`
- Corner roundness: `ROUND_FOUR` (minimal radius)
- Mode: LIGHT

### Step 3: Generate 5 Screens Berurutan
```
S1 (Hero Desktop) → S2 (PLP Desktop) → S3 (Cart Desktop) → S4 (Mobile) → S5 (Components)
```

### Step 4: Review & Iterasi
- Review screenshot setiap screen
- Gunakan edit_screens untuk perbaikan
- Bandingkan dengan referensi Adidas/Nike

---

## 6. Pertanyaan Konfirmasi untuk User

> [!IMPORTANT]
> **Mohon konfirmasi sebelum eksekusi:**
>
> 1. **Nama Toko** — Di mockup digunakan "URBANTOKO". Apakah ada nama toko spesifik yang ingin digunakan?
> 2. **Perubahan Warna** — Rencana mengganti primary dari hijau cerah (#059669) ke hitam/near-black (#111827), dengan hijau gelap sebagai aksen. Setuju?
> 3. **Shape/Radius** — Rencana mengurangi border-radius dari 12px → 4px (lebih tegas, modern). Setuju?
> 4. **Jumlah Screens** — Apakah 5 screens di atas cukup, atau ada tambahan?
> 5. **Device Priority** — Desktop atau Mobile yang lebih diprioritaskan detailnya?

---

## 7. Estimasi Waktu Eksekusi

| Step | Estimasi |
|------|----------|
| Buat proyek + design system | 5 menit |
| Generate Screen 1 | 3-5 menit |
| Generate Screen 2 | 3-5 menit |
| Generate Screen 3 | 3-5 menit |
| Generate Screen 4 | 3-5 menit |
| Generate Screen 5 | 3-5 menit |
| Review + edit iteratif | 10-20 menit |
| **Total** | **~45-60 menit** |
