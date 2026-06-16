# ADR-001: Keputusan Arsitektur — Strategi Integrasi Cek Ongkir
# Tema Toko Online Blogger

**Status:** DITETAPKAN  
**Tanggal:** 15 Juni 2026  
**Penulis:** Tim Pengembang  

---

## 1. Konteks & Pertanyaan

Pengguna ingin mengintegrasikan cek ongkir **langsung ke API masing-masing ekspedisi** (JNE, TIKI, J&T, SiCepat, dll.) tanpa melewati pihak ketiga seperti RajaOngkir.

---

## 2. Temuan Riset: Fakta Industri Logistik Indonesia

> [!IMPORTANT]
> **Tidak ada satu pun ekspedisi besar Indonesia yang menyediakan API publik terbuka.**

Berikut hasil riset mendalam per ekspedisi:

| Ekspedisi | API Publik? | Akses | Catatan |
|-----------|------------|-------|---------|
| **JNE** | ❌ Tidak | Mitra bisnis resmi saja | Credential diberikan via email setelah MoU. Endpoint di `shipping.jne.co.id` tapi terlindungi auth |
| **TIKI** | ❌ Tidak | Pelanggan korporat saja | Tidak ada developer portal publik sama sekali |
| **J&T Express** | ❌ Tidak | Mitra resmi via `developer.jet.co.id` | Ada portal tapi butuh kontrak bisnis & sandbox terbatas |
| **SiCepat** | ❌ Tidak | Mitra bisnis volume tinggi | Butuh onboarding formal via tim sales |
| **Anteraja** | ❌ Tidak | Korporat saja | Tidak ada jalur developer individual |
| **POS Indonesia** | ❌ Tidak | Mitra resmi | Tidak ada dokumentasi publik |

### Mengapa Tidak Ada API Publik?

Alasan bisnis dan teknis yang mendasari kebijakan ini:

1. **Data tarif bersifat dinamis & kontraktual** — Harga per merchant bisa berbeda tergantung volume kiriman dan perjanjian bisnis
2. **Keamanan sistem** — Mencegah scraping dan penyalahgunaan server internal
3. **Komitmen volume** — API akses diikat dengan kontrak pengiriman minimum
4. **Revenue protection** — Ekspedisi ingin kontrol atas siapa yang mengakses pricing mereka

---

## 3. Alternatif yang Dievaluasi

### Opsi A: Scraping Website Ekspedisi ❌
- **Cara:** Parse HTML form cek ongkir dari website masing-masing ekspedisi
- **Masalah:**
  - Ilegal / melanggar ToS semua ekspedisi
  - Tidak stabil (website berubah = scraper rusak)
  - Rate limiting dan CAPTCHA
  - Bisa di-blacklist IP GAS
- **Verdict:** DITOLAK

### Opsi B: API Resmi Langsung Per Ekspedisi ❌
- **Cara:** Daftar sebagai mitra bisnis ke setiap ekspedisi
- **Masalah:**
  - Proses birokrasi panjang (MoU, verifikasi perusahaan)
  - Setiap ekspedisi butuh API key terpisah
  - Tidak cocok untuk seller UMKM individual
  - Bisa ada minimum volume commit
- **Verdict:** TIDAK PRAKTIS untuk target user (UKM/solo entrepreneur)

### Opsi C: RajaOngkir (Agregator Lama) ✅ (Sebelumnya)
- **Cara:** Via Google Apps Script proxy
- **Pro:** Mudah, 3 kurir (JNE, POS, TIKI), free 150 req/hari
- **Kontra:** Hanya 3 kurir, kuota terbatas, ketergantungan pihak ketiga
- **Verdict:** LAYAK tapi pengguna ingin lebih banyak kurir

### Opsi D: Agregator Modern (Biteship/Komerce/BinderByte) ✅ DIREKOMENDASIKAN
- **Cara:** Gunakan agregator yang sudah punya kemitraan resmi dengan semua ekspedisi
- **Pro:**
  - **15+ kurir** (JNE, J&T, SiCepat, TIKI, Anteraja, Ninja, dll.)
  - **API key gratis** tanpa kontrak bisnis
  - Data akurat karena langsung dari sistem ekspedisi
  - Sandbox untuk testing
  - Dokumentasi developer yang lengkap
- **Kontra:** Masih melewati "pihak ketiga" — tapi ini bukan opsi, ini realita industri
- **Verdict:** TERPILIH

### Opsi E: Tabel Ongkir Statis (Hardcoded) 🤔
- **Cara:** Embed tabel harga statis dari website ekspedisi
- **Pro:** Tidak butuh API, tidak bisa down
- **Kontra:** Data bisa kadaluarsa, tidak akurat per kota, tidak skalabel
- **Verdict:** FALLBACK jika semua API gagal

---

## 4. Keputusan: Agregator Multi-Kurir

Karena **tidak ada cara legal dan praktis untuk terhubung langsung ke API masing-masing ekspedisi** tanpa kemitraan bisnis formal, keputusan terbaik adalah:

> **Mengganti RajaOngkir dengan agregator yang lebih modern dan mendukung lebih banyak kurir, sambil mempertahankan arsitektur GAS proxy.**

### Kandidat Agregator Pengganti

| Agregator | Kurir | Free Tier | Cek Ongkir/req | Keunggulan |
|-----------|-------|-----------|----------------|------------|
| **Komerce (RajaOngkir v2)** | 30+ | ✅ Ya | Gratis | API RajaOngkir terbaru, lebih banyak kurir |
| **Biteship** | 20+ | ✅ Sandbox | ~Rp 5/req | Dokumentasi terbaik, data real-time |
| **BinderByte** | 20+ | ✅ Gratis (terbatas) | Gratis (kuota) | Free plan ada, mudah didapat API key |
| **Shipper.id** | 25+ | ❌ | Berbayar | Enterprise-level |

### **Rekomendasi Final: Komerce API (RajaOngkir yang diperbarui)**

Komerce adalah versi terbaru/rebranding dari RajaOngkir dengan:
- **30+ kurir** vs hanya 3 di Starter lama
- **API key gratis** dengan kuota lebih besar
- **Endpoint lebih modern** dan response JSON yang lebih bersih
- **Backward compatible** — arsitektur GAS proxy tidak perlu banyak perubahan

**Atau BinderByte** sebagai alternatif dengan free tier yang lebih longgar.

---

## 5. Konsekuensi Keputusan

### Yang Berubah
- Provider API: RajaOngkir Starter → **Komerce API** (atau BinderByte)
- Jumlah kurir: 3 → **30+** (JNE, J&T, SiCepat, TIKI, Anteraja, Ninja, Gosend, dll.)
- GAS endpoint URL berubah
- Response schema sedikit berbeda (perlu update parser)

### Yang Tidak Berubah
- Arsitektur GAS proxy tetap sama
- Frontend tidak berubah sama sekali
- Konsep caching, security, CartEngine — tidak berubah

---

## 6. Untuk Masa Depan

Jika skala bisnis merchant berkembang dan ingin API langsung per ekspedisi:
1. Daftar sebagai mitra JNE → dapatkan API key JNE
2. Daftar sebagai mitra J&T via `developer.jet.co.id`
3. Update GAS untuk memanggil API masing-masing secara paralel
4. Gabungkan semua response ke format yang sama

Ini memerlukan **GAS multiple async fetch** dan pengelolaan multiple API keys — kompleks tapi memungkinkan di iterasi mendatang.
