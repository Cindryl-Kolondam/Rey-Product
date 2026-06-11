Rey-Product - Product Catalog App

Deskripsi Proyek
FakeShopee merupakan aplikasi katalog produk berbasis web yang dibuat menggunakan React JS, Vite, Axios, dan Fake Store API. Aplikasi ini menampilkan daftar produk dalam tampilan yang menyerupai marketplace modern serta menyediakan fitur pencarian, filter kategori, sorting harga, detail produk, dan simulasi keranjang belanja.

API yang digunakan:
https://fakestoreapi.com


Cara Menjalankan Aplikasi

1. Clone Repository
git clone https://github.com/Cindryl-Kolondam/Rey-Product.git


2. Masuk ke Folder Project
cd rey-product


3. Install Dependencies
npm install


4. Jalankan Aplikasi
npm run dev

5. Buka Browser
http://localhost:5173


Teknologi yang Digunakan

* React JS
* Vite
* Axios
* Fake Store API
* React Toastify
* CSS

---

Fitur-Fitur yang Diimplementasikan

Fitur Wajib

+ Product List
Menampilkan seluruh produk dari Fake Store API lengkap dengan gambar, nama produk, harga, dan rating.

+ Loading Indicator
Menampilkan indikator loading saat data sedang diambil dari API.

+ Error Handling
Menampilkan pesan kesalahan apabila terjadi kegagalan saat mengambil data.

+ Category Filter
Memfilter produk berdasarkan kategori yang tersedia dari API.

+ Search Produk
Mencari produk berdasarkan nama atau judul produk.

+ Product Detail Modal
Menampilkan informasi lengkap produk dalam modal popup.

Responsive Grid Layout

* Desktop : 4 kolom
* Tablet : 2 kolom
* Mobile : 1 kolom



### Fitur Tambahan

+  Sorting Harga

* Harga Termurah → Termahal
* Harga Termahal → Termurah

+ Pagination

* Menampilkan produk per halaman
* Navigasi halaman produk

+ Add To Cart

* Simulasi penambahan produk ke keranjang
* Notifikasi menggunakan React Toastify

---

## Struktur Project

```text
src
│
├── components
│   ├── Navbar.jsx
│   ├── Banner.jsx
│   ├── Sidebar.jsx
│   ├── ProductCard.jsx
│   ├── ProductModal.jsx
│   └── Pagination.jsx
│
├── services
│   └── api.js
│
├── App.jsx
├── App.css
└── main.jsx
```

---

## Hasil

Aplikasi berhasil mengimplementasikan seluruh fitur wajib yang diminta pada praktikum serta beberapa fitur tambahan untuk meningkatkan pengalaman pengguna. Tampilan website dibuat menyerupai marketplace modern sehingga lebih menarik dan responsif pada berbagai ukuran perangkat.

---

## Author

Nama : Cindryl Reylandi Kolondam

Mata Kuliah : Praktikum Pemrograman Web / React JS

Tahun : 2026
