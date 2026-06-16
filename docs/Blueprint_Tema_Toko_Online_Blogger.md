CETAK BIRU & DOKUMENTASI SISTEM: TOKO ONLINE BLOGGER DENGAN INTEGRASI ONGKIR OTOMATISDokumen ini berisi seluruh spesifikasi teknis, perencanaan arsitektur, rencana pengembangan, keamanan, pengujian, dan instruksi tugas terperinci untuk membangun toko online berbasis Blogger (Blogspot) yang terintegrasi dengan penghitungan ongkir RajaOngkir (via Google Apps Script Proxy) dan checkout ke WhatsApp.1. PRODUCT REQUIREMENTS DOCUMENT (PRD)1.1 Pendahuluan & Latar BelakangBlogger adalah platform CMS gratis yang sangat handal dan memiliki stabilitas hosting 99.9% dari Google. Namun, secara bawaan Blogger tidak memiliki fitur e-commerce dinamis seperti keranjang belanja (shopping cart) dan integrasi logistik kurir lokal (JNE, POS, TIKI). Dokumen ini mendefinisikan pembuatan toko online berbasis Blogger yang ringan (lightweight), cepat, dan mandiri tanpa biaya langganan bulanan server.1.2 Target PenggunaMerchant/Solo Entrepreneur (Yang Mulia): Membutuhkan platform toko online instan dengan performa andal, biaya operasional nol rupiah (selain API RajaOngkir jika upgrade ke premium), dan pengelolaan produk langsung dari postingan Blogger.Pembeli Akhir (Customers): Menginginkan antarmuka belanja yang responsif di ponsel cerdas (mobile-first), pengisian alamat yang mudah dengan estimasi ongkir instan, dan proses checkout langsung ke WhatsApp tanpa perlu login akun.1.3 Ruang Lingkup Fitur (Scope of Features)Katalog Produk Dinamis: Menampilkan gambar produk, deskripsi, harga, dan berat produk yang diekstrak langsung dari postingan Blogger standar.Sistem Keranjang Belanja (Stateful Cart): Mengelola penambahan, pengurangan, dan penghapusan produk secara lokal di peramban pengguna menggunakan localStorage.Pengiriman Otomatis (Auto-Shipping Calculator):Integrasi data Provinsi dan Kota/Kabupaten seluruh Indonesia secara dinamis.Kalkulasi biaya ongkir berdasarkan berat akumulatif produk dan kurir pilihan (JNE, POS, TIKI).Checkout WhatsApp Terformat: Menghasilkan tautan WhatsApp (Click-to-Chat) dengan pesan otomatis yang berisi detail pemesan, daftar produk, ongkos kirim, dan total transfer bank secara rapi dan presisi.1.4 Batasan Sistem (Out of Scope)Sistem ini tidak menangani pembayaran otomatis (Payment Gateway seperti Midtrans/Xendit) di fase MVP. Pembayaran dilakukan secara manual via transfer bank yang dikoordinasikan melalui ruang obrolan WhatsApp.Sistem ini tidak melacak inventaris stok produk secara otomatis (Inventory Management System).2. SYSTEM ARCHITECTURE2.1 Arsitektur Logis (Hybrid Architecture)Sistem ini menggunakan pola Decoupled Serverless Front-end di mana Blogger menangani Content Delivery, client menangani State Management (Cart), dan Google Apps Script (GAS) berperan sebagai Secure API Gateway/Proxy Layer untuk menghindari batasan CORS pada API RajaOngkir.+-----------------------------------------------------------------------------------------+
|                                    CLIENT BROWSER                                       |
|                                                                                         |
|  +--------------------+      Event      +-------------------+      Save     +--------+  |
|  |  Blogger Frontend  | --------------> | LocalStorage Cart | ------------> | State  |  |
|  | (DOM & Tailwind)   |                 +-------------------+               +--------+  |
|  +--------------------+                                                          |      |
|           |                                                                      |      |
|    Select Province/City (HTTP GET)                                               |      |
|           |                                                                      |      |
|           v                                                                      v      |
+-----------|----------------------------------------------------------------------|------+
            |                                                                      |
            v                                                                      |
+--------------------------+                                                       |
|    Google Apps Script    |                                                       |
|   (Secure Proxy Web App) |                                                       |
+--------------------------+                                                       |
            |                                                                      |
    Relay Requests (HTTP POST/GET with API Key Header)                             |
            |                                                                      |
            v                                                                      |
+--------------------------+                                                       |
|     RajaOngkir API       |                                                       |
|    (Starter/Pro API)     |                                                       |
+--------------------------+                                                       |
                                                                                   |
                                                 Trigger Checkout Link (Redirect)  |
                                                                                   |
                                                                                   v
                                                                        +------------------+
                                                                        | WhatsApp Web/App |
                                                                        | (Merchant Chat)  |
                                                                        +------------------+
2.2 Alur Data & Protokol (Data Flow Sequence)Ekstraksi Metadata Produk: Saat halaman dimuat, Javascript memparsing DOM dari tag postingan <data:post.body/> Blogger, mengekstrak elemen metadata kelas .product-metadata (mengandung nilai price dan weight), lalu mengaitkannya ke tombol tambah keranjang.Manajemen State Lokal: * Aksi klik Add to Cart memicu pembaruan array objek cart di memori Javascript.Array tersebut langsung diserialisasi menjadi JSON dan disimpan ke localStorage.setItem('blogger_cart', JSON.stringify(cart)).Pengambilan Data Area & Ongkir:Pengguna memilih Provinsi -> Memicu fetch(GAS_URL?action=getProvinces).Pengguna memilih Kota -> Memicu fetch(GAS_URL?action=getCities&provinceId=ID).Sistem menghitung total berat dalam keranjang -> Memicu fetch(GAS_URL?action=getCost&destination=CITY_ID&weight=TOTAL_WEIGHT&courier=COURIER).GAS bertindak sebagai middleware yang menginjeksi header key (RajaOngkir API Key) secara aman di sisi server Google dan mengembalikan data JSON bersih ke klien dengan header Access-Control-Allow-Origin: *.3. UI/UX & COMPONENT DESIGN3.1 Layout Grid & Responsivitas (Tailwind CSS Framework)Aplikasi didesain menggunakan pendekatan Mobile-First. Layar besar menggunakan struktur 3-kolom grid (2 kolom untuk daftar produk/detail produk, 1 kolom untuk form checkout dan ringkasan keranjang). Layar seluler akan melipat komponen secara vertikal menjadi 1 kolom yang mengalir secara linear.Header: Sticky Top, menampilkan nama toko online, logo, dan ikon keranjang belanja melayang (Floating Cart Indicator) dengan indikator jumlah barang di keranjang.Card Produk: Border tipis bulat (rounded-xl), bayangan halus (shadow-sm), transisi hover hover scales, dengan area gambar tetap beresolusi aspek rasio aspect-square atau h-48 object-cover.Seksi Keranjang (Sidebar): Dilengkapi tombol "Hapus" pada setiap item, input kuantitas dinamis, dan baris detail biaya yang diperbarui secara langsung (reactive).3.2 Desain Komponen UI (State Indicators)Loading State pada Dropdown: Ketika data Kota sedang ditarik dari GAS, dropdown Kota akan dinonaktifkan (disabled) dan teks opsi pertama berubah menjadi "Loading Kota...".Proses Hitung Ongkir: Teks total ongkos kirim akan menampilkan animasi berkedip atau teks "Menghitung..." sebelum angka nominal sebenarnya muncul.Tombol Submit Checkout: Tombol WhatsApp didesain mencolok dengan warna bg-emerald-600 yang bertransformasi menjadi bg-emerald-700 saat di-hover, memberikan indikasi visual yang jelas untuk aksi konversi utama.4. DEVPLAN (DEVELOPMENT ROADMAP)+---------------------------------------------------------------------------------+
|                               DEVELOPMENT ROADMAP                               |
+---------------------------------------------------------------------------------+
|                                                                                 |
|  [PHASE 1: Backend Deployment] ....................................... 1 Hari  |
|  * Setup Akun RajaOngkir & Salin API Key                                        |
|  * Tulis & Deploy Google Apps Script (GAS)                                      |
|  * Validasi Endpoint URL Web App GAS                                            |
|                                                                                 |
|  [PHASE 2: Blogger XML Integration] .................................. 1 Hari  |
|  * Modifikasi Struktur XML Tema Blogger                                          |
|  * Integrasikan CDN Tailwind CSS & Font                                          |
|  * Setup Loop Artikel Blogger agar Responsif                                     |
|                                                                                 |
|  [PHASE 3: Cart Logic & Data Parser] ................................. 1 Hari  |
|  * Implementasikan DOM Parser Metadata Produk (Harga & Berat)                    |
|  * Tulis Core Script Cart (Localstorage handler)                                 |
|                                                                                 |
|  [PHASE 4: Shipping Engine Binding] .................................. 1 Hari  |
|  * Buat Fetcher dropdown Provinsi, Kota, dan Kurir                               |
|  * Buat kalkulator akumulasi berat & integrasikan hitungan ongkir ke UI          |
|                                                                                 |
|  [PHASE 5: Outbound WhatsApp Gateway] ................................ 1 Hari  |
|  * Desain template string teks checkout WA                                       |
|  * Implementasikan fungsi redirect WhatsApp API                                  |
|  * Lakukan pengujian end-to-end                                                  |
|                                                                                 |
+---------------------------------------------------------------------------------+
5. DETAILED IMPLEMENTATION PLAN5.1 Tahap 1: Konfigurasi API Gateway (Google Apps Script)Buka Google Drive Yang Mulia, buat file script baru melalui script.google.com.Ganti nama proyek menjadi RajaOngkir_Blogger_Proxy.Simpan konfigurasi API Key RajaOngkir di bagian Script Properties (opsi aman) atau langsung di konstanta kode jika ingin cepat.Gunakan fungsi UrlFetchApp untuk berkomunikasi dengan server RajaOngkir.Deploy sebagai Web App, pastikan izin akses diberikan kepada Anyone (agar pengunjung blog dapat mengirimkan request).5.2 Tahap 2: Pengaturan Metadata Posting Produk di BloggerSetiap artikel produk harus menyertakan kode metadata di bagian bawah artikel pada mode penyuntingan HTML Blogger. Ini penting agar robot JavaScript tema dapat membaca nilai harga dan berat produk tanpa memerlukan database SQL.<!-- Gunakan sintaks ini di akhir postingan Blogger Anda -->
<div class="product-metadata">
  <span class="p-price" data-value="299000">Rp 299.000</span>
  <span class="p-weight" data-value="1200">1200 gram (1.2 kg)</span>
</div>
5.3 Tahap 3: Implementasi Script Parser & State KeranjangScript utama pada tema Blogger bertugas mendeteksi id post unik <data:post.id/>, memparsing isi artikel, mengambil nilai data-value dari .p-price dan .p-weight, lalu memperbarui antarmuka pengguna secara dinamis.// Algoritma Parsing Metadata Posting Blogger
const rawContentElement = document.getElementById(`raw-post-${postId}`);
const targetPriceElement = document.getElementById(`price-render-${postId}`);

if (rawContentElement && targetPriceElement) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(rawContentElement.innerHTML, 'text/html');
    
    const priceNode = doc.querySelector('.p-price');
    const weightNode = doc.querySelector('.p-weight');
    
    if (priceNode) {
        // Render harga ke UI
        targetPriceElement.innerText = priceNode.innerText;
        // Simpan harga asli ke attribute DOM untuk dibaca oleh Cart Script
        rawContentElement.setAttribute('data-price', priceNode.getAttribute('data-value'));
    }
    if (weightNode) {
        // Simpan berat asli (dalam gram) ke attribute DOM
        rawContentElement.setAttribute('data-weight', weightNode.getAttribute('data-value'));
    }
}
6. AI CODING AGENTS (ROLE DEFINITIONS)Jika Yang Mulia ingin mendelegasikan pengembangan parsial dari modul ini menggunakan asisten AI, gunakan definisi peran (System Prompts) berikut:6.1 Agent A: Frontend & Theme Integrator (Blogger XML)Role: Senior Blogger XML & Tailwind CSS Developer
Context: Anda bertugas mendesain struktur XML tema Blogger yang bersih, kompatibel dengan skema Blogger v2/v3, dan sangat responsif menggunakan Tailwind CSS CDN.
Instructions:
1. Pastikan tag blogger seperti <b:section> dan <b:widget> terintegrasi dengan benar dalam layout HTML5 yang valid.
2. Sediakan markup yang bersih untuk grid daftar produk dan layout keranjang belanja di sidebar kanan (desktop) atau collapsible bottom drawer (mobile).
3. Pastikan tidak ada konflik tag CSS Blogger skin dengan layout Tailwind.
6.2 Agent B: Integration API Specialist (Google Apps Script)Role: Google Apps Script Backend Engineer & API Integration Expert
Context: Anda bertugas membangun micro-backend/proxy serverless menggunakan Google Apps Script untuk menghubungkan frontend Blogger ke API RajaOngkir Starter.
Instructions:
1. Sembunyikan API Key dari client-side. Ambil API Key melalui ScriptProperties atau konstanta aman di sisi server GAS.
2. Tangani request GET untuk 3 endpoint: getProvinces, getCities (membutuhkan parameter provinceId), dan getCost (membutuhkan destination, weight, dan courier).
3. Set headermime-type JSON dan pastikan header CORS "Access-Control-Allow-Origin: *" disematkan pada setiap respon.
6.3 Agent C: Checkout & State Logic EngineerRole: Vanilla Javascript Senior Architect
Context: Anda bertanggung jawab mengelola state client-side menggunakan LocalStorage untuk mengimplementasikan keranjang belanja dinamis dan checkout WhatsApp terformat.
Instructions:
1. Buat kode JavaScript vanilla yang solid dan bebas dependensi external (no jQuery).
2. Tulis fungsi manipulasi keranjang: addToCart, removeItem, updateQty, dan hitungAkumulasiBerat.
3. Sambungkan event listener dropdown alamat ke endpoint GAS secara asinkron (async/await).
4. Buat generator pesan WhatsApp teks yang rapi dan terformat dengan rapi menggunakan encodeURIComponent.
7. SECURITY & ACCESS CONTROLSebagai independent developer, keamanan data dan proteksi terhadap tagihan berlebih (over-billing) adalah prioritas utama. Berikut adalah mitigasi keamanan yang diterapkan pada arsitektur ini:7.1 Masking API Key RajaOngkirRisiko: Jika kita menembak API RajaOngkir langsung dari client-side JavaScript di Blogger, siapa pun dapat melihat API Key Anda melalui menu Inspect Element (Network Tab) dan mencurinya untuk kepentingan mereka.Mitigasi: API Key hanya disimpan di dalam Google Apps Script (sisi server Google). Frontend Blogger hanya berkomunikasi dengan URL Web App GAS. Pengguna luar tidak akan pernah mengetahui API Key RajaOngkir milik Yang Mulia.7.2 Mencegah CORS (Cross-Origin Resource Sharing) IssueRisiko: Browser modern akan memblokir request langsung dari domain Blogger (misal: toko-anda.blogspot.com) ke domain api.rajaongkir.com karena alasan kebijakan keamanan cross-domain.Mitigasi: Google Apps Script bertindak sebagai penengah (reverse-proxy). Klien melakukan request ke GAS, GAS (server-to-server) mengambil data ke RajaOngkir, dan GAS mengembalikan data tersebut ke Blogger dengan izin akses origin global (Access-Control-Allow-Origin: *).7.3 Validasi Sisi Klien untuk Mencegah Nilai Input Tidak ValidSebelum data kalkulasi berat dikirimkan ke GAS, sistem melakukan pengecekan tipe data untuk memastikan parameter berat merupakan integer positif dan ID Kota valid untuk mencegah pemborosan panggilan API (junk requests).8. QUALITY ASSURANCE & TESTING MATRIXPengujian dilakukan secara manual dan terstruktur sebelum tema dideploy ke ranah produksi (Live Website).NoModulSkenario PengujianHasil yang DiharapkanStatus1ParserPostingan produk baru diterbitkanHarga dan Berat produk berhasil diparsing dan tombol "Tambah" mendeteksi nilai berat/harga dengan tepat.Pass / Fail2StateKlik "Tambah Keranjang" beberapa kali pada item yang samaJumlah kuantitas item bertambah di keranjang (bukan membuat baris item duplikat baru).Pass / Fail3StateSegarkan halaman browser (Refresh)Isi keranjang belanja tetap tersimpan karena dibaca ulang dari localStorage.Pass / Fail4APIPilih Provinsi dari dropdownDropdown kota di bawahnya langsung terbuka dan memuat data kota yang sesuai dengan provinsi terpilih.Pass / Fail5APIBerat total keranjang melebihi 30.000 gram (30 Kg)Menampilkan peringatan toleransi batas kurir ekspedisi Starter pack RajaOngkir.Pass / Fail6OutboundKlik "Pesan via WhatsApp"Browser membuka tab baru mengarah ke api.whatsapp.com dengan membawa parameter teks pesanan lengkap dengan detail rincian ongkir.Pass / Fail9. DEPLOYMENT & OPERATION GUIDE9.1 Panduan Langkah-demi-Langkah DeployLangkah 1: Setup Backend (GAS)Kunjungi Google Apps Script Dashboard.Buat proyek baru, rekatkan kode backend GAS, dan ganti API Key dengan token RajaOngkir Anda.Klik Deploy > New Deployment. Pilih tipe Web App. Ubah setelan akses menjadi Anyone, lalu simpan URL yang dihasilkan.Langkah 2: Konfigurasi Frontend BloggerMasuk ke dasbor Blogger Anda > Theme > Klik ikon panah bawah di samping tombol Customize > Pilih Edit HTML.Ganti seluruh isi file XML dengan kode template Blogger yang disediakan di atas.Cari variabel const GAS_API_URL di bagian script bawah, ganti dengan URL Web App GAS Anda.Cari variabel const WA_NUMBER, ganti dengan nomor tujuan WhatsApp Anda (format internasional diawali 62).Klik ikon Simpan di pojok kanan atas tema Blogger Anda.10. ATOMIC TASK INSTRUCTIONS FOR AI ENGINE/LLMBagian ini dirancang agar dapat disalin dan ditempel langsung ke AI chat untuk melakukan iterasi pengembangan atau otomatisasi tugas tambahan.TUGAS SPESIFIK UNTUK ASISTEN CODING AI:

1. Ambil file `project_blueprints.md` dan baca bagian "Sistem Arsitektur" serta "Implementasi Detil".
2. Tuliskan modul JavaScript eksternal yang dapat dimasukkan ke dalam tag Blogger <script> untuk:
   - Menghitung berat total produk di dalam keranjang belanja.
   - Melakukan pengecekan jika total berat adalah 0, maka set minimal berat menjadi 100 gram agar tidak ditolak oleh API kurir.
   - Membatasi berat total maksimal pengiriman 30.000 gram. Jika lebih, tampilkan pesan modal peringatan kustom di UI (jangan gunakan fungsi alert() bawaan browser).
3. Pastikan kode ditulis dalam format ES6+ clean modern Javascript, menggunakan async/await untuk fetch request, serta menyertakan penanganan error try-catch yang komprehensif.
11. STRATEGI OPERASIONAL PASCA-RILISPembaruan Katalog: Merchant hanya perlu membuat artikel biasa di Blogger. Proses pemutakhiran harga hanya dengan mengubah angka pada atribut HTML postingan.Pemeliharaan Nol Biaya: Hosting blog ditanggung Google secara gratis selamanya. Akun Google Apps Script memiliki kuota gratis harian yang sangat berlimpah untuk kebutuhan transaksi UKM skala menengah.Keandalan: Karena tidak ada database dinamis yang berjalan di server eksternal, website toko online ini kebal terhadap serangan SQL Injection dan memiliki load time yang sangat gesit.Dokumen ini disusun khusus untuk Yang Mulia dalam rangka membangun infrastruktur toko online berbasis Blogger yang andal, hemat biaya, dan efisien secara teknis.