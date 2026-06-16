# Roadmap Pengembangan — Tema Toko Online Blogger

## Timeline Overview

```mermaid
gantt
    title Development Roadmap (5 Hari Kerja)
    dateFormat  YYYY-MM-DD
    axisFormat  %d %b

    section Phase 1: Backend
    GAS Proxy Refaktor        :p1, 2026-06-16, 1d

    section Phase 2: Theme
    XML Structure + CSS       :p2, after p1, 1d

    section Phase 3: Cart
    Cart Engine + Parser      :p3, after p2, 1d

    section Phase 4: Shipping
    Ongkir Integration        :p4, after p3, 0.5d

    section Phase 5: Checkout
    WhatsApp Gateway          :p5, after p4, 0.5d

    section Phase 6: Polish
    Build + Testing + Docs    :p6, after p5, 1d
```

---

## Phase 1: Backend GAS Proxy (Hari 1)

**Deliverable:** `backend/gas-proxy.js` — Production-ready GAS backend

| # | Task | Est. |
|---|------|------|
| 1.1 | Refaktor `code.js` → `gas-proxy.js` dengan ScriptProperties | 30m |
| 1.2 | Implementasi CacheService untuk provinces (6h TTL) | 30m |
| 1.3 | Implementasi CacheService untuk cities (6h TTL) | 30m |
| 1.4 | Input validation (provinceId, weight, courier whitelist) | 45m |
| 1.5 | Standardisasi error response format | 30m |
| 1.6 | Testing semua 3 endpoint via URL manual | 30m |

**Acceptance Criteria:**
- ✅ API key tersimpan di ScriptProperties
- ✅ Data provinsi di-cache 6 jam
- ✅ Data kota di-cache 6 jam per provinsi
- ✅ Parameter weight divalidasi (integer, 1-30000)
- ✅ Response format konsisten `{ success, data/error }`

---

## Phase 2: Frontend Theme + CSS (Hari 2)

**Deliverable:** `frontend/theme.xml` + `frontend/css/style.css`

| # | Task | Est. |
|---|------|------|
| 2.1 | Setup XML Blogger v2 skeleton dengan semantic HTML5 | 1h |
| 2.2 | Design system CSS variables + base styles | 1h |
| 2.3 | Header navigation (sticky, cart icon, search) | 45m |
| 2.4 | Product card grid (responsive 1/2/3 cols) | 1h |
| 2.5 | Cart sidebar (desktop) | 1h |
| 2.6 | Cart bottom drawer (mobile) | 1.5h |
| 2.7 | Toast notification system | 45m |
| 2.8 | Custom modal component | 45m |
| 2.9 | Loading skeleton styles | 30m |
| 2.10 | Micro-animations & transitions | 30m |

**Acceptance Criteria:**
- ✅ Responsif di mobile (360px), tablet (768px), desktop (1024px+)
- ✅ Cart drawer berfungsi di mobile
- ✅ Toast muncul saat add to cart
- ✅ Desain premium, modern, dan polished
- ✅ Tidak ada konflik CSS Blogger skin vs custom styles

---

## Phase 3: Cart Engine + Parser (Hari 3)

**Deliverable:** `frontend/js/cart.js` + `frontend/js/parser.js` + `frontend/js/ui.js`

| # | Task | Est. |
|---|------|------|
| 3.1 | Product metadata parser (price + weight extraction) | 45m |
| 3.2 | Cart CRUD (add, remove, updateQty, clear) | 1h |
| 3.3 | Event-driven state management (custom events) | 1h |
| 3.4 | Cart UI renderer (items list, qty stepper +/-) | 1.5h |
| 3.5 | Summary calculator (subtotal, weight, total) | 30m |
| 3.6 | localStorage sync (save/load) | 30m |
| 3.7 | XSS prevention (textContent, sanitize) | 30m |
| 3.8 | Cart persistence test (refresh page) | 15m |

**Acceptance Criteria:**
- ✅ Add item: qty increment jika sudah ada, bukan duplikat
- ✅ Qty stepper: +/- buttons, min 1, auto-remove jika 0
- ✅ Remove item: by ID (bukan by index)
- ✅ Refresh page: cart tetap tersimpan
- ✅ Tidak ada infinite loop
- ✅ XSS safe rendering

---

## Phase 4: Shipping Integration (Hari 4 — AM)

**Deliverable:** `frontend/js/shipping.js`

| # | Task | Est. |
|---|------|------|
| 4.1 | Province dropdown fetcher + sessionStorage cache | 45m |
| 4.2 | City dropdown fetcher (cascading from province) | 45m |
| 4.3 | Cost calculator + multiple service display | 1h |
| 4.4 | Weight validation (min 100g, max 30kg modal) | 30m |
| 4.5 | Loading states (skeleton, disabled dropdown) | 30m |
| 4.6 | Error handling (retry, fallback message) | 30m |

**Acceptance Criteria:**
- ✅ Province → City cascading dropdown berfungsi
- ✅ Multiple layanan kurir ditampilkan (REG, OKE, YES)
- ✅ Berat > 30kg → modal warning
- ✅ Loading state visible saat fetch
- ✅ Graceful error handling (bukan crash)

---

## Phase 5: WhatsApp Checkout (Hari 4 — PM)

**Deliverable:** `frontend/js/checkout.js`

| # | Task | Est. |
|---|------|------|
| 5.1 | Form validation (semua field wajib) | 30m |
| 5.2 | Phone number auto-format (08xx → 628xx) | 15m |
| 5.3 | Order text template generator (emoji + formatting) | 45m |
| 5.4 | Post-checkout flow (clear cart, success modal, redirect) | 30m |
| 5.5 | End-to-end test (form → WhatsApp) | 30m |

**Acceptance Criteria:**
- ✅ Form tidak bisa di-submit jika ada field kosong
- ✅ Nomor HP diformat ke internasional
- ✅ Pesan WhatsApp rapi dan terbaca
- ✅ Cart di-clear setelah checkout
- ✅ Redirect ke WhatsApp berfungsi

---

## Phase 6: Build, Polish, & Documentation (Hari 5)

**Deliverable:** Final `theme.xml` (bundled), `preview/index.html`, `README.md`

| # | Task | Est. |
|---|------|------|
| 6.1 | Bundle semua CSS + JS inline ke theme.xml | 1h |
| 6.2 | Buat local preview (standalone HTML dengan mock data) | 1.5h |
| 6.3 | Lighthouse audit (accessibility, SEO) | 30m |
| 6.4 | Cross-browser testing (Chrome, Firefox, Safari) | 1h |
| 6.5 | Tulis README.md (panduan instalasi lengkap) | 1h |
| 6.6 | Screenshot preview untuk dokumentasi | 30m |
| 6.7 | Final QA checklist | 30m |

---

## Risk Register

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| RajaOngkir API down/limit | Medium | High | GAS caching 6h, graceful error message |
| Blogger XML parser rejection | Low | High | Validate XML syntax before deploy |
| Tailwind CDN blocked | Low | Medium | Fallback ke Vanilla CSS, CDN minified backup |
| localStorage disabled | Low | Medium | Feature detection + warning message |
| WhatsApp URL too long | Low | Low | Truncate produk jika > 20 items |

## Dependency Map

```mermaid
flowchart LR
    P1["Phase 1<br/>GAS Backend"] --> P4["Phase 4<br/>Shipping"]
    P2["Phase 2<br/>Theme + CSS"] --> P3["Phase 3<br/>Cart + Parser"]
    P3 --> P4
    P4 --> P5["Phase 5<br/>Checkout"]
    P2 --> P6["Phase 6<br/>Build & Polish"]
    P5 --> P6
    
    style P1 fill:#3b82f6,color:#fff
    style P2 fill:#8b5cf6,color:#fff
    style P3 fill:#f59e0b,color:#000
    style P4 fill:#ef4444,color:#fff
    style P5 fill:#22c55e,color:#fff
    style P6 fill:#06b6d4,color:#fff
```

> **Phase 1 dan Phase 2 bisa dikerjakan secara paralel** karena tidak ada dependensi langsung.
