# Rencana Keamanan (Security Plan)
# Tema Toko Online Blogger

**Versi:** 1.0.0  
**Tanggal:** 15 Juni 2026  

---

## 1. Ringkasan Ancaman & Postur Keamanan

Sistem ini memiliki profil keamanan **low-to-medium risk** karena:
- Tidak ada database backend (data produk di Blogger, cart di localStorage)
- Tidak ada sistem login/autentikasi
- Tidak ada pembayaran otomatis (manual transfer via WhatsApp)
- Tidak ada data sensitif pengguna yang disimpan server-side

Namun, ada beberapa vektor ancaman yang harus dimitigasi:

---

## 2. Matriks Ancaman & Mitigasi

### 2.1 API Key Exposure (KRITIS)

| Aspek | Detail |
|-------|--------|
| **Ancaman** | API Key RajaOngkir terekspos di client-side JavaScript |
| **Vektor** | Inspect Element → Network Tab → Request Headers |
| **Dampak** | Pencurian API key, penyalahgunaan kuota, tagihan berlebih (jika pro plan) |
| **Probabilitas** | Tinggi (jika tanpa proxy) |
| **Severity** | 🔴 KRITIS |

**Mitigasi:**
```
❌ SALAH — API Key langsung di frontend
   fetch('https://api.rajaongkir.com/starter/province', {
     headers: { 'key': 'YOUR_API_KEY' }  ← Terlihat di browser!
   })

✅ BENAR — API Key hanya di Google Apps Script (sisi server)
   // Frontend hanya memanggil GAS URL:
   fetch('https://script.google.com/macros/s/xxx/exec?action=getProvinces')
   
   // Di sisi GAS (server):
   function getApiKey() {
     return PropertiesService.getScriptProperties().getProperty('RAJAONGKIR_KEY');
   }
```

**Implementasi:**
- API Key disimpan di `PropertiesService.getScriptProperties()` pada Google Apps Script
- Frontend **tidak pernah** mengetahui atau mengirim API key
- GAS bertindak sebagai reverse proxy yang menginjeksi API key di sisi server

---

### 2.2 Cross-Site Scripting / XSS (KRITIS)

| Aspek | Detail |
|-------|--------|
| **Ancaman** | Injeksi script berbahaya melalui judul/deskripsi produk |
| **Vektor** | Product title atau description berisi `<script>` tag |
| **Dampak** | Cookie theft, session hijacking, defacement |
| **Probabilitas** | Medium (jika ada akses ke dashboard Blogger) |
| **Severity** | 🔴 KRITIS |

**Mitigasi:**

```javascript
// ❌ RENTAN XSS — innerHTML dengan data yang tidak di-sanitize
container.innerHTML += `<p>${item.title}</p>`;
// Jika item.title = '<img src=x onerror="alert(1)">' → EKSEKUSI!

// ✅ AMAN — textContent (escape otomatis)
const p = document.createElement('p');
p.textContent = item.title;  // Karakter HTML di-escape otomatis
container.appendChild(p);

// ✅ AMAN — Template literal dengan sanitizer
function sanitizeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;  // Return escaped string
}
container.innerHTML += `<p>${sanitizeHTML(item.title)}</p>`;
```

**Aturan Implementasi:**
1. **SELALU** gunakan `textContent` untuk data yang berasal dari user/post
2. **TIDAK PERNAH** gunakan `innerHTML` dengan data yang tidak di-sanitize
3. Gunakan `DOMParser` hanya untuk parsing metadata dari post body sendiri
4. Escape semua input sebelum memasukkan ke URL WhatsApp

---

### 2.3 Cross-Origin Resource Sharing / CORS (MEDIUM)

| Aspek | Detail |
|-------|--------|
| **Ancaman** | Browser memblokir request dari domain Blogger ke RajaOngkir |
| **Vektor** | CORS policy browser modern |
| **Dampak** | Kalkulasi ongkir gagal |
| **Probabilitas** | Tinggi (jika langsung ke RajaOngkir) |
| **Severity** | 🟡 MEDIUM |

**Mitigasi:**
- Google Apps Script Web App **otomatis** menangani CORS saat di-deploy dengan akses "Anyone"
- Tidak perlu menambahkan header CORS manual
- Draft kode sebelumnya memiliki CORS headers yang **tidak diperlukan** (dihapus)

---

### 2.4 API Abuse & Rate Limiting (MEDIUM)

| Aspek | Detail |
|-------|--------|
| **Ancaman** | Penyalahgunaan endpoint GAS untuk spam request ke RajaOngkir |
| **Vektor** | Bot/script mengirim request berlebihan ke GAS URL |
| **Dampak** | Kuota RajaOngkir habis, layanan terganggu |
| **Probabilitas** | Medium |
| **Severity** | 🟡 MEDIUM |

**Mitigasi:**
1. **Server-side Caching** — `CacheService.getScriptCache()` dengan TTL 6 jam untuk:
   - Data provinsi: cache key `provinces` (tidak berubah)
   - Data kota: cache key `cities_{provinceId}` (jarang berubah)
   - Mengurangi panggilan ke RajaOngkir 90%+

2. **Input Validation** — Validasi parameter di sisi GAS:
   ```javascript
   // Whitelist courier
   const VALID_COURIERS = ['jne', 'pos', 'tiki'];
   if (!VALID_COURIERS.includes(courier)) {
     return error("Invalid courier");
   }
   
   // Validate weight
   const w = parseInt(weight);
   if (isNaN(w) || w < 1 || w > 30000) {
     return error("Invalid weight (1-30000 gram)");
   }
   
   // Validate provinceId & cityId (must be positive integer)
   if (!/^\d+$/.test(provinceId)) {
     return error("Invalid province ID");
   }
   ```

3. **Google Apps Script Quota** — Batas bawaan GAS:
   - Free plan: 20.000 URL fetch/hari (lebih dari cukup untuk UKM)
   - Jika kuota habis, GAS otomatis menolak request

---

### 2.5 Manipulasi Harga via localStorage (LOW)

| Aspek | Detail |
|-------|--------|
| **Ancaman** | Pembeli memodifikasi harga produk di localStorage / DevTools |
| **Vektor** | Browser DevTools → Application → localStorage → Edit JSON |
| **Dampak** | Harga palsu di pesan WhatsApp |
| **Probabilitas** | Rendah (membutuhkan pengetahuan teknis) |
| **Severity** | 🟢 LOW |

**Mitigasi:**
- Ini adalah **risiko yang diterima** (accepted risk) pada arsitektur client-side
- Merchant **WAJIB** memverifikasi ulang harga dan total di WhatsApp chat sebelum memproses pesanan
- Pesan WhatsApp bersifat informatif, bukan kontrak pembelian
- Untuk level keamanan lebih tinggi, perlu upgrade ke backend stateful (out of scope MVP)

---

### 2.6 Injeksi URL WhatsApp (LOW)

| Aspek | Detail |
|-------|--------|
| **Ancaman** | Karakter khusus di input form merusak URL WhatsApp |
| **Vektor** | Input alamat berisi karakter `&`, `=`, `#` |
| **Dampak** | URL WhatsApp rusak, pesan tidak terkirim |
| **Probabilitas** | Medium |
| **Severity** | 🟢 LOW |

**Mitigasi:**
```javascript
// encodeURIComponent() menangani semua karakter khusus
const encodedText = encodeURIComponent(orderText);
window.open(`https://api.whatsapp.com/send?phone=${WA_NUMBER}&text=${encodedText}`);
// Semua &, =, #, spasi, dll di-encode otomatis
```

---

### 2.7 localStorage Availability (LOW)

| Aspek | Detail |
|-------|--------|
| **Ancaman** | localStorage dinonaktifkan atau penuh |
| **Vektor** | Private browsing mode, pengaturan browser |
| **Dampak** | Cart tidak bisa disimpan |
| **Probabilitas** | Rendah |
| **Severity** | 🟢 LOW |

**Mitigasi:**
```javascript
function isLocalStorageAvailable() {
  try {
    const test = '__test__';
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch (e) {
    return false;
  }
}

if (!isLocalStorageAvailable()) {
  showToast('Browser Anda tidak mendukung penyimpanan lokal. '
          + 'Keranjang tidak akan tersimpan saat halaman ditutup.', 'warning');
}
```

---

## 3. Ringkasan Security Checklist

| # | Item | Status | Prioritas |
|---|------|--------|-----------|
| 1 | API Key tersimpan di GAS ScriptProperties | ⬜ | 🔴 Kritis |
| 2 | Tidak ada API key di client-side code | ⬜ | 🔴 Kritis |
| 3 | Menggunakan `textContent` (bukan `innerHTML`) untuk user data | ⬜ | 🔴 Kritis |
| 4 | Input form di-escape sebelum masuk URL WhatsApp | ⬜ | 🟡 Medium |
| 5 | Parameter GAS divalidasi (courier whitelist, weight range, ID format) | ⬜ | 🟡 Medium |
| 6 | CacheService aktif untuk provinsi dan kota | ⬜ | 🟡 Medium |
| 7 | localStorage availability check | ⬜ | 🟢 Low |
| 8 | Dokumentasi: merchant wajib verifikasi harga di WA | ⬜ | 🟢 Low |

---

## 4. Rekomendasi Keamanan Masa Depan

Jika proyek berkembang ke fase berikutnya, pertimbangkan:

| Fitur | Keamanan yang Diperlukan |
|-------|-------------------------|
| Payment Gateway | PCI DSS compliance, HTTPS enforcement, token-based auth |
| User Accounts | Hashing password, session management, CSRF protection |
| Inventory Management | Server-side validation, database auth, rate limiting |
| Admin Dashboard | Authentication, authorization, audit logging |
