/* =========================================================
   data.js - Data produk, voucher, dan fungsi bantu Langkah
   ========================================================= */

// Ukuran sepatu per gender
const UKURAN = {
  men: [39, 40, 41, 42, 43, 44, 45],
  women: [36, 37, 38, 39, 40, 41],
  kids: [28, 29, 30, 31, 32, 33, 34, 35],
};

// Slug sederhana untuk nama file foto
function slugTeks(teks) {
  return String(teks)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Peta foto produk.
const FOTO_PRODUK = {
  "orbit-low|Putih": "img/produk/men/sneakers/men_sneakers_white.jpg",
  "orbit-low|Hitam": "img/produk/men/sneakers/men_sneakers_black.jpg",
  "orbit-low|Biru": "img/produk/men/sneakers/men_sneakers_blue.jpg",

  "volt-street|Merah": "img/produk/men/sneakers/men_sneakers_red.jpg",
  "volt-street|Kuning": "img/produk/men/sneakers/men_sneakers_yellow.jpg",

  "pulse-runner|Hitam": "img/produk/men/lari/men_lari_black.jpg",
  "pulse-runner|Abu": "img/produk/men/lari/men_lari_grey.jpg",
  "trail-pace|Lime": "img/produk/men/lari/men_lari_lime.jpg",

  "office-prime|Hitam": "img/produk/men/formal/black_formal_men.jpg",
  "office-prime|Hitam Doff": "img/produk/men/formal/black_formal_men2.jpg",
  "office-prime|Cokelat": "img/produk/men/formal/brown_formal_men.jpg",
  "office-prime|Cokelat Tua": "img/produk/men/formal/brown_formal_men2.jpg",

  "metro-slide|Biru": "img/produk/men/sandal/blue_men_sandal.jpg",
  "metro-slide|Cokelat": "img/produk/men/sandal/brown_men_sandal.jpg",
  "metro-slide|Putih": "img/produk/men/sandal/white_men_sandal.jpg",

  "aurora-flow|Putih": "img/produk/women/lari/women_white_lari.jpg",
  "aurora-flow|Toska": "img/produk/women/lari/women_toska_lari.jpg",
  "nala-runner|Hitam": "img/produk/women/lari/women_black_lari.jpg",

  "lumi-sneaker|Abu": "img/produk/women/sneakers/women_sneakers_grey.jpg",
  "lumi-sneaker|Biru": "img/produk/women/sneakers/women_sneakers_blue.jpg.jpg",
  "sora-high|Pink": "img/produk/women/sneakers/women_sneakers_pink.jpg.jpg",
  "sora-high|Ungu": "img/produk/women/sneakers/women_sneakers_purple.jpg.jpg",

  "maya-formal|Hitam": "img/produk/women/formal/women_formal_black.jpg",
  "maya-formal|Hijau": "img/produk/women/formal/women_formal_green.jpg",
  "maya-formal|Ungu": "img/produk/women/formal/women_formal_purple.jpg",
  "maya-formal|Merah": "img/produk/women/formal/women_formal_red.jpg",

  "breeze-slip|Hitam": "img/produk/women/sandal/women_sandals_black.jpg",
  "breeze-slip|Abu": "img/produk/women/sandal/women_sandals_grey.jpg",
  "breeze-slip|Krem": "img/produk/women/sandal/women_sandals_krem.jpg",
  "breeze-slip|Pink": "img/produk/women/sandal/women_sandals_pink.jpg",

  "mini-orbit|Biru": "img/produk/kids/sneakers/blue_kids_sneakers.jpg",
  "tiny-trail|Merah": "img/produk/kids/sneakers/red_kids_sneakers.jpg",
  "playground-pro|Putih": "img/produk/kids/sneakers/white_kids_sneakers.jpg",

  "sprint-kids|Abu": "img/produk/kids/lari/kids_grey_lari.jpg",

  "sunny-slide|Pink": "img/produk/kids/sandal/kids_pink_sandals.jpg",
  "sunny-slide|Putih": "img/produk/kids/sandal/kids_white_sandals.jpg",
};

// Membaca warna asli dari nama file foto
function warnaDariFoto(jalur) {
  var namaFile = String(jalur).split("/").pop().toLowerCase();
  var aturan = [
    ["white", "Putih"],
    ["putih", "Putih"],
    ["black", "Hitam"],
    ["hitam", "Hitam"],
    ["blue", "Biru"],
    ["biru", "Biru"],
    ["red", "Merah"],
    ["merah", "Merah"],
    ["yellow", "Kuning"],
    ["kuning", "Kuning"],
    ["grey", "Abu"],
    ["gray", "Abu"],
    ["abu", "Abu"],
    ["lime", "Lime"],
    ["brown", "Cokelat"],
    ["cokelat", "Cokelat"],
    ["green", "Hijau"],
    ["hijau", "Hijau"],
    ["purple", "Ungu"],
    ["ungu", "Ungu"],
    ["pink", "Pink"],
    ["krem", "Krem"],
    ["cream", "Krem"],
    ["toska", "Toska"],
    ["teal", "Toska"],
    ["navy", "Navy"],
    ["orange", "Oranye"],
    ["oranye", "Oranye"],
  ];
  for (var i = 0; i < aturan.length; i++) {
    if (namaFile.indexOf(aturan[i][0]) > -1) return aturan[i][1];
  }
  return "";
}

// Membuat objek warna lengkap dengan jalur foto
function warnaProduk(slugProduk, nama, hex) {
  var kunci = slugProduk + "|" + nama;
  var foto =
    FOTO_PRODUK[kunci] ||
    "img/produk/" + slugProduk + "-" + slugTeks(nama) + ".jpg";
  var warnaFoto = warnaDariFoto(foto) || nama;
  return {
    nama: nama,
    hex: hex,
    warnaLayar: warnaFoto,
    cocok: warnaFoto === nama,
    foto: foto,
    galeri: [foto],
  };
}

// Membuat objek stok dari daftar ukuran dan jumlah
function stokProduk(gender, jumlah) {
  const daftar = UKURAN[gender] || UKURAN.men;
  const hasil = {};
  for (let i = 0; i < daftar.length; i++) {
    hasil[daftar[i]] = jumlah[i] || 0;
  }
  return hasil;
}

// Palet hex yang dipakai berulang
const HEX = {
  putih: "#EDEDED",
  hitam: "#1F1F1F",
  biru: "#2F6FB0",
  navy: "#243B53",
  krem: "#E7DCC8",
  abu: "#9AA1A9",
  hijau: "#5E7A5A",
  merah: "#B8433B",
  cokelat: "#7A553A",
  oranye: "#D97A3A",
  kuning: "#E3B84A",
  toska: "#3AA7A0",
  pink: "#D98AA8",
  ungu: "#6E5A9E",
  lime: "#A7C85A",
};

const PRODUK = [
  {
    id: 1,
    nama: "Orbit Low",
    merk: "Langkah",
    gender: "men",
    kategori: "Sneakers",
    harga: 459000,
    hargaCoret: 549000,
    baru: true,
    deskripsi:
      "Sneakers rendah dengan bantalan empuk untuk aktivitas harian. Bentuknya bersih dan mudah dipadukan dengan berbagai gaya.",
    detail: [
      "Atasan kulit sintetis yang lembut dan mudah dibersihkan.",
      "Bantalan tumit empuk untuk pemakaian sepanjang hari.",
      "Sol karet dengan alur fleksibel dan cengkeraman stabil.",
      "Tersedia dalam tiga pilihan warna netral.",
    ],
    warna: [
      warnaProduk("orbit-low", "Putih", HEX.putih),
      warnaProduk("orbit-low", "Hitam", HEX.hitam),
      warnaProduk("orbit-low", "Biru", HEX.biru),
    ],
    stok: stokProduk("men", [5, 8, 10, 7, 6, 4, 2]),
  },
  {
    id: 2,
    nama: "Pulse Runner",
    merk: "Baseline",
    gender: "men",
    kategori: "Lari",
    harga: 529000,
    hargaCoret: null,
    baru: true,
    deskripsi:
      "Sepatu lari ringan dengan sol tebal yang responsif. Nyaman untuk lari pagi maupun latihan rutin di treadmill.",
    detail: [
      "Bagian atas mesh yang ringan dan cepat kering.",
      "Sol tengah tebal untuk meredam benturan.",
      "Lidah empuk yang tidak menekan punggung kaki.",
      "Bobot ringan untuk jarak tempuh harian.",
    ],
    warna: [
      warnaProduk("pulse-runner", "Hitam", HEX.hitam),
      warnaProduk("pulse-runner", "Abu", HEX.abu),
    ],
    stok: stokProduk("men", [3, 6, 9, 8, 5, 3, 0]),
  },
  {
    id: 3,
    nama: "Metro Slide",
    merk: "Baseline",
    gender: "men",
    kategori: "Sandal",
    harga: 479000,
    hargaCoret: null,
    baru: false,
    deskripsi:
      "Sandal pria dengan tali lebar dan bantalan empuk. Ringan dipakai untuk santai, perjalanan, maupun aktivitas harian.",
    detail: [
      "Tali lebar yang nyaman dan tidak mudah lepas.",
      "Bantalan dalam empuk untuk pemakaian lama.",
      "Sol karet ringan dengan tekstur anti-selip.",
      "Mudah dipadukan dengan gaya kasual.",
    ],
    warna: [
      warnaProduk("metro-slide", "Biru", HEX.biru),
      warnaProduk("metro-slide", "Cokelat", HEX.cokelat),
      warnaProduk("metro-slide", "Putih", HEX.putih),
    ],
    stok: stokProduk("men", [5, 7, 8, 7, 5, 3, 2]),
  },
  {
    id: 4,
    nama: "Trail Pace",
    merk: "Ridge",
    gender: "men",
    kategori: "Lari",
    harga: 569000,
    hargaCoret: 649000,
    baru: false,
    deskripsi:
      "Sepatu lari dengan cengkeraman kuat untuk jalur beragam. Memberi stabilitas saat melangkah di medan yang tidak rata.",
    detail: [
      "Pola sol luar dalam untuk cengkeraman di permukaan kasar.",
      "Pelindung ujung kaki dari benturan ringan.",
      "Bagian tumit diperkuat untuk menahan kaki.",
      "Busa sol tengah yang tetap kenyal setelah lama dipakai.",
    ],
    warna: [warnaProduk("trail-pace", "Lime", HEX.lime)],
    stok: stokProduk("men", [2, 5, 7, 8, 6, 4, 2]),
  },
  {
    id: 5,
    nama: "Office Prime",
    merk: "Mapan",
    gender: "men",
    kategori: "Formal",
    harga: 649000,
    hargaCoret: null,
    baru: false,
    deskripsi:
      "Pantofel dengan finishing halus untuk hari kerja yang panjang. Potongannya rapi dan tetap nyaman dipakai berjam-jam.",
    detail: [
      "Kulit sintetis premium dengan permukaan halus.",
      "Bantalan dalam yang lembut di telapak kaki.",
      "Sol tipis yang ringan namun tidak licin.",
      "Cocok untuk kantor, acara resmi, dan pertemuan.",
    ],
    warna: [
      warnaProduk("office-prime", "Hitam", HEX.hitam),
      warnaProduk("office-prime", "Hitam Doff", HEX.hitam),
      warnaProduk("office-prime", "Cokelat", HEX.cokelat),
      warnaProduk("office-prime", "Cokelat Tua", HEX.cokelat),
    ],
    stok: stokProduk("men", [1, 3, 5, 6, 5, 4, 2]),
  },
  {
    id: 6,
    nama: "Volt Street",
    merk: "Ridge",
    gender: "men",
    kategori: "Sneakers",
    harga: 439000,
    hargaCoret: null,
    baru: true,
    deskripsi:
      "Sneakers kasual dengan warna berani dan sol karet anti-selip. Nyaman dipakai dari kampus sampai waktu santai.",
    detail: [
      "Potongan rendah yang mudah dipadukan.",
      "Sol karet tebal dengan alur anti-selip.",
      "Jahitan ganda pada bagian yang sering tertekuk.",
      "Tersedia dalam warna merah dan kuning.",
    ],
    warna: [
      warnaProduk("volt-street", "Merah", HEX.merah),
      warnaProduk("volt-street", "Kuning", HEX.kuning),
    ],
    stok: stokProduk("men", [5, 6, 8, 7, 6, 4, 2]),
  },
  {
    id: 7,
    nama: "Aurora Flow",
    merk: "Langkah",
    gender: "women",
    kategori: "Lari",
    harga: 499000,
    hargaCoret: 579000,
    baru: false,
    deskripsi:
      "Sepatu lari ringan dengan bantalan lembut untuk langkah harian. Warna cerahnya membuat sesi olahraga terasa lebih ringan.",
    detail: [
      "Upper mesh berpori agar kaki tidak cepat panas.",
      "Busa sol tengah yang empuk dan responsif.",
      "Tumit dibentuk mengikuti anatomi kaki.",
      "Outsole karet ringan dengan alur lentur.",
    ],
    warna: [
      warnaProduk("aurora-flow", "Putih", HEX.putih),
      warnaProduk("aurora-flow", "Toska", HEX.toska),
    ],
    stok: stokProduk("women", [3, 6, 8, 7, 5, 2]),
  },
  {
    id: 8,
    nama: "Lumi Sneaker",
    merk: "Baseline",
    gender: "women",
    kategori: "Sneakers",
    harga: 459000,
    hargaCoret: null,
    baru: true,
    deskripsi:
      "Sneakers bersiluet bersih dengan detail jahitan halus. Mudah dipadukan dengan celana panjang maupun rok.",
    detail: [
      "Bahan upper lembut yang tidak kaku di awal pemakaian.",
      "Insole berlapis busa untuk kenyamanan ekstra.",
      "Sol karet rendah yang ringan.",
      "Tersedia dalam dua warna netral.",
    ],
    warna: [
      warnaProduk("lumi-sneaker", "Abu", HEX.abu),
      warnaProduk("lumi-sneaker", "Biru", HEX.biru),
    ],
    stok: stokProduk("women", [4, 6, 9, 8, 5, 3]),
  },
  {
    id: 9,
    nama: "Sora High",
    merk: "Ridge",
    gender: "women",
    kategori: "Sneakers",
    harga: 549000,
    hargaCoret: null,
    baru: false,
    deskripsi:
      "Sneakers high-top dengan dukungan pergelangan yang mantap. Tampilan tegas untuk gaya kasual sehari-hari.",
    detail: [
      "Potongan tinggi untuk dukungan pergelangan kaki.",
      "Bantalan tebal di bagian lidah dan collar.",
      "Sol karet dengan cengkeraman stabil.",
      "Jahitan kontras sebagai detail sederhana.",
    ],
    warna: [
      warnaProduk("sora-high", "Pink", HEX.pink),
      warnaProduk("sora-high", "Ungu", HEX.ungu),
    ],
    stok: stokProduk("women", [2, 5, 7, 6, 4, 1]),
  },
  {
    id: 10,
    nama: "Maya Formal",
    merk: "Mapan",
    gender: "women",
    kategori: "Formal",
    harga: 589000,
    hargaCoret: null,
    baru: false,
    deskripsi:
      "Sepatu formal wanita dengan ujung runcing dan hak rendah. Rapi untuk kantor tanpa mengorbankan kenyamanan.",
    detail: [
      "Hak rendah yang stabil untuk pemakaian lama.",
      "Bahan kulit sintetis dengan tekstur halus.",
      "Bagian dalam berlapis lembut di tumit.",
      "Cocok dipadukan dengan celana kerja atau rok.",
    ],
    warna: [
      warnaProduk("maya-formal", "Hitam", HEX.hitam),
      warnaProduk("maya-formal", "Hijau", HEX.hijau),
      warnaProduk("maya-formal", "Ungu", HEX.ungu),
      warnaProduk("maya-formal", "Merah", HEX.merah),
    ],
    stok: stokProduk("women", [1, 4, 6, 6, 4, 2]),
  },
  {
    id: 11,
    nama: "Breeze Slip",
    merk: "Langkah",
    gender: "women",
    kategori: "Sandal",
    harga: 199000,
    hargaCoret: 249000,
    baru: false,
    deskripsi:
      "Sandal slip-on ringan dengan tali lebar yang nyaman. Teman santai untuk akhir pekan dan perjalanan singkat.",
    detail: [
      "Tali lebar yang tidak mudah lepas.",
      "Sol empuk dengan tekstur anti-selip.",
      "Ringan dan mudah dimasukkan ke tas.",
      "Tersedia dalam empat pilihan warna.",
    ],
    warna: [
      warnaProduk("breeze-slip", "Hitam", HEX.hitam),
      warnaProduk("breeze-slip", "Abu", HEX.abu),
      warnaProduk("breeze-slip", "Krem", HEX.krem),
      warnaProduk("breeze-slip", "Pink", HEX.pink),
    ],
    stok: stokProduk("women", [6, 8, 10, 10, 8, 5]),
  },
  {
    id: 12,
    nama: "Nala Runner",
    merk: "Baseline",
    gender: "women",
    kategori: "Lari",
    harga: 519000,
    hargaCoret: null,
    baru: true,
    deskripsi:
      "Sepatu lari dengan busa ringan yang membantu langkah tetap efisien. Cocok untuk lari santai maupun latihan interval.",
    detail: [
      "Busa sol tengah ringan dengan pantulan baik.",
      "Bagian atas mesh dengan panel penguat di sisi.",
      "Lidah tipis yang tidak menambah panas.",
      "Sol luar karet dengan pola cengkeraman.",
    ],
    warna: [warnaProduk("nala-runner", "Hitam", HEX.hitam)],
    stok: stokProduk("women", [3, 6, 8, 8, 5, 2]),
  },
  {
    id: 13,
    nama: "Mini Orbit",
    merk: "Langkah",
    gender: "kids",
    kategori: "Sneakers",
    harga: 329000,
    hargaCoret: 379000,
    baru: false,
    deskripsi:
      "Sneakers anak dengan tali elastis agar mudah dipakai sendiri. Ringan dan tidak membuat kaki cepat lelah.",
    detail: [
      "Tali elastis yang mudah dikenakan anak.",
      "Bagian ujung diperkuat dari benturan.",
      "Insole lembut dan bisa dilepas.",
      "Sol karet fleksibel untuk bermain.",
    ],
    warna: [warnaProduk("mini-orbit", "Biru", HEX.biru)],
    stok: stokProduk("kids", [5, 7, 9, 8, 7, 6, 4, 2]),
  },
  {
    id: 14,
    nama: "Sprint Kids",
    merk: "Baseline",
    gender: "kids",
    kategori: "Lari",
    harga: 359000,
    hargaCoret: null,
    baru: true,
    deskripsi:
      "Sepatu lari anak yang ringan dan mudah dibersihkan. Nyaman untuk olahraga sekolah maupun bermain di luar.",
    detail: [
      "Upper mesh ringan yang cepat kering.",
      "Sol empuk untuk meredam langkah.",
      "Perekat yang kuat dan mudah dibuka.",
      "Warna netral yang mudah dipadukan.",
    ],
    warna: [warnaProduk("sprint-kids", "Abu", HEX.abu)],
    stok: stokProduk("kids", [4, 6, 8, 8, 6, 5, 3, 1]),
  },
  {
    id: 15,
    nama: "Tiny Trail",
    merk: "Ridge",
    gender: "kids",
    kategori: "Sneakers",
    harga: 349000,
    hargaCoret: null,
    baru: false,
    deskripsi:
      "Sneakers anak dengan sol tebal dan cengkeraman baik. Siap menemani petualangan kecil di taman dan jalanan.",
    detail: [
      "Sol karet tebal dengan alur anti-selip.",
      "Bagian tumit empuk untuk kenyamanan.",
      "Bahan mudah dibersihkan dengan kain lembap.",
      "Tutup perekat yang praktis untuk anak.",
    ],
    warna: [warnaProduk("tiny-trail", "Merah", HEX.merah)],
    stok: stokProduk("kids", [3, 5, 7, 8, 7, 5, 4, 2]),
  },
  {
    id: 17,
    nama: "Sunny Slide",
    merk: "Langkah",
    gender: "kids",
    kategori: "Sandal",
    harga: 159000,
    hargaCoret: null,
    baru: true,
    deskripsi:
      "Sandal anak berwarna cerah dengan tali lebar yang nyaman. Ringan dipakai di rumah, pantai, atau jalan sore.",
    detail: [
      "Tali lebar yang lembut di kulit.",
      "Sol empuk dan mudah dibersihkan.",
      "Ringan sehingga mudah dibawa.",
      "Tersedia dalam dua warna ceria.",
    ],
    warna: [
      warnaProduk("sunny-slide", "Pink", HEX.pink),
      warnaProduk("sunny-slide", "Putih", HEX.putih),
    ],
    stok: stokProduk("kids", [7, 9, 10, 10, 9, 8, 6, 3]),
  },
  {
    id: 18,
    nama: "Playground Pro",
    merk: "Ridge",
    gender: "kids",
    kategori: "Sneakers",
    harga: 369000,
    hargaCoret: 419000,
    baru: false,
    deskripsi:
      "Sneakers anak dengan sol lentur dan bahan yang kuat. Dirancang untuk bergerak bebas sepanjang hari.",
    detail: [
      "Sol lentur yang mengikuti gerakan kaki.",
      "Bahan upper tahan gesekan saat bermain.",
      "Bantalan tumit untuk lompat dan berlari.",
      "Tali elastis dengan pengunci sederhana.",
    ],
    warna: [warnaProduk("playground-pro", "Putih", HEX.putih)],
    stok: stokProduk("kids", [4, 6, 8, 8, 7, 5, 3, 1]),
  },
];

// Voucher yang bisa dipakai saat checkout
const VOUCHER = {
  LANGKAH10: { tipe: "persen", nilai: 10, label: "Diskon 10%" },
  MAHASISWA15: { tipe: "persen", nilai: 15, label: "Diskon 15%" },
};

const HARGA_MIN_DATA = Math.min.apply(
  null,
  PRODUK.map(function (p) {
    return hargaAkhir(p);
  }),
);
const HARGA_MAX_DATA = Math.max.apply(
  null,
  PRODUK.map(function (p) {
    return hargaAkhir(p);
  }),
);

// Format angka ke Rupiah
function formatRupiah(angka) {
  return "Rp" + Number(angka).toLocaleString("id-ID");
}

// Harga setelah diskon
function hargaAkhir(p) {
  return p.hargaCoret && p.hargaCoret > p.harga ? p.harga : p.harga;
}

// Persen diskon dari harga coret
function diskonPersen(p) {
  if (!p.hargaCoret || p.hargaCoret <= p.harga) return 0;
  return Math.round(((p.hargaCoret - p.harga) / p.hargaCoret) * 100);
}

// Cari produk berdasarkan id
function cariProduk(id) {
  return (
    PRODUK.find(function (p) {
      return p.id === Number(id);
    }) || null
  );
}

// Ambil parameter URL
function getParam(nama) {
  return new URLSearchParams(window.location.search).get(nama);
}

// Label gender untuk teks antarmuka
function labelGender(gender) {
  if (gender === "men") return "Men";
  if (gender === "women") return "Women";
  if (gender === "kids") return "Kids";
  if (gender === "unisex") return "Unisex";
  return "";
}

// Jenis produk otomatis dari kategori dan gender
function jenisProduk(p) {
  var dasar =
    p.kategori === "Sandal" ? "Sandal" : "Sepatu " + p.kategori.toLowerCase();
  return dasar + " " + labelGender(p.gender);
}

// Daftar ukuran sesuai gender produk
function ukuranProduk(p) {
  if (p.gender === "unisex") {
    return UKURAN.men
      .concat(
        UKURAN.women.filter(function (u) {
          return UKURAN.men.indexOf(u) === -1;
        }),
      )
      .sort(function (a, b) {
        return a - b;
      });
  }
  return UKURAN[p.gender] || UKURAN.men;
}

// Hitung diskon voucher
function hitungDiskon(kode, subtotal) {
  var v = VOUCHER[String(kode).toUpperCase()];
  if (!v) return 0;
  if (v.tipe === "persen") return Math.round((subtotal * v.nilai) / 100);
  return 0;
}

// Hitung ongkir
function hitungOngkir(kurir) {
  if (kurir === "reguler") return 15000;
  if (kurir === "express") return 30000;
  if (kurir === "ambil") return 0;
  return 0;
}
