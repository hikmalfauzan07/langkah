// Helper penyimpanan localStorage untuk keranjang, wishlist, dan pesanan
const KEY_KERANJANG = "langkah_keranjang";
const KEY_WISHLIST = "langkah_wishlist";
const KEY_PESANAN = "langkah_pesanan";

// Baca JSON dengan try/catch agar data rusak tidak membuat error
function bacaJSON(key, fallback) {
  try {
    var raw = localStorage.getItem(key);
    if (!raw) return fallback;
    var data = JSON.parse(raw);
    return data === null || data === undefined ? fallback : data;
  } catch (err) {
    console.warn("Gagal membaca localStorage:", key, err);
    return fallback;
  }
}

// Simpan JSON dengan try/catch
function simpanJSON(key, nilai) {
  try {
    localStorage.setItem(key, JSON.stringify(nilai));
    return true;
  } catch (err) {
    console.warn("Gagal menyimpan localStorage:", key, err);
    return false;
  }
}

// Samakan bentuk item lama yang masih memakai properti size
function normalisasiItem(item) {
  if (!item || typeof item !== "object") return null;
  var ukuran = item.ukuran !== undefined ? item.ukuran : item.size;
  return {
    id: Number(item.id),
    ukuran: Number(ukuran),
    warna: item.warna ? String(item.warna) : "",
    qty: Math.max(1, Number(item.qty) || 1)
  };
}

// ---- Keranjang ----
function getKeranjang() {
  var data = bacaJSON(KEY_KERANJANG, []);
  if (!Array.isArray(data)) return [];
  return data
    .map(normalisasiItem)
    .filter(function (item) {
      return item && item.id && item.ukuran;
    });
}

function setKeranjang(items) {
  return simpanJSON(KEY_KERANJANG, items.map(normalisasiItem).filter(Boolean));
}

// Tambah item; item identik (id + ukuran + warna) digabung jumlahnya
function tambahKeKeranjang(id, ukuran, warna, qty) {
  var items = getKeranjang();
  var jumlah = Math.max(1, Number(qty) || 1);
  var ada = null;
  for (var i = 0; i < items.length; i++) {
    if (
      items[i].id === Number(id) &&
      Number(items[i].ukuran) === Number(ukuran) &&
      items[i].warna === warna
    ) {
      ada = items[i];
      break;
    }
  }
  if (ada) {
    ada.qty += jumlah;
  } else {
    items.push({ id: Number(id), ukuran: Number(ukuran), warna: warna, qty: jumlah });
  }
  setKeranjang(items);
  return items;
}

function hapusItemKeranjang(index) {
  var items = getKeranjang();
  if (index < 0 || index >= items.length) return items;
  items.splice(index, 1);
  setKeranjang(items);
  return items;
}

function kosongkanKeranjang() {
  setKeranjang([]);
}

// Total jumlah item (untuk badge navbar)
function jumlahItemKeranjang() {
  return getKeranjang().reduce(function (total, item) {
    return total + (Number(item.qty) || 0);
  }, 0);
}

// Hitung jumlah item di keranjang untuk produk+ukuran+warna tertentu
function qtyDiKeranjang(id, ukuran, warna) {
  return getKeranjang().reduce(function (total, item) {
    if (
      item.id === Number(id) &&
      Number(item.ukuran) === Number(ukuran) &&
      (!warna || item.warna === warna)
    ) {
      return total + (Number(item.qty) || 0);
    }
    return total;
  }, 0);
}

// ---- Wishlist ----
function getWishlist() {
  var data = bacaJSON(KEY_WISHLIST, []);
  return Array.isArray(data) ? data.map(Number) : [];
}

function setWishlist(list) {
  return simpanJSON(KEY_WISHLIST, list);
}

function toggleWishlist(id) {
  var list = getWishlist();
  var numId = Number(id);
  var idx = list.indexOf(numId);
  if (idx > -1) {
    list.splice(idx, 1);
    setWishlist(list);
    return false;
  }
  list.push(numId);
  setWishlist(list);
  return true;
}

function adaDiWishlist(id) {
  return getWishlist().indexOf(Number(id)) > -1;
}

function jumlahWishlist() {
  return getWishlist().length;
}

// ---- Pesanan ----
function getPesanan() {
  var data = bacaJSON(KEY_PESANAN, []);
  return Array.isArray(data) ? data : [];
}

function simpanPesanan(pesanan) {
  return simpanJSON(KEY_PESANAN, pesanan);
}

function tambahPesanan(objekPesanan) {
  var list = getPesanan();
  list.unshift(objekPesanan);
  simpanPesanan(list);
  return list;
}

// Buat kode unik pesanan
function buatKodePesanan() {
  var angka = String(Date.now()).slice(-6) + Math.floor(Math.random() * 90 + 10);
  return "LGK" + angka;
}
