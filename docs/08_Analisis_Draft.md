# Analisis Kode Draft & Gap Analysis
# Tema Toko Online Blogger

**Versi:** 1.1.0  
**Tanggal:** 15 Juni 2026  

---

## 1. Ringkasan Temuan

| Kategori | Jumlah |
|----------|--------|
| 🔴 Bug Kritis | 3 |
| 🟡 Fitur Belum Ada (dari blueprint) | 10 |
| 🟠 Masalah Keamanan | 3 |
| 🔵 Kualitas Kode | 5 |

---

## 2. Analisis Per File

### 2.1 `gemini-code-1781162186789.js` — GAS Backend

**Fungsi:** Google Apps Script proxy ke Komerce API / BinderByte (agregator multi-kurir)

> **Catatan:** Draft awal ditujukan untuk RajaOngkir Starter (3 kurir). Berdasarkan ADR-001, provider diubah ke **Komerce API** (30+ kurir) atau **BinderByte** sebagai alternatif. Arsitektur GAS proxy tetap sama, hanya URL endpoint dan schema response yang berbeda.

#### ✅ Yang Sudah Benar
- Struktur 3 endpoint (`getProvinces`, `getCities`, `getCost`) sesuai blueprint
- `UrlFetchApp` untuk server-to-server communication
- `muteHttpExceptions: true` untuk graceful error handling
- POST method untuk endpoint `/cost`

#### 🔴 Bug #1: CORS Headers Tidak Berfungsi

```javascript
// ❌ DRAFT — Variable headers dibuat tapi TIDAK dipakai oleh ContentService
const headers = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET",
};
// ContentService.createTextOutput() TIDAK menerima custom headers
return ContentService.createTextOutput(JSON.stringify(data))
  .setMimeType(ContentService.MimeType.JSON);
```

**Fix:** Hapus semua custom CORS headers. GAS Web App deployed sebagai "Anyone" otomatis menangani CORS.

#### 🔴 Bug #2: API Key Hardcoded

```javascript
// ❌ Hardcoded — terlihat oleh siapa saja yang melihat source
const RAJAONGKIR_API_KEY = "PASTE_YOUR_RAJAONGKIR_API_KEY_HERE";
```

**Fix:** 
```javascript
// ✅ Gunakan PropertiesService
function getApiKey() {
  return PropertiesService.getScriptProperties().getProperty('RAJAONGKIR_KEY');
}
```

#### 🟡 Fitur yang Hilang
1. **Tidak ada caching** — setiap request menembak API langsung
2. **Tidak ada input validation** — parameter bisa dimanipulasi
3. **Tidak ada error response standar** — format tidak konsisten

---

### 2.2 `gemini-svg.svg` — Blogger XML Theme

**Fungsi:** Template XML Blogger dengan inline CSS dan JavaScript

#### ✅ Yang Sudah Benar
- Struktur XML Blogger v2 valid (`<b:section>`, `<b:widget>`, `<b:loop>`)
- Product metadata parser menggunakan `DOMParser`
- Cart CRUD dasar berfungsi (add, remove, save)
- Shipping engine 3-step (province → city → cost)
- WhatsApp checkout dengan pesan terformat

#### 🔴 Bug #3: Tailwind CSS CDN Salah

```html
<!-- ❌ SALAH — Ini bukan cara load Tailwind v3+ -->
<link href='https://cdn.tailwindcss.com' rel='stylesheet'/>

<!-- ✅ BENAR — Tailwind CDN menggunakan script tag -->
<script src="https://cdn.tailwindcss.com"></script>

<!-- ✅ ALTERNATIF — Gunakan Vanilla CSS saja (tanpa Tailwind) -->
```

#### 🔴 Bug #4: Infinite Loop

```javascript
// ❌ ALUR BERMASALAH:
// saveCart() → updateCartUI() → ... → calculateOngkir() → updateCartUI() → ∞

function saveCart() {
  localStorage.setItem('blogger_cart', JSON.stringify(cart));
  updateCartUI();      // ← ini trigger
  calculateOngkir();   // ← ini juga trigger
}

function calculateOngkir() {
  if(!cityId || cart.length === 0) {
    selectedShippingCost = 0;
    updateCartUI();    // ← LOOP BALIK ke saveCart scope!
    return;
  }
}
```

**Fix:** Pisahkan rendering dan kalkulasi. Gunakan custom events + debounce.

#### 🟡 Fitur yang Hilang (10 item)

| # | Fitur | Status di Draft | Blueprint Requirement |
|---|-------|----------------|----------------------|
| 1 | Quantity control (+/-) | ❌ Tidak ada | Ya — harus bisa ubah jumlah |
| 2 | Mobile cart drawer | ❌ Tidak ada | Ya — collapsible bottom drawer |
| 3 | Toast notification | ❌ Tidak ada | Ya — feedback saat add to cart |
| 4 | Loading skeleton | ❌ Tidak ada | Ya — saat loading kota |
| 5 | Weight validation 30kg | ❌ Tidak ada | Ya — warning modal |
| 6 | Custom modal (ganti alert) | ❌ alert() dipakai | Ya — modal kustom |
| 7 | Form validation | ❌ Minimal | Ya — semua field wajib |
| 8 | Multiple shipping options | ❌ Hanya ambil pertama | Ya — tampilkan semua layanan |
| 9 | Phone number format | ❌ Tidak ada | Ya — auto 08→62 |
| 10 | Premium design & animations | ❌ Skeleton dasar | Ya — hover, transitions, premium |

#### 🟠 Masalah Keamanan

**SEC-1: innerHTML XSS vulnerability**
```javascript
// ❌ RENTAN XSS
container.innerHTML += `<p class="font-semibold">${item.title}</p>`;
// Jika title = '<img src=x onerror="steal(cookie)">' → EKSEKUSI!
```

**SEC-2: Cart item remove by array index** — race condition bisa salah hapus

**SEC-3: Input alamat tidak di-sanitize** — bisa merusak URL WhatsApp

---

### 2.3 `gemini-code-1781162213546.html` — Product Metadata

**Status: ✅ Siap Digunakan — Tidak Perlu Perubahan**

```html
<div class="product-metadata">
  <span class="p-price" data-value="150000">Rp 150.000</span>
  <span class="p-weight" data-value="500">500 gram</span>
</div>
```

Format sederhana, efektif, dan sudah disembunyikan oleh CSS `display: none`.

---

### 2.4 `gemini-code-1781162166059.txt` — Folder Structure

**Status: ✅ Referensi Valid**

Struktur folder yang diusulkan masuk akal dan akan diadopsi dengan beberapa penambahan (docs/, preview/, assets/).

---

## 3. Prioritas Perbaikan

| # | Item | Severity | Effort | Phase Target |
|---|------|----------|--------|-------------|
| 1 | Fix Tailwind CDN / ganti Vanilla CSS | 🔴 Kritis | 15 min | Phase 2 |
| 2 | Fix infinite loop cart↔shipping | 🔴 Kritis | 1 jam | Phase 3 |
| 3 | API key ke ScriptProperties | 🔴 Kritis | 15 min | Phase 1 |
| 4 | XSS prevention (textContent) | 🟠 Security | 1 jam | Phase 3 |
| 5 | Tambah GAS caching | 🟡 Medium | 1 jam | Phase 1 |
| 6 | Tambah quantity control +/- | 🟡 Medium | 2 jam | Phase 3 |
| 7 | Mobile cart drawer | 🟡 Medium | 3 jam | Phase 2 |
| 8 | Toast notifications | 🟡 Medium | 1 jam | Phase 2 |
| 9 | Weight validation 30kg | 🟡 Medium | 1 jam | Phase 4 |
| 10 | Premium UI redesign | 🟡 Medium | 4 jam | Phase 2 |
| 11 | Form validation | 🟡 Medium | 1 jam | Phase 5 |
| 12 | Custom modal (ganti alert) | 🟡 Medium | 1 jam | Phase 2 |
| 13 | Multiple shipping options | 🟡 Medium | 1 jam | Phase 4 |
| 14 | Phone number auto-format | 🟢 Nice | 15 min | Phase 5 |

---

## 4. Kesimpulan

**Draft kode memiliki fondasi arsitektur yang benar** — pola proxy GAS, localStorage cart, dan WhatsApp checkout sudah tepat. Namun, implementasinya masih **mentah dan tidak production-ready** karena:

1. **3 bug kritis** yang harus diperbaiki sebelum deployment
2. **10 fitur yang hilang** dari spesifikasi blueprint
3. **3 celah keamanan** yang harus ditangani
4. **Desain visual terlalu basic** — tidak memenuhi standar premium

Semua masalah ini akan diselesaikan secara terstruktur melalui 6 phase development yang dijabarkan di dokumen `03_DevPlan.md`.
