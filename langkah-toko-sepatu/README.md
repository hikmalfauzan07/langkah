# Langkah - toko sepatu

Website e-commerce toko sepatu **Langkah** untuk tugas UAS Pemrograman Web 1
(tema: Digital Store & Order Management). Dibangun dengan HTML5, CSS3,
JavaScript vanilla, dan jQuery 3.7.1 dari CDN. Tidak memakai framework, build
tool, backend, atau database.

## Cara menjalankan

1. Ekstrak atau clone folder `langkah-toko-sepatu`.
2. Buka `index.html` dengan Chrome, Edge, Firefox, atau Safari modern.
3. Sambungkan internet saat pertama membuka halaman agar font Hanken Grotesk
   dan jQuery 3.7.1 dari CDN termuat. Jika jQuery gagal dimuat, pencarian dan
   akordeon tetap memakai fallback JavaScript vanilla.
4. Opsional: jalankan server statis di folder proyek, misalnya
   `python -m http.server 8000`, lalu buka `http://localhost:8000`.

Data keranjang, wishlist, dan pesanan disimpan di localStorage browser. Untuk
mengulang pengujian dari keadaan kosong, buka DevTools lalu jalankan
`localStorage.clear()` dan muat ulang halaman.

## Struktur file

```
langkah-toko-sepatu/
  index.html          Beranda: hero, kategori, produk baru, promo
  katalog.html        Katalog: filter, pencarian, urutan, pagination
  produk.html         Detail produk, membaca ?id= dari URL
  keranjang.html      Keranjang, voucher, ongkir, dan checkout
  pesanan.html        Riwayat pesanan dan perubahan status
  css/style.css       Design system, layout responsif, seluruh komponen
  js/data.js          Data 17 produk, voucher, ukuran, dan fungsi bantu
  js/storage.js       Helper localStorage dan migrasi data lama
  js/app.js           Komponen bersama dan logika setiap halaman
  img/logo/banner.jpeg  Background hero beranda
  img/logo/logo.png     Logo Langkah
  img/kategori/         Foto kartu kategori Men, Women, Kids
  img/produk/           Foto produk per gender dan kategori
  README.md
```

Foto produk sudah tersedia di subfolder `img/produk/{gender}/{kategori}/`.
Jalur setiap warna dipetakan lewat `FOTO_PRODUK` di `js/data.js`. Kartu
kategori memakai foto di `img/kategori/`, sedangkan hero beranda memakai
`img/logo/banner.jpeg` sebagai background.

## Halaman dan URL

| Halaman | URL | Keterangan |
| --- | --- | --- |
| Beranda | `index.html` | Koleksi baru, kategori, dan banner sale |
| Katalog | `katalog.html` | Semua produk, filter, dan pencarian |
| Katalog gender | `katalog.html?gender=men` | Nilai: `men`, `women`, `kids` |
| Katalog sale | `katalog.html?sale=1` | Hanya produk dengan harga coret |
| Katalog kategori | `katalog.html?kategori=Lari` | Nilai: `Sneakers`, `Lari`, `Formal`, `Sandal` |
| Pencarian | `katalog.html?q=orbit` | Mencari nama, merek, kategori, gender, warna |
| Wishlist | `katalog.html?wishlist=1` | Produk yang disimpan pengguna |
| Detail | `produk.html?id=1` | ID produk yang tersedia |
| Keranjang | `keranjang.html` | Keranjang dan formulir checkout |
| Pesanan | `pesanan.html` | Riwayat dan status pesanan |

## Daftar fitur

### Umum
- Header dan footer konsisten yang dipasang oleh `mountLayout()`.
- Navigasi desktop memakai dropdown, sedangkan mobile memakai drawer.
- Pencarian navbar dengan saran produk memakai jQuery.
- Badge jumlah keranjang dan wishlist selalu diperbarui.
- Toast notifikasi untuk keranjang, wishlist, voucher, dan pesanan.
- Layout responsif pada 360px sampai desktop lebar.
- Fokus keyboard terlihat, label ARIA, dan area sentuh utama minimal 44px.
- Menghormati `prefers-reduced-motion`.

### Beranda
- Hero dengan foto utama dan tautan ke koleksi.
- Tiga kartu kategori: Men, Women, dan Kids.
- Empat produk terbaru dari data `baru: true`.
- Banner promo yang mengarah ke katalog sale.
- Baris keunggulan toko.

### Katalog
- Filter kategori, ukuran, warna, harga, dan diskon.
- Filter warna hanya menampilkan warna yang memiliki foto cocok, dan kartu memakai foto warna yang sedang difilter.
- Pencarian langsung di dalam katalog.
- Urutan default, termurah, termahal, nama, dan diskon terbesar.
- Chip filter aktif yang bisa dihapus satu per satu.
- Pagination 12 produk per halaman.
- Keadaan kosong dengan tombol reset filter.
- Panel filter menjadi drawer pada layar kecil.
- Tombol wishlist pada setiap kartu produk.

### Detail produk
- Membaca `?id=` dan menampilkan pesan jika ID tidak valid.
- Galeri foto dengan thumbnail per warna.
- Pilihan warna dan ukuran sesuai gender produk.
- Ukuran dengan stok 0 ditandai dan tidak bisa dipilih.
- Stok yang tampil sudah dikurangi jumlah di keranjang.
- Kontrol jumlah dibatasi stok.
- Validasi ukuran sebelum masuk keranjang.
- Modal panduan ukuran.
- Akordeon detail produk, pengiriman, dan perawatan.
- Tombol wishlist dan empat produk terkait.

### Keranjang dan checkout
- Item dengan produk, ukuran, dan warna yang sama otomatis digabung.
- Ubah jumlah, hapus item, dan ringkasan dihitung ulang.
- Voucher `LANGKAH10` dan `MAHASISWA15`.
- Ongkir reguler, express, atau ambil di toko.
- Validasi inline untuk nama, nomor HP, email, alamat, dan pembayaran.
- Pesanan disimpan ke localStorage, keranjang dikosongkan, lalu pengguna
  diarahkan ke halaman pesanan.

### Pesanan
- Daftar pesanan terbaru dengan kode `LGK...`, tanggal, pembeli, item, dan total.
- Status `Diproses`, `Dikirim`, `Selesai`, dan `Dibatalkan`.
- Tombol maju status dan tombol batal untuk pesanan yang masih diproses.
- Filter status dengan keadaan kosong yang sesuai.

## Data produk

- Total 17 produk: 6 Men, 6 Women, dan 5 Kids.
- Kategori: `Sneakers`, `Lari`, `Formal`, dan `Sandal`.
- Enam produk memiliki harga coret.
- Tujuh produk bertanda baru.
- Merek fiktif: Langkah, Baseline, Ridge, dan Mapan.
- Kisaran harga data: Rp159.000 sampai Rp649.000.

Schema produk di `js/data.js`:

```js
{
  id: 1,
  nama: "Orbit Low",
  merk: "Langkah",
  gender: "men",
  kategori: "Sneakers",
  harga: 459000,
  hargaCoret: 549000,
  baru: true,
  deskripsi: "...",
  detail: ["...", "..."],
  warna: [
    { nama: "Putih", hex: "#EDEDED", foto: "img/produk/men/sneakers/men_sneakers_white.jpg", galeri: ["..."] }
  ],
  stok: { 39: 5, 40: 8, 41: 10, 42: 7, 43: 6, 44: 4, 45: 2 }
}
```

## Voucher dan ongkir

| Kode | Diskon |
| --- | --- |
| `LANGKAH10` | 10% dari subtotal |
| `MAHASISWA15` | 15% dari subtotal |

| Kurir | Ongkir |
| --- | --- |
| Reguler | Rp15.000 |
| Express | Rp30.000 |
| Ambil di toko | Gratis |

## Penyimpanan data

Semua pembacaan localStorage memakai `try/catch` agar halaman tidak berhenti
saat penyimpanan diblokir browser.

| Key | Isi |
| --- | --- |
| `langkah_keranjang` | `[{ id, ukuran, warna, qty }]` |
| `langkah_wishlist` | `[id]` |
| `langkah_pesanan` | Array objek pesanan lengkap dengan item dan total |

`warna` pada keranjang menyimpan nama warna, bukan kode hex. Data lama yang
masih memakai `size` atau hex dinormalisasi oleh `normalisasiItem()` dan
`infoWarna()` sehingga tetap bisa dibuka.

Stok yang tampil di halaman detail adalah stok dasar pada `data.js` dikurangi
jumlah item yang sudah ada di keranjang untuk produk dan ukuran yang sama.
Tidak ada pengurangan stok permanen karena proyek tidak memakai backend.

## Foto produk dan editorial

Foto produk tersedia di subfolder gender/kategori dan dipetakan lewat
`FOTO_PRODUK` di `js/data.js`. Total ada 36 file, dan setiap file dipakai tepat
satu kali oleh varian produk.

### Foto produk tersedia

```text
img/produk/kids/lari/kids_grey_lari.jpg
img/produk/kids/sandal/kids_pink_sandals.jpg
img/produk/kids/sandal/kids_white_sandals.jpg
img/produk/kids/sneakers/blue_kids_sneakers.jpg
img/produk/kids/sneakers/red_kids_sneakers.jpg
img/produk/kids/sneakers/white_kids_sneakers.jpg

img/produk/men/formal/black_formal_men.jpg
img/produk/men/formal/black_formal_men2.jpg
img/produk/men/formal/brown_formal_men.jpg
img/produk/men/formal/brown_formal_men2.jpg
img/produk/men/lari/men_lari_black.jpg
img/produk/men/lari/men_lari_grey.jpg
img/produk/men/lari/men_lari_lime.jpg
img/produk/men/sandal/blue_men_sandal.jpg
img/produk/men/sandal/brown_men_sandal.jpg
img/produk/men/sandal/white_men_sandal.jpg
img/produk/men/sneakers/men_sneakers_black.jpg
img/produk/men/sneakers/men_sneakers_blue.jpg
img/produk/men/sneakers/men_sneakers_red.jpg
img/produk/men/sneakers/men_sneakers_white.jpg
img/produk/men/sneakers/men_sneakers_yellow.jpg

img/produk/women/formal/women_formal_black.jpg
img/produk/women/formal/women_formal_green.jpg
img/produk/women/formal/women_formal_purple.jpg
img/produk/women/formal/women_formal_red.jpg
img/produk/women/lari/women_black_lari.jpg
img/produk/women/lari/women_toska_lari.jpg
img/produk/women/lari/women_white_lari.jpg
img/produk/women/sandal/women_sandals_black.jpg
img/produk/women/sandal/women_sandals_grey.jpg
img/produk/women/sandal/women_sandals_krem.jpg
img/produk/women/sandal/women_sandals_pink.jpg
img/produk/women/sneakers/women_sneakers_blue.jpg.jpg
img/produk/women/sneakers/women_sneakers_grey.jpg
img/produk/women/sneakers/women_sneakers_pink.jpg.jpg
img/produk/women/sneakers/women_sneakers_purple.jpg.jpg
```

Jika file editorial belum tersedia, `renderFoto()` menampilkan kotak abu-abu
dengan label. Ganti atau tambahkan file dengan nama yang sama untuk memakai
foto asli tanpa mengubah HTML maupun JavaScript.

## Bagian kode penting untuk dijelaskan di video

### `js/data.js`
- `PRODUK` dan `UKURAN`: sumber data produk dan ukuran per gender.
- `FOTO_PRODUK`: memetakan kombinasi slug produk dan warna ke file foto aktual.
- `warnaProduk()` dan `slugTeks()`: membuat objek warna dan jalur fallback foto.
- `stokProduk()`: mengubah array stok menjadi objek per ukuran.
- `formatRupiah()`, `diskonPersen()`, `cariProduk()`, dan `ukuranProduk()`.
- `hitungDiskon()` dan `hitungOngkir()`: perhitungan checkout.
- `HARGA_MIN_DATA` dan `HARGA_MAX_DATA`: batas slider harga.

### `js/storage.js`
- `bacaJSON()` dan `simpanJSON()`: akses localStorage dengan `try/catch`.
- `normalisasiItem()`: migrasi field lama `size` menjadi `ukuran`.
- `tambahKeKeranjang()`: menggabungkan item dengan produk, ukuran, dan warna sama.
- `qtyDiKeranjang()`: menghitung stok yang sudah dipakai di keranjang.
- `toggleWishlist()`, `tambahPesanan()`, dan `buatKodePesanan()`.

### `js/app.js`
- `mountLayout()`: menyisipkan header dan footer ke semua halaman.
- `renderFoto()` dan `isiFotoStatis()`: foto produk dan foto editorial dengan fallback.
- `perbaruiBadge()`: memperbarui jumlah keranjang dan wishlist.
- `initPencarian()` dan `renderSaran()`: saran pencarian navbar dengan jQuery.
- `initWishlistGlobal()`: satu event delegation untuk semua tombol wishlist.
- `kartuProduk()`: markup kartu produk yang dipakai beberapa halaman.
- `initKatalog()`: `produkLolos()`, `urutkan()`, `renderGrid()`,
  `renderPagination()`, `renderChips()`, dan panel filter mobile.
- `initProduk()`: `pilihWarna()`, `renderUkuran()`, `tersedia()`, `tambah()`,
  `renderGaleri()`, dan modal panduan ukuran.
- `initKeranjang()`: `renderDaftar()`, `renderRingkasan()`, `pakaiVoucher()`,
  `validasi()`, dan `buatPesanan()`.
- `initPesanan()`: `kartuPesanan()`, `ubahStatus()`, dan filter status.
- `toast()`: notifikasi dengan animasi jQuery dan fallback.

### `css/style.css`
- Variabel warna, tipografi, jarak, dan radius ada di bagian `:root`.
- Breakpoint utama: 1150px, 1024px, 960px, 760px, dan 520px.
- Komponen utama: header, kartu produk, filter, galeri detail, ringkasan
  keranjang, formulir checkout, dan kartu pesanan.
- Gaya fokus keyboard dan `prefers-reduced-motion` tersedia.

## Alur pengujian manual

1. Buka beranda, cek empat produk baru dan tiga kategori.
2. Buka katalog, coba filter kategori, ukuran, warna, harga, dan sale.
3. Cari nama atau warna, lalu buka detail produk.
4. Pilih warna, pilih ukuran, ubah jumlah, dan tambahkan ke keranjang.
5. Buka keranjang, coba voucher, ubah ongkir, lalu isi checkout.
6. Pastikan pesanan muncul di halaman pesanan dan status bisa dimajukan.
7. Simpan wishlist, buka `katalog.html?wishlist=1`, lalu hapus dari wishlist.
8. Uji tampilan 360px, 768px, dan 1280px tanpa scroll horizontal.

## Deploy ke GitHub Pages

1. Buat repository baru di GitHub, misalnya `langkah-toko-sepatu`.
2. Unggah seluruh isi folder ke branch `main`. Pastikan `index.html` berada di
   root repository.
3. Buka **Settings** -> **Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main`, folder **/ (root)**, lalu klik **Save**.
6. Tunggu beberapa saat. URL akan muncul dalam bentuk
   `https://username.github.io/langkah-toko-sepatu/`.

## Catatan teknis

- Seluruh teks antarmuka berbahasa Indonesia.
- Harga diformat dengan `toLocaleString("id-ID")`.
- Tidak ada merek asli dan tidak ada transaksi pembayaran nyata.
- Checkout hanya menyimpan pesanan di browser, bukan mengirim data ke server.
- Foto produk sudah dipetakan ke subfolder gender/kategori. Kartu kategori memakai foto di `img/kategori/`, sedangkan hero beranda memakai `img/logo/banner.jpeg`.
- Ikon antarmuka dibuat sebagai SVG inline di `js/app.js`.
- Library eksternal utama hanya jQuery 3.7.1. Font Hanken Grotesk dimuat dari
  Google Fonts dan otomatis memakai font sistem jika gagal dimuat.
