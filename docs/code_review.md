# Analisis Kode Draft & Gap Analysis

## Ringkasan Temuan

| Kategori | Jumlah |
|----------|--------|
| 🔴 Bug Kritis | 3 |
| 🟡 Missing Features | 10 |
| 🟠 Security Issues | 3 |
| 🔵 Code Quality | 5 |

---

## 1. GAS Backend — `gemini-code-1781162186789.js`

### ✅ Yang Sudah Benar
- Struktur 3 endpoint (`getProvinces`, `getCities`, `getCost`) sesuai blueprint
- Penggunaan `UrlFetchApp` untuk server-to-server communication
- `muteHttpExceptions: true` untuk graceful error handling
- POST method untuk endpoint `/cost` (sesuai spesifikasi RajaOngkir)

### 🔴 Bug Kritis

**BUG-1: CORS Headers Tidak Berfungsi**
```javascript
// ❌ KODE DRAFT — Headers ini diabaikan oleh ContentService
const headers = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET",
};
return ContentService.createTextOutput(JSON.stringify(data))
  .setMimeType(ContentService.MimeType.JSON);
// Headers variable dibuat tapi TIDAK pernah dipakai oleh ContentService
```
**Fix:** Hapus semua custom CORS headers. GAS Web App (deployed sebagai "Anyone") otomatis menangani CORS.

**BUG-2: API Key Hardcoded**
```javascript
// ❌ Hardcoded — siapa saja yang melihat source bisa copy key
const RAJAONGKIR_API_KEY = "PASTE_YOUR_RAJAONGKIR_API_KEY_HERE";
```
**Fix:** Gunakan `PropertiesService.getScriptProperties().getProperty('RAJAONGKIR_API_KEY')`

### 🟡 Missing Features
1. **Tidak ada caching** — Setiap request provinsi/kota menembak API langsung. Solusi: `CacheService.getScriptCache()` dengan TTL 6 jam
2. **Tidak ada input validation** — `provinceId`, `destination`, `weight`, `courier` tidak divalidasi
3. **Tidak ada error response standardization** — Format error tidak konsisten

### Rekomendasi Refaktor

```javascript
// ✅ PERBAIKAN YANG DIREKOMENDASIKAN
function doGet(e) {
  const action = e.parameter.action;
  
  if (!action) return jsonResponse({ success: false, error: "Missing action" });
  
  switch(action) {
    case 'getProvinces': return getProvinces();
    case 'getCities': return getCities(e.parameter.provinceId);
    case 'getCost': return getCost(e.parameter);
    default: return jsonResponse({ success: false, error: "Invalid action" });
  }
}

function getApiKey() {
  return PropertiesService.getScriptProperties().getProperty('RAJAONGKIR_API_KEY');
}

function getProvinces() {
  const cache = CacheService.getScriptCache();
  const cached = cache.get('provinces');
  if (cached) return jsonResponse({ success: true, data: JSON.parse(cached), cached: true });
  
  // ... fetch and cache for 21600 seconds (6 hours)
}
```

---

## 2. Blogger XML Theme — `gemini-svg.svg`

### ✅ Yang Sudah Benar
- Struktur XML Blogger v2 valid (`<b:section>`, `<b:widget>`, `<b:loop>`)
- Product metadata parser menggunakan `DOMParser` (elegant approach)
- Cart logic dasar berfungsi (add, remove, save to localStorage)
- Shipping engine 3-step (province → city → cost)
- WhatsApp checkout dengan pesan terformat

### 🔴 Bug Kritis

**BUG-3: Tailwind CSS CDN Salah**
```html
<!-- ❌ SALAH — Ini bukan cara load Tailwind CSS v3+ -->
<link href='https://cdn.tailwindcss.com' rel='stylesheet'/>

<!-- ✅ BENAR — Tailwind CDN menggunakan script tag -->
<script src="https://cdn.tailwindcss.com"></script>
```

**BUG-4: Infinite Loop pada calculateOngkir ↔ updateCartUI**
```javascript
// ❌ FLOW BERMASALAH:
// saveCart() → updateCartUI() → ... 
// calculateOngkir() → updateCartUI() → calculateOngkir() → ∞

function saveCart() {
  localStorage.setItem('blogger_cart', JSON.stringify(cart));
  updateCartUI();      // ← ini memicu re-render
  calculateOngkir();   // ← ini seharusnya tidak perlu di sini
}

function calculateOngkir() {
  // ...
  if(!cityId || cart.length === 0) {
    selectedShippingCost = 0;
    updateCartUI();    // ← TRIGGER LOOP KEMBALI
    return;
  }
}
```
**Fix:** Pisahkan UI rendering dan shipping calculation. Gunakan event-driven approach.

### 🟡 Missing Features
1. **Tidak ada quantity control** — Hanya bisa hapus, tidak bisa +/- jumlah
2. **Tidak ada mobile cart drawer** — Cart selalu visible, tidak responsif
3. **Tidak ada toast notification** — User tidak tahu item berhasil ditambahkan
4. **Tidak ada loading skeleton** — Dropdown langsung kosong saat loading
5. **Tidak ada validasi berat 30kg** — Blueprint mengharuskan warning modal
6. **Tidak ada validasi form** — Input bisa kosong, phone number format tidak dicek
7. **`alert()` browser dipakai** — Blueprint melarang ini, harus custom modal
8. **Desain sangat basic** — Tidak ada gradient, animation, atau premium feel

### 🟠 Security Issues
1. **`innerHTML` untuk user data** — Rentan XSS jika product title mengandung script
   ```javascript
   // ❌ RENTAN XSS
   container.innerHTML += `<p class="font-semibold">${item.title}</p>`;
   // ✅ AMAN
   const p = document.createElement('p');
   p.textContent = item.title;
   ```
2. **Cart item remove by index** — Jika ada race condition, index bisa bergeser
3. **Tidak ada sanitasi input alamat** — Karakter khusus bisa merusak URL WhatsApp

---

## 3. Product Metadata — `gemini-code-1781162213546.html`

### ✅ Status: Siap Digunakan
Format sederhana dan efektif. Tidak perlu perubahan.

```html
<div class="product-metadata">
  <span class="p-price" data-value="150000">Rp 150.000</span>
  <span class="p-weight" data-value="500">500 gram</span>
</div>
```

**Catatan:** CSS `display: none` pada `.product-metadata` sudah diterapkan di `<b:skin>`, sehingga metadata tidak terlihat oleh pengunjung.

---

## 4. Prioritas Perbaikan

| # | Item | Severity | Effort | Phase |
|---|------|----------|--------|-------|
| 1 | Fix Tailwind CDN loading | 🔴 Kritis | 5 min | Phase 2 |
| 2 | Fix infinite loop | 🔴 Kritis | 1 jam | Phase 3 |
| 3 | Move API key to ScriptProperties | 🔴 Kritis | 15 min | Phase 1 |
| 4 | Add GAS caching | 🟡 Medium | 1 jam | Phase 1 |
| 5 | Add quantity control +/- | 🟡 Medium | 2 jam | Phase 3 |
| 6 | Mobile cart drawer | 🟡 Medium | 3 jam | Phase 2 |
| 7 | Toast notifications | 🟡 Medium | 1 jam | Phase 2 |
| 8 | Weight validation 30kg | 🟡 Medium | 1 jam | Phase 4 |
| 9 | XSS prevention | 🟠 Security | 1 jam | Phase 3 |
| 10 | Premium UI redesign | 🟡 Medium | 4 jam | Phase 2 |
| 11 | Form validation | 🟡 Medium | 1 jam | Phase 5 |
| 12 | Custom modal (ganti alert) | 🟡 Medium | 1 jam | Phase 2 |
