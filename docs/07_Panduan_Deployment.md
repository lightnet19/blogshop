# Panduan Deployment & Penggunaan
# BlogShop Premium Theme v1.2.0 (Zero-Effort Merchant & SEO)

Dokumen ini menyediakan panduan langkah demi langkah untuk melakukan deployment backend Google Apps Script (GAS) Proxy, memasang template XML BlogShop Premium di Blogger, serta panduan memformat postingan produk bagi merchant.

---

## 1. Persiapan Awal & Prasyarat

Sebelum memulai proses pemasangan, pastikan Anda telah menyiapkan komponen-komponen berikut:

| No | Komponen | Deskripsi | Diperlukan Untuk |
|---|---|---|---|
| 1 | **Akun Google** | Akun Gmail aktif untuk mengelola Blogger dan Google Apps Script. | Pemasangan Sistem |
| 2 | **Dashboard Blogger** | Blogspot aktif (baru atau lama) yang ingin diubah menjadi toko online. | Hosting Toko Online |
| 3 | **Kunci API Ongkir** | Kunci API gratis dari **Komerce (RajaOngkir v2)** atau **BinderByte**. | Kalkulator Ongkos Kirim |
| 4 | **Nomor WhatsApp** | Nomor WhatsApp aktif Merchant (menggunakan kode negara, misal: `62812...`). | Menerima Pesanan/Checkout |
| 5 | **Nama Kota Asal** | Nama kota/kabupaten asal pengiriman produk (misal: `Jember`, `Jakarta Pusat`). | Penentuan Titik Asal Ongkir |

---

## 2. Tahap 1: Setup Backend Proxy (Google Apps Script)

Karena browser membatasi panggilan API langsung ke layanan pihak ketiga (*CORS restriction*) dan demi keamanan API Key Anda agar tidak terlihat oleh publik, kita menggunakan **Google Apps Script (GAS)** sebagai proxy backend serverless gratis.

### Langkah 2.1: Buat Script Baru
1. Buka [script.google.com](https://script.google.com) menggunakan akun Google Anda.
2. Klik tombol **"New Project"** (Proyek Baru) di pojok kiri atas.
3. Ubah nama proyek dengan mengklik tulisan *"Untitled project"* di bagian atas, beri nama **"BlogShop Proxy Backend"**, lalu klik **Rename**.

### Langkah 2.2: Masukkan Kode Script
1. Hapus semua kode default `function myFunction() { ... }` di editor.
2. Buka file [gas-proxy.js](file:///c:/Projects/tema-onlineshop-blogger/backend/gas-proxy.js) dari folder proyek Anda.
3. Salin seluruh isi file tersebut dan tempelkan ke editor GAS.
4. Simpan dengan menekan tombol **Ctrl + S** (atau ikon disket).

### Langkah 2.3: Konfigurasi Properti Script (Aman)
Kita menyimpan data sensitif di bagian *Script Properties* agar aman dan terpisah dari kode sumber.
1. Klik ikon **Project Settings ⚙️** (roda gigi) di sidebar kiri.
2. Scroll ke bagian paling bawah sampai menemukan tombol **"Script Properties"**.
3. Klik **"Add script property"** dan masukkan 3 properti berikut:

| Property Name (Key) | Value (Nilai) | Keterangan |
|---|---|---|
| `ONGKIR_API_KEY` | *[API Key Anda]* | Salin kunci API yang didapatkan dari Komerce atau BinderByte. |
| `ONGKIR_PROVIDER` | `komerce` atau `binderbyte` | Tulis penyedia API yang Anda gunakan dengan huruf kecil. |
| `ORIGIN_CITY` | *[Nama Kota Asal]* | Tulis kota asal pengiriman Anda (contoh: `Jember` atau `Bandung`). |

4. Klik tombol **"Save script properties"**.

### Langkah 2.4: Deploy Sebagai Web App
Agar frontend Blogger dapat mengakses script ini, kita harus mendeploy-nya sebagai Web App publik.
1. Klik tombol **"Deploy"** di pojok kanan atas, lalu pilih **"New deployment"**.
2. Klik ikon roda gigi **⚙️** di samping "Select type", lalu pilih **"Web app"**.
3. Atur konfigurasi sebagai berikut:
   - **Description:** `BlogShop Proxy API v1.2.0`
   - **Execute as:** **"Me (email Anda)"**
   - **Who has access:** **"Anyone"** *(PENTING! Jika tidak diatur ke Anyone, pembeli tidak akan bisa memuat ongkir)*.
4. Klik tombol **"Deploy"**.
5. Google akan meminta izin akses keamanan. Klik **"Authorize Access"**, pilih akun Google Anda, klik link **"Advanced"** (di pojok kiri bawah pop-up), lalu klik **"Go to BlogShop Proxy Backend (unsafe)"**, dan terakhir klik **"Allow"**.
6. Setelah deployment berhasil, salin **Web App URL** yang diberikan.

> **Contoh Web App URL:**  
> `https://script.google.com/macros/s/AKfycbxx-xxxxxx-xxxxxx/exec`

### Langkah 2.5: Uji Coba Endpoint Backend
Untuk memastikan backend Anda berfungsi dengan baik, buka tab baru di browser Anda dan akses URL berikut:
`[URL_WEB_APP_GAS_ANDA]?action=getProvinces`

Jika Anda melihat data JSON berupa daftar provinsi di Indonesia, berarti backend Anda telah aktif dan siap digunakan!

---

## 3. Tahap 2: Konfigurasi & Pemasangan Tema XML Blogger

Setelah backend aktif, sekarang kita akan memasang kode template ke dashboard Blogger.

### Langkah 3.1: Backup Tema Lama Anda
Sebelum mengganti tema, Anda sangat disarankan untuk mencadangkan tema lama.
1. Masuk ke [blogger.com](https://www.blogger.com) dan pilih blog Anda.
2. Di sidebar kiri, klik menu **"Theme"** (Tema).
3. Klik tombol **dropdown ▼** di sebelah tombol "Customize" (Sesuaikan), lalu klik **"Backup"** (Cadangkan) dan unduh file XML cadangan tersebut ke komputer Anda.

### Langkah 3.2: Ubah Variabel Konfigurasi di XML
Buka berkas [theme.xml](file:///c:/Projects/tema-onlineshop-blogger/frontend/theme.xml) menggunakan editor teks favorit Anda, cari baris berikut (biasanya di sekitar tag `<script>` bagian bawah):

```javascript
    // Konfigurasi
    const GAS_URL = "YOUR_DEPLOYED_GAS_WEB_APP_URL";
    const WA_NUMBER = "628123456789"; 
```

Ganti nilai-nilai tersebut dengan konfigurasi toko Anda:
- Ganti `YOUR_DEPLOYED_GAS_WEB_APP_URL` dengan **Web App URL** yang Anda salin dari langkah 2.4.
- Ganti `628123456789` dengan nomor WhatsApp bisnis Anda (wajib diawali dengan kode negara `62` tanpa tanda `+` dan tanpa angka `0` di depan).

### Langkah 3.3: Unggah Tema ke Blogger
1. Kembali ke Dashboard Blogger → menu **"Theme"**.
2. Klik tombol **dropdown ▼** di sebelah tombol "Customize", pilih **"Edit HTML"**.
3. Hapus seluruh baris kode yang ada di dalam editor HTML Blogger tersebut.
4. Salin seluruh isi kode dari file `theme.xml` yang telah Anda ubah konfigurasinya tadi, lalu tempelkan (*paste*) ke editor HTML Blogger.
5. Klik ikon **Save 💾** (disket) di pojok kanan atas untuk menyimpan perubahan. Jika berhasil, akan muncul pesan *"Update Successful"*.

---

## 4. Tahap 3: Panduan Membuat Postingan Produk (Merchant Guide)

BlogShop Premium menggunakan fitur **"Zero-Effort Merchant"**. Artinya, template secara otomatis mendeteksi harga, berat, dan variasi produk langsung dari postingan HTML Anda tanpa perlu merusak struktur tulisan yang sudah ada atau memaksa Anda bermigrasi ke database lain.

### Langkah 4.1: Membuat Produk Standar (Tanpa Variasi)
1. Di Dashboard Blogger, buat postingan baru dengan mengklik **"New Post"**.
2. Tulis **Judul Produk** (contoh: `Kaos Polos Cotton Combed 30s`).
3. Unggah foto produk di bagian paling atas postingan (gambar pertama otomatis menjadi thumbnail di halaman beranda).
4. Tulis deskripsi produk secara normal di editor visual.
5. Pindahkan mode editor dari tampilan visual ke **Tampilan HTML (HTML View)** dengan mengklik ikon pensil di pojok kiri atas toolbar postingan.
6. Tempelkan kode metadata berikut di **bagian paling bawah** konten postingan Anda:

```html
<div class="product-metadata">
  <span class="p-price" data-value="85000">Rp 85.000</span>
  <span class="p-weight" data-value="200">200 gram</span>
</div>
```

*Aturan Pengisian:*
- `data-value` pada `.p-price` harus diisi **angka bulat saja** tanpa titik, koma, atau Rp.
- `data-value` pada `.p-weight` harus diisi berat produk dalam satuan **gram** (contoh: `200` untuk 200 gram, `1000` untuk 1 kg).

### Langkah 4.2: Membuat Produk dengan Variasi (v1.2.0)
Jika produk Anda memiliki pilihan seperti ukuran, warna, atau bahan, Anda cukup menambahkan tag `.p-variants` di dalam div metadata produk.

1. Buka postingan dalam **Tampilan HTML**.
2. Tempelkan kode metadata variasi seperti contoh di bawah ini pada bagian paling bawah postingan:

```html
<div class="product-metadata">
  <span class="p-price" data-value="125000">Rp 125.000</span>
  <span class="p-weight" data-value="400">400 gram</span>
  <span class="p-variants" data-ukuran="S, M, L, XL" data-warna="Hitam, Navy, Putih">Variasi Pilihan</span>
</div>
```

*Aturan Pengisian Variasi:*
- Buat atribut kustom yang diawali dengan `data-` diikuti nama variasi (misal: `data-ukuran` untuk ukuran, `data-warna` untuk warna).
- Isi atribut tersebut dengan pilihan nilai yang dipisahkan oleh tanda koma (contoh: `data-ukuran="S, M, L"`).
- Sistem secara otomatis akan menampilkan *dropdown* pilihan variasi di halaman detail produk, memvalidasi agar pembeli wajib memilih variasi sebelum menambahkannya ke keranjang, serta meneruskan pilihan tersebut ke WhatsApp merchant saat checkout.

### Langkah 4.3: Menambahkan Kategori Produk (Label)
Untuk memfungsikan fitur **Category Filter Navigation** di beranda:
1. Di kolom sebelah kanan editor postingan Blogger, temukan kolom **"Labels"** (Label).
2. Tulis nama kategori produk Anda (contoh: `Pakaian`, `Aksesoris`, atau `Elektronik`).
3. Publikasikan postingan tersebut. Kategori baru akan otomatis muncul sebagai tombol filter pill di beranda toko.

---

## 5. Tahap 4: Pengujian & Verifikasi Alur Belanja

Setelah menerbitkan beberapa produk, lakukan pengujian berikut di browser Anda:

- **Verifikasi Halaman Utama:** Pastikan daftar produk Anda muncul dalam grid minimalis modern dan tombol filter kategori di bagian atas dapat diklik untuk menyaring produk secara instan.
- **Verifikasi Halaman Detail Produk:** Klik gambar atau judul produk untuk masuk ke halaman detail. Pastikan breadcrumb "Kembali ke Toko", foto produk ukuran penuh, deskripsi lengkap, serta dropdown pilihan variasi (jika ada) ter-render dengan sempurna.
- **Verifikasi Pengisian Keranjang:** Tambahkan produk ke keranjang. Latih tombol `+` / `-` untuk menaikkan/menurunkan kuantitas item. Pastikan subtotal harga dan berat ter-update real-time.
- **Verifikasi Pengiriman & Ongkir:** Pilih Provinsi → Pilih Kota → Pilih Kurir. Jika ongkos kirim sukses dimuat dan terhitung otomatis ke total bayar, integrasi GAS Proxy Anda 100% sukses.
- **Verifikasi Validasi Berat:** Coba tambahkan produk hingga berat total melebihi 30 kg. Pastikan tombol checkout mati secara otomatis dan muncul peringatan kustom berwarna merah.
- **Verifikasi WhatsApp Checkout:** Klik tombol "Pesan via WhatsApp". Pastikan link WhatsApp Click-to-Chat terbuka di tab baru dan menampilkan format pesanan yang rapi beserta rincian item, kuantitas, variasi yang dipilih, alamat lengkap, dan nominal pembayaran akhir.

---

## 6. Panduan Pemecahan Masalah (Troubleshooting)

| Masalah | Kemungkinan Penyebab | Solusi |
|---|---|---|
| **Provinsi / Kota tidak muncul (selalu kosong / loading terus)** | Pemasangan URL GAS tidak tepat atau belum dideploy dengan benar. | Pastikan `const GAS_URL` di XML sudah diganti dengan URL Web App Anda dan pastikan tidak ada spasi di ujungnya. Uji kembali langkah 2.5. |
| **Muncul pesan "CORS Error" di konsol developer** | Siapa yang dapat mengakses Web App GAS diatur ke "Only myself". | Buka kembali Google Apps Script editor → klik **Manage deployments** → edit deployment terakhir → ubah bagian **"Who has access"** menjadi **"Anyone"**, lalu simpan sebagai versi baru. |
| **Ongkos Kirim gagal dihitung atau muncul tulisan "Gagal"** | Kunci API RajaOngkir Anda salah atau batas kuota harian telah habis. | Periksa kembali tab *Script Properties* di GAS. Pastikan key `ONGKIR_API_KEY` tidak mengandung tanda kutip. Jika kuota habis, pertimbangkan untuk berpindah ke provider lain (seperti BinderByte) via properti `ONGKIR_PROVIDER`. |
| **Dropdown varian produk tidak muncul** | Tag HTML `.p-variants` atau format data-atribut di postingan tidak valid. | Periksa kode HTML postingan Anda. Pastikan nama atribut diawali dengan `data-` (misal: `data-ukuran` dan bukan `ukuran` saja) dan pastikan tidak ada tag HTML yang rusak di postingan tersebut. |
| **Nomor WhatsApp merchant tidak bisa dihubungi saat checkout** | Format penulisan nomor WhatsApp salah di kode XML. | Pastikan `const WA_NUMBER` ditulis murni angka tanpa tanda `+`, `-`, atau spasi (contoh: `628123456789`). |
| **XML error saat menyimpan tema di dashboard Blogger** | Terjadi kesalahan penulisan sintaks atau tag penutup HTML yang hilang. | Pastikan Anda menyalin seluruh isi berkas `theme.xml` secara utuh. Blogger melarang keras penggunaan karakter ampersand (`&`) mentah di dalam kode XML; semua ampersand di dalam CSS/JS template ini telah di-encode menjadi `&amp;` secara aman. |
