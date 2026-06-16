# Rencana Pengujian (Testing Matrix)
# Tema Toko Online Blogger

**Versi:** 1.0.0  
**Tanggal:** 15 Juni 2026  

---

## 1. Strategi Pengujian

Pengujian dilakukan secara **manual dan terstruktur** karena sifat proyek (Blogger XML template) tidak memungkinkan unit testing otomatis konvensional. Pengujian dibagi menjadi:

1. **Component Testing** — Pengujian per modul/fitur secara terisolasi
2. **Integration Testing** — Pengujian interaksi antar modul
3. **End-to-End Testing** — Pengujian alur pengguna penuh
4. **Cross-Browser Testing** — Kompatibilitas browser
5. **Performance Testing** — Lighthouse audit

---

## 2. Component Testing Matrix

### 2.1 Product Parser (`parser.js`)

| No | Skenario | Input | Expected Output | Status |
|----|----------|-------|-----------------|--------|
| P-01 | Post dengan metadata lengkap | `<div class="product-metadata"><span class="p-price" data-value="150000">Rp 150.000</span><span class="p-weight" data-value="500">500 gram</span></div>` | Harga "Rp 150.000" terender, data-price="150000", data-weight="500" | ⬜ |
| P-02 | Post tanpa metadata | Post tanpa `.product-metadata` | Tombol "Tambah Keranjang" tidak muncul atau disabled | ⬜ |
| P-03 | Post dengan harga saja (tanpa berat) | Hanya `.p-price` ada | Harga terender, berat default 0, weight warning | ⬜ |
| P-04 | Post dengan harga non-integer | `data-value="abc"` | Harga default 0, item tidak bisa ditambahkan | ⬜ |
| P-05 | Post dengan karakter HTML di judul | `<script>alert(1)</script>` di judul | Script TIDAK tereksekusi, judul terender sebagai teks biasa | ⬜ |

### 2.2 Shopping Cart (`cart.js`)

| No | Skenario | Aksi | Expected Output | Status |
|----|----------|------|-----------------|--------|
| C-01 | Tambah item baru | Klik "Tambah Keranjang" pada produk A | Item A muncul di keranjang, qty = 1, badge = 1 | ⬜ |
| C-02 | Tambah item yang sudah ada | Klik "Tambah Keranjang" pada produk A lagi | Qty item A = 2 (bukan item duplikat baru) | ⬜ |
| C-03 | Tambah multiple item | Tambah produk A, B, C | 3 item di keranjang, badge = 3 | ⬜ |
| C-04 | Increment qty | Klik tombol [+] pada item A | Qty bertambah 1, subtotal terupdate | ⬜ |
| C-05 | Decrement qty (qty > 1) | Klik tombol [-] pada item A (qty=2) | Qty berkurang jadi 1, subtotal terupdate | ⬜ |
| C-06 | Decrement qty (qty = 1) | Klik tombol [-] pada item A (qty=1) | Item dihapus dari keranjang | ⬜ |
| C-07 | Hapus item | Klik tombol hapus/trash | Item hilang dari keranjang, summary terupdate | ⬜ |
| C-08 | Subtotal calculation | 2x Produk A (Rp 100.000) + 1x Produk B (Rp 50.000) | Subtotal = Rp 250.000 | ⬜ |
| C-09 | Total berat calculation | 2x A (200g) + 1x B (500g) | Total berat = 900 g | ⬜ |
| C-10 | Persistence (refresh) | Refresh halaman browser | Keranjang tetap utuh (sama persis) | ⬜ |
| C-11 | Keranjang kosong | Hapus semua item | Tampilkan empty state "Keranjang kosong" | ⬜ |
| C-12 | Toast notification | Tambah item ke keranjang | Toast "Berhasil ditambahkan!" muncul, auto-dismiss 3 detik | ⬜ |

### 2.3 Shipping Engine (`shipping.js`)

| No | Skenario | Aksi | Expected Output | Status |
|----|----------|------|-----------------|--------|
| S-01 | Load provinsi | Page load | Dropdown provinsi terisi data (34 provinsi) | ⬜ |
| S-02 | Select provinsi → load kota | Pilih "Jawa Timur" | Dropdown kota terisi kota di Jawa Timur | ⬜ |
| S-03 | Loading state kota | Saat fetch kota berlangsung | Dropdown disabled, text "Loading Kota..." | ⬜ |
| S-04 | Ganti provinsi | Pilih provinsi berbeda | Dropdown kota di-reset dan dimuat ulang | ⬜ |
| S-05 | Hitung ongkir JNE | Pilih kota + kurir JNE | Tampilkan daftar layanan JNE + estimasi harga | ⬜ |
| S-06 | Hitung ongkir POS | Pilih kota + kurir POS | Tampilkan daftar layanan POS + estimasi harga | ⬜ |
| S-07 | Hitung ongkir TIKI | Pilih kota + kurir TIKI | Tampilkan daftar layanan TIKI + estimasi harga | ⬜ |
| S-08 | Berat total 0 gram | Keranjang kosong, coba hitung | Set minimal 100 gram atau tampilkan pesan | ⬜ |
| S-09 | Berat > 30.000 gram | Tambah item sampai > 30kg | Modal warning "Berat melebihi batas" | ⬜ |
| S-10 | API error (GAS down) | GAS tidak merespon | Tampilkan "Gagal memuat" + tombol "Coba Lagi" | ⬜ |
| S-11 | Cache test | Load provinsi 2x | Request ke-2 dari sessionStorage (lebih cepat) | ⬜ |

### 2.4 Checkout WhatsApp (`checkout.js`)

| No | Skenario | Aksi | Expected Output | Status |
|----|----------|------|-----------------|--------|
| W-01 | Submit dengan form lengkap | Isi semua field + klik submit | Redirect ke WhatsApp dengan pesan terformat | ⬜ |
| W-02 | Submit tanpa nama | Nama kosong | Validasi error, form tidak submit | ⬜ |
| W-03 | Submit tanpa nomor HP | HP kosong | Validasi error, form tidak submit | ⬜ |
| W-04 | Submit tanpa provinsi | Provinsi belum dipilih | Validasi error, form tidak submit | ⬜ |
| W-05 | Submit tanpa kota | Kota belum dipilih | Validasi error, form tidak submit | ⬜ |
| W-06 | Submit tanpa alamat | Alamat kosong | Validasi error, form tidak submit | ⬜ |
| W-07 | Submit keranjang kosong | Tidak ada item di cart | Tampilkan toast "Keranjang kosong" | ⬜ |
| W-08 | Format nomor HP | Input "08123456789" | Di-convert jadi "628123456789" di pesan WA | ⬜ |
| W-09 | Pesan WA lengkap | Submit dengan 2 item | Pesan berisi: nama, HP, alamat, daftar 2 item, subtotal, ongkir, total | ⬜ |
| W-10 | Post-checkout cleanup | Setelah submit sukses | Cart dikosongkan, UI di-reset | ⬜ |
| W-11 | Karakter khusus di alamat | Alamat berisi `& = # %` | URL WhatsApp valid (ter-encode) | ⬜ |

---

## 3. Integration Testing

| No | Skenario | Alur | Expected Output | Status |
|----|----------|------|-----------------|--------|
| I-01 | Full purchase flow | Tambah 2 item → isi form → pilih ongkir → checkout | Pesan WA lengkap dengan detail benar | ⬜ |
| I-02 | Cart + Shipping sync | Tambah item saat ongkir sudah dihitung | Ongkir ter-recalculate dengan berat baru | ⬜ |
| I-03 | Remove item + Shipping | Hapus item saat ongkir sudah dihitung | Ongkir ter-recalculate, total berkurang | ⬜ |
| I-04 | Multi-page navigation | Dari halaman utama → klik produk → kembali | Cart tetap utuh selama navigasi | ⬜ |
| I-05 | GAS proxy end-to-end | Frontend → GAS → RajaOngkir → response | Data provinsi/kota/ongkir tampil di UI | ⬜ |

---

## 4. End-to-End Testing Scenarios

### E2E-01: Skenario Pembelian Normal

```
1. Buka halaman toko
2. Pastikan produk-produk tampil dengan harga
3. Tambah "Kaos Premium" ke keranjang (1x)
4. Tambah "Topi Keren" ke keranjang (1x)
5. Tambah lagi "Kaos Premium" (seharusnya qty jadi 2)
6. Verifikasi: badge = 3, Kaos qty=2, Topi qty=1
7. Isi nama: "Budi Santoso"
8. Isi HP: "081234567890"
9. Pilih Provinsi: "Jawa Timur"
10. Tunggu kota dimuat
11. Pilih Kota: "Kota Surabaya"
12. Pilih Kurir: "JNE"
13. Tunggu ongkir dihitung
14. Verifikasi: subtotal benar, ongkir tampil, total = subtotal + ongkir
15. Isi alamat: "Jl. Raya Darmo No. 10"
16. Klik "Pesan via WhatsApp"
17. Verifikasi: WhatsApp terbuka dengan pesan lengkap
18. Verifikasi: keranjang sudah dikosongkan
```

### E2E-02: Skenario Error Recovery

```
1. Buka halaman toko
2. Tambah produk ke keranjang
3. Matikan koneksi internet
4. Pilih provinsi → pastikan error handling muncul
5. Nyalakan koneksi internet
6. Klik "Coba Lagi" → pastikan data provinsi dimuat
7. Lanjutkan checkout normal
```

---

## 5. Cross-Browser Testing

| Browser | Platform | Versi Minimum | Status |
|---------|----------|---------------|--------|
| Chrome | Desktop | 90+ | ⬜ |
| Chrome | Android | 90+ | ⬜ |
| Firefox | Desktop | 90+ | ⬜ |
| Safari | iOS | 14+ | ⬜ |
| Safari | macOS | 14+ | ⬜ |
| Edge | Desktop | 90+ | ⬜ |
| Samsung Internet | Android | 15+ | ⬜ |

### Checklist per Browser
- [ ] Product cards render dengan benar
- [ ] Cart add/remove/update berfungsi
- [ ] Dropdown ongkir berfungsi
- [ ] Mobile drawer open/close smooth
- [ ] WhatsApp redirect berfungsi
- [ ] localStorage persistence bekerja

---

## 6. Performance Testing (Lighthouse)

| Metrik | Target | Tool |
|--------|--------|------|
| Performance Score | ≥ 85 | Lighthouse |
| First Contentful Paint | < 2 detik | Lighthouse |
| Largest Contentful Paint | < 3 detik | Lighthouse |
| Total Blocking Time | < 200ms | Lighthouse |
| Cumulative Layout Shift | < 0.1 | Lighthouse |
| Accessibility Score | ≥ 90 | Lighthouse |
| Best Practices Score | ≥ 90 | Lighthouse |
| SEO Score | ≥ 90 | Lighthouse |

---

## 7. Responsiveness Testing

| Viewport | Width | Tes |
|----------|-------|-----|
| iPhone SE | 375px | ⬜ Grid 1 kolom, drawer cart |
| iPhone 14 | 390px | ⬜ Grid 1 kolom, drawer cart |
| iPhone 14 Pro Max | 430px | ⬜ Grid 2 kolom, drawer cart |
| iPad Mini | 768px | ⬜ Grid 2 kolom, drawer cart |
| iPad Pro | 1024px | ⬜ Grid 2+1 sidebar |
| Desktop | 1280px | ⬜ Grid 3+1 sidebar |
| Wide Desktop | 1920px | ⬜ Grid 3+1 sidebar, centered |

---

## 8. QA Checklist Final

### Pre-Release Checklist

- [ ] Semua test component PASS
- [ ] Semua test integration PASS
- [ ] E2E scenario 01 (pembelian normal) PASS
- [ ] E2E scenario 02 (error recovery) PASS
- [ ] Lighthouse scores memenuhi target
- [ ] Cross-browser test PASS (minimal Chrome + Safari iOS)
- [ ] Responsive test PASS (minimal 375px + 1280px)
- [ ] Tidak ada console.error di semua browser
- [ ] XML valid saat di-upload ke Blogger (tidak error)
- [ ] GAS backend deployed dan endpoint berfungsi
- [ ] WhatsApp checkout menghasilkan pesan yang rapi
- [ ] README.md lengkap dengan panduan instalasi
- [ ] Security checklist semua ter-centang
