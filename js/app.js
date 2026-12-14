/* =========================================================
   app.js - Logika bersama dan logika per halaman Langkah
   Halaman dipilih lewat document.body.dataset.page.
   ========================================================= */
(function () {
  "use strict";

  var $ = window.jQuery;

  /* ---------------- Utilitas ---------------- */

  function el(id) {
    return document.getElementById(id);
  }

  function elAll(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  function esc(str) {
    return String(str == null ? "" : str).replace(/[&<>"']/g, function (c) {
      if (c === "&") return "&amp;";
      if (c === "<") return "&lt;";
      if (c === ">") return "&gt;";
      if (c === '"') return "&quot;";
      return "&#39;";
    });
  }

  function bacaParam(nama) {
    return new URLSearchParams(window.location.search).get(nama);
  }

  function unik(arr) {
    return arr.filter(function (v, i) {
      return arr.indexOf(v) === i;
    });
  }

  function labelKurir(kode) {
    var map = { reguler: "Reguler", express: "Express", ambil: "Ambil di toko" };
    return map[kode] || kode;
  }

  function formatTanggal(iso) {
    try {
      return new Intl.DateTimeFormat("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      }).format(new Date(iso));
    } catch (e) {
      return String(iso);
    }
  }

  function daftarKategori(gender) {
    return unik(PRODUK.filter(function (p) {
      return !gender || p.gender === gender;
    }).map(function (p) { return p.kategori; }));
  }

  function daftarWarna() {
    var map = {};
    PRODUK.forEach(function (p) {
      p.warna.forEach(function (w) {
        if (!w.cocok) return;
        if (!map[w.nama]) map[w.nama] = w.hex;
      });
    });
    return Object.keys(map).map(function (nama) {
      return { nama: nama, hex: map[nama] };
    });
  }

  /* ---------------- Ikon antarmuka ---------------- */

  function ikon(nama) {
    var buka = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">';
    var isi = "";
    if (nama === "cari") {
      isi = '<circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path>';
    } else if (nama === "hati") {
      isi = '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8z"></path>';
    } else if (nama === "tas") {
      isi = '<path d="M6 8h12l1 12H5L6 8z"></path><path d="M9 8V6a3 3 0 0 1 6 0v2"></path>';
    } else if (nama === "kotak") {
      isi = '<path d="M21 8.5 12 3 3 8.5v7L12 21l9-5.5v-7z"></path><path d="m3 8.5 9 5.5 9-5.5"></path><path d="M12 14v7"></path>';
    } else if (nama === "menu") {
      isi = '<path d="M4 7h16"></path><path d="M4 12h16"></path><path d="M4 17h16"></path>';
    } else if (nama === "tutup") {
      isi = '<path d="m6 6 12 12"></path><path d="m18 6-12 12"></path>';
    } else if (nama === "filter") {
      isi = '<path d="M4 6h16"></path><path d="M7 12h10"></path><path d="M10 18h4"></path>';
    } else if (nama === "panah") {
      isi = '<path d="m9 6 6 6-6 6"></path>';
    } else if (nama === "kiri") {
      isi = '<path d="m15 6-6 6 6 6"></path>';
    } else if (nama === "centang") {
      isi = '<path d="m5 12 4 4L19 6"></path>';
    } else if (nama === "info") {
      isi = '<circle cx="12" cy="12" r="9"></circle><path d="M12 11v5"></path><path d="M12 8h.01"></path>';
    } else if (nama === "truk") {
      isi = '<path d="M3 6h11v10H3z"></path><path d="M14 9h4l3 3v4h-7z"></path><circle cx="7" cy="18" r="2"></circle><circle cx="17" cy="18" r="2"></circle>';
    } else if (nama === "tukar") {
      isi = '<path d="M4 8h14"></path><path d="m15 5 3 3-3 3"></path><path d="M20 16H6"></path><path d="m9 13-3 3 3 3"></path>';
    } else if (nama === "kunci") {
      isi = '<rect x="5" y="10" width="14" height="10" rx="2"></rect><path d="M8 10V7a4 4 0 0 1 8 0v3"></path>';
    } else if (nama === "instagram") {
      isi = '<rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4.2"></circle><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"></circle>';
    } else if (nama === "facebook") {
      isi = '<path d="M18 3h-3a5 5 0 0 0-5 5v3H7v4h3v6h4v-6h3l1-4h-4V8a1 1 0 0 1 1-1h3z"></path>';
    } else if (nama === "youtube") {
      isi = '<path d="M22 8.2a2.7 2.7 0 0 0-1.9-1.9C18.4 5.8 12 5.8 12 5.8s-6.4 0-8.1.5A2.7 2.7 0 0 0 2 8.2 28 28 0 0 0 1.6 12 28 28 0 0 0 2 15.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 8.1.5 8.1.5s6.4 0 8.1-.5a2.7 2.7 0 0 0 1.9-1.9 28 28 0 0 0 .4-3.8 28 28 0 0 0-.4-3.8z"></path><path d="m10 15 5.2-3L10 9z" fill="currentColor" stroke="none"></path>';
    }
    return buka + isi + "</svg>";
  }

  /* ---------------- Foto dan fallback ---------------- */

  function renderFoto(src, alt, opsi) {
    var o = opsi || {};
    var label = o.label || "Foto produk";
    var kelas = "foto" + (o.kelas ? " " + o.kelas : "");
    var loading = o.eager ? "eager" : "lazy";
    return (
      '<div class="' + kelas + '">' +
      '<img src="' + esc(src) + '" alt="' + esc(alt) + '" loading="' + loading + '" width="800" height="1000" ' +
      'onerror="this.classList.add(\'is-missing\')">' +
      '<span class="foto-placeholder" aria-hidden="true"><span>' + esc(label) + "</span></span>" +
      "</div>"
    );
  }

  function isiFotoStatis(root) {
    elAll("[data-foto-src]", root).forEach(function (node) {
      if (node.dataset.fotoSiap === "1") return;
      node.innerHTML = renderFoto(node.dataset.fotoSrc, node.dataset.fotoAlt || "", {
        label: node.dataset.fotoLabel || "Foto",
        kelas: node.dataset.fotoKelas || "",
        eager: node.dataset.fotoEager === "1"
      });
      node.dataset.fotoSiap = "1";
    });
  }

  /* ---------------- Toast ---------------- */

  function toast(pesan, tipe) {
    var wrap = el("toastWrap");
    if (!wrap) return;
    var div = document.createElement("div");
    div.className = "toast" + (tipe ? " toast-" + tipe : "");
    div.textContent = pesan;
    wrap.appendChild(div);
    setTimeout(function () {
      div.classList.add("is-out");
      setTimeout(function () { div.remove(); }, 220);
    }, 2800);
  }

  /* ---------------- Header, footer, badge ---------------- */

  function dropdown(gender, label) {
    var kategori = daftarKategori(gender);
    var isi = '<li><a href="katalog.html?gender=' + gender + '">Semua ' + label + "</a></li>";
    kategori.forEach(function (k) {
      isi += '<li><a href="katalog.html?gender=' + gender + "&kategori=" + encodeURIComponent(k) + '">' + esc(k) + "</a></li>";
    });
    return (
      '<li class="nav-item has-dropdown">' +
      '<a class="nav-link" data-nav="' + gender + '" href="katalog.html?gender=' + gender + '">' + label + "</a>" +
      '<div class="dropdown"><ul>' + isi + "</ul></div>" +
      "</li>"
    );
  }

  function headerHTML() {
    return (
      '<div class="info-bar"><div class="container info-inner">' +
      '<span class="info-promo">' + ikon("truk") + "<span><strong>Gratis ongkir</strong> se-Indonesia!</span></span>" +
      '<span class="info-links"><a href="pesanan.html">Lacak pesanan</a><a href="katalog.html?sale=1">Promo minggu ini</a></span>' +
      "</div></div>" +
      '<header class="site-head">' +
      '<div class="container main-header">' +
      '<button class="menu-btn" id="btnMenu" type="button" aria-label="Buka menu" aria-controls="mobileDrawer" aria-expanded="false">' + ikon("menu") + "</button>" +
      '<a class="logo" href="index.html" aria-label="Langkah, ke beranda"><span class="logo-mark"><img src="img/logo/logo.png" alt=""></span><span>Langkah</span></a>' +
      '<form class="search-box nav-search" action="katalog.html" method="get" role="search">' +
      '<label class="sr-only" for="navSearch">Cari sepatu</label>' +
      '<button class="search-icon" type="submit" aria-label="Cari sepatu">' + ikon("cari") + "</button>" +
      '<input class="js-cari-nav" id="navSearch" type="search" name="q" placeholder="Cari sepatu" autocomplete="off" aria-autocomplete="list" aria-controls="navSearchResults">' +
      '<div class="search-results" id="navSearchResults" role="listbox"></div>' +
      "</form>" +
      '<div class="nav-tools">' +
      '<a class="tool-link" href="katalog.html?wishlist=1" aria-label="Wishlist">' + ikon("hati") + '<span class="tool-count" data-wishlist-count hidden>0</span></a>' +
      '<a class="tool-link" href="keranjang.html" aria-label="Keranjang">' + ikon("tas") + '<span class="tool-count" data-cart-count hidden>0</span></a>' +
      '<a class="tool-link tool-orders" href="pesanan.html" aria-label="Pesanan">' + ikon("kotak") + '<span>Pesanan</span></a>' +
      "</div></div>" +
      '<nav class="main-nav" aria-label="Navigasi utama"><div class="container"><ul class="nav-list">' +
      '<li class="nav-item"><a class="nav-link" data-nav="home" href="index.html">Home</a></li>' +
      dropdown("men", "Men") + dropdown("women", "Women") + dropdown("kids", "Kids") +
      '<li class="nav-item"><a class="nav-link nav-sale" data-nav="sale" href="katalog.html?sale=1">Sale</a></li>' +
      "</ul></div></nav>" +
      "</header>" +
      '<div class="drawer-overlay" id="drawerOverlay" hidden></div>' +
      '<aside class="mobile-drawer" id="mobileDrawer" aria-label="Menu seluler" aria-hidden="true">' +
      '<div class="drawer-head"><span class="logo"><span class="logo-mark"><img src="img/logo/logo.png" alt=""></span><span>Langkah</span></span>' +
      '<button class="drawer-close" id="drawerClose" type="button" aria-label="Tutup menu">' + ikon("tutup") + "</button></div>" +
      '<form class="search-box drawer-search" action="katalog.html" method="get" role="search">' +
      '<label class="sr-only" for="drawerSearch">Cari sepatu</label>' +
      '<button class="search-icon" type="submit" aria-label="Cari sepatu">' + ikon("cari") + "</button>" +
      '<input class="js-cari-nav" id="drawerSearch" type="search" name="q" placeholder="Cari sepatu" autocomplete="off" aria-autocomplete="list">' +
      '<div class="search-results" role="listbox"></div>' +
      "</form>" +
      '<nav aria-label="Menu seluler utama"><ul class="drawer-links">' +
      '<li><a href="index.html">Home</a></li>' +
      '<li><a href="katalog.html?gender=men">Men</a></li>' +
      '<li><a href="katalog.html?gender=women">Women</a></li>' +
      '<li><a href="katalog.html?gender=kids">Kids</a></li>' +
      '<li><a href="katalog.html?sale=1">Sale</a></li>' +
      '<li><a href="katalog.html">Semua sepatu</a></li>' +
      '<li><a href="katalog.html?wishlist=1">Wishlist</a></li>' +
      '<li><a href="keranjang.html">Keranjang</a></li>' +
      '<li><a href="pesanan.html">Pesanan</a></li>' +
      "</ul></nav></aside>"
    );
  }

  function footerHTML() {
    return (
      '<footer class="site-footer"><div class="container footer-simple">' +
      '<div class="footer-social" aria-hidden="true">' +
      "<span>" + ikon("instagram") + "</span>" +
      "<span>" + ikon("facebook") + "</span>" +
      "<span>" + ikon("youtube") + "</span>" +
      "</div>" +
      '<nav class="footer-nav" aria-label="Navigasi footer">' +
      '<a href="index.html">Home</a>' +
      '<a href="katalog.html?gender=men">Men</a>' +
      '<a href="katalog.html?gender=women">Women</a>' +
      '<a href="katalog.html?gender=kids">Kids</a>' +
      '<a href="katalog.html?sale=1">Sale</a>' +
      "</nav>" +
      '<p class="footer-copy">2026 Langkah by Hikmal. All Right Reserved.</p>' +
      "</div></footer>"
    );
  }

  function mountLayout() {
    var header = el("siteHeader");
    var footer = el("siteFooter");
    if (header) header.innerHTML = headerHTML();
    if (footer) footer.innerHTML = footerHTML();
  }

  function pasangIkonStatis() {
    var closeFilter = el("closeFilter");
    if (closeFilter) closeFilter.innerHTML = ikon("tutup");
    var sizeClose = el("sizeGuideClose");
    if (sizeClose) sizeClose.innerHTML = ikon("tutup");
    var wishIcon = document.querySelector("#detailWish .wish-icon");
    if (wishIcon) wishIcon.innerHTML = ikon("hati");
  }

  function perbaruiBadge() {
    var jumlah = jumlahItemKeranjang();
    var wish = jumlahWishlist();
    elAll("[data-cart-count]").forEach(function (node) {
      node.textContent = jumlah;
      node.hidden = jumlah === 0;
      node.setAttribute("aria-label", "Jumlah item di keranjang: " + jumlah);
    });
    elAll("[data-wishlist-count]").forEach(function (node) {
      node.textContent = wish;
      node.hidden = wish === 0;
      node.setAttribute("aria-label", "Jumlah item wishlist: " + wish);
    });
  }

  function tandaiMenuAktif() {
    var page = document.body.dataset.page;
    var gender = bacaParam("gender") || "";
    var sale = bacaParam("sale") === "1";
    elAll(".main-nav .nav-link[data-nav]").forEach(function (link) {
      var cocok = false;
      if (page === "beranda" && link.dataset.nav === "home") cocok = true;
      if (page === "katalog") {
        if (sale && link.dataset.nav === "sale") cocok = true;
        if (!sale && link.dataset.nav === gender) cocok = true;
      }
      link.classList.toggle("is-active", cocok);
      if (cocok) link.setAttribute("aria-current", "page");
    });
  }

  function bukaDrawer() {
    var drawer = el("mobileDrawer");
    var overlay = el("drawerOverlay");
    var btn = el("btnMenu");
    if (!drawer || !overlay) return;
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    overlay.hidden = false;
    document.body.classList.add("no-scroll");
    if (btn) btn.setAttribute("aria-expanded", "true");
    var close = el("drawerClose");
    if (close) close.focus();
  }

  function tutupDrawer() {
    var drawer = el("mobileDrawer");
    var overlay = el("drawerOverlay");
    var btn = el("btnMenu");
    if (!drawer || !overlay) return;
    var wasOpen = drawer.classList.contains("is-open");
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    overlay.hidden = true;
    document.body.classList.remove("no-scroll");
    if (btn) {
      btn.setAttribute("aria-expanded", "false");
      if (wasOpen) btn.focus();
    }
  }

  /* ---------------- Pencarian navbar ---------------- */

  function saranProduk(q) {
    var kata = q.trim().toLowerCase();
    if (!kata) return [];
    return PRODUK.filter(function (p) {
      var teks = (p.nama + " " + p.merk + " " + p.kategori + " " + labelGender(p.gender) + " " +
        p.warna.map(function (w) { return w.nama; }).join(" ")).toLowerCase();
      return teks.indexOf(kata) > -1;
    }).slice(0, 5);
  }

  function renderSaran(q) {
    var hasil = saranProduk(q);
    if (!q.trim()) {
      return '<p class="search-empty">Ketik nama, kategori, atau warna sepatu.</p>';
    }
    if (!hasil.length) {
      return '<p class="search-empty">Tidak ada hasil untuk "' + esc(q) + '".</p>';
    }
    return hasil.map(function (p) {
      return (
        '<a class="search-item" href="produk.html?id=' + p.id + '" role="option">' +
        '<span class="search-item-text"><strong>' + esc(p.nama) + "</strong><small>" + esc(jenisProduk(p)) + "</small></span>" +
        '<span class="search-item-price">' + formatRupiah(p.harga) + "</span></a>"
      );
    }).join("");
  }

  function initPencarian() {
    if ($) {
      $(".js-cari-nav")
        .on("focus", function () {
          var box = this.closest(".search-box");
          var out = box.querySelector(".search-results");
          out.innerHTML = renderSaran(this.value);
          out.classList.add("is-open");
        })
        .on("input", function () {
          var box = this.closest(".search-box");
          var out = box.querySelector(".search-results");
          out.innerHTML = renderSaran(this.value);
          out.classList.add("is-open");
        })
        .on("keydown", function (e) {
          if (e.key === "Escape") {
            this.closest(".search-box").querySelector(".search-results").classList.remove("is-open");
            this.blur();
          }
        });
      $(document).on("click", function (e) {
        if (!e.target.closest(".search-box")) {
          $(".search-results").removeClass("is-open");
        }
      });
    } else {
      elAll(".js-cari-nav").forEach(function (input) {
        input.addEventListener("focus", function () {
          var out = this.closest(".search-box").querySelector(".search-results");
          out.innerHTML = renderSaran(this.value);
          out.classList.add("is-open");
        });
        input.addEventListener("input", function () {
          var out = this.closest(".search-box").querySelector(".search-results");
          out.innerHTML = renderSaran(this.value);
          out.classList.add("is-open");
        });
      });
    }
  }

  /* ---------------- Wishlist global ---------------- */

  function initWishlistGlobal() {
    document.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-wish]");
      if (!btn) return;
      e.preventDefault();
      e.stopPropagation();
      var id = Number(btn.dataset.wish);
      var aktif = toggleWishlist(id);
      elAll('[data-wish="' + id + '"]').forEach(function (b) {
        b.classList.toggle("is-active", aktif);
        b.setAttribute("aria-pressed", aktif ? "true" : "false");
        b.setAttribute("aria-label", (aktif ? "Hapus " : "Simpan ") + (b.dataset.wishNama || "produk") + (aktif ? " dari wishlist" : " ke wishlist"));
      });
      var label = el("detailWishText");
      if (label && btn.id === "detailWish") {
        label.textContent = aktif ? "Tersimpan di wishlist" : "Simpan ke wishlist";
      }
      var galleryLabel = el("detailWishLabel");
      if (galleryLabel && btn.id === "detailWish") {
        galleryLabel.textContent = aktif ? "Tersimpan di wishlist" : "Wishlist";
      }
      perbaruiBadge();
      toast(aktif ? "Ditambahkan ke wishlist" : "Dihapus dari wishlist", aktif ? "ok" : "");
      document.dispatchEvent(new CustomEvent("wishlist:changed", { detail: { id: id, aktif: aktif } }));
    });
  }

  /* ---------------- Kartu produk ---------------- */

  function hargaCoretHTML(p) {
    if (!p.hargaCoret || p.hargaCoret <= p.harga) return "";
    return '<span class="price-old">' + formatRupiah(p.hargaCoret) + "</span>";
  }

  function kartuProduk(p, warnaTampil) {
    var diskon = diskonPersen(p);
    var badge = "";
    if (p.baru) badge = '<span class="badge">Baru</span>';
    else if (diskon) badge = '<span class="badge badge-sale">-' + diskon + "%</span>";
    var aktif = adaDiWishlist(p.id);
    var w = warnaTampil || p.warna[0];
    var foto = w.foto;
    return (
      '<article class="product-card" data-id="' + p.id + '">' +
      '<a class="card-link" href="produk.html?id=' + p.id + '" aria-label="Lihat detail ' + esc(p.nama) + '">' +
      '<div class="card-media">' + renderFoto(foto, "Sepatu " + p.nama + " warna " + (w.warnaLayar || w.nama), { label: "Foto " + p.nama }) + badge + "</div>" +
      '<div class="card-body">' +
      '<h3 class="card-name">' + esc(p.nama) + "</h3>" +
      '<p class="card-type">' + esc(jenisProduk(p)) + "</p>" +
      '<p class="card-colors">' + p.warna.length + " warna</p>" +
      '<div class="card-price"><span class="price-now' + (diskon ? " is-sale" : "") + '">' + formatRupiah(p.harga) + "</span>" + hargaCoretHTML(p) + "</div>" +
      "</div></a>" +
      '<button class="wish-btn' + (aktif ? " is-active" : "") + '" type="button" data-wish="' + p.id + '" data-wish-nama="' + esc(p.nama) + '" aria-pressed="' + (aktif ? "true" : "false") + '" aria-label="' + (aktif ? "Hapus " : "Simpan ") + esc(p.nama) + (aktif ? " dari wishlist" : " ke wishlist") + '">' + ikon("hati") + "</button>" +
      "</article>"
    );
  }

  /* =========================================================
     BERANDA
     ========================================================= */
  function initBeranda() {
    var baru = PRODUK.filter(function (p) {
      return p.baru && p.warna && p.warna[0] && p.warna[0].foto;
    }).slice(0, 4);
    var grid = el("gridBaru");
    if (grid) grid.innerHTML = baru.map(function (p) { return kartuProduk(p); }).join("");
  }

  /* =========================================================
     KATALOG
     ========================================================= */
  function initKatalog() {
    var semuaUkuran = unik(PRODUK.reduce(function (arr, p) {
      return arr.concat(ukuranProduk(p));
    }, [])).sort(function (a, b) { return a - b; });

    var state = {
      gender: bacaParam("gender") || "",
      kategori: [],
      ukuran: [],
      warna: [],
      min: HARGA_MIN_DATA,
      max: HARGA_MAX_DATA,
      sale: bacaParam("sale") === "1",
      q: bacaParam("q") || "",
      wishlist: bacaParam("wishlist") === "1",
      urut: "default",
      halaman: 1,
      perHalaman: 12
    };

    if (state.gender && ["men", "women", "kids"].indexOf(state.gender) === -1) state.gender = "";
    if (bacaParam("kategori")) state.kategori = [bacaParam("kategori")];

    function ukuranTersedia() {
      if (state.gender) return UKURAN[state.gender];
      return semuaUkuran;
    }

    function judulHalaman() {
      if (state.wishlist) return "Wishlist";
      if (state.sale) return state.gender ? "Sepatu sale " + labelGender(state.gender) : "Sepatu diskon";
      if (state.gender) return "Sepatu " + labelGender(state.gender);
      return "Semua sepatu";
    }

    function renderKepala() {
      var judul = judulHalaman();
      var t = el("katalogTitle");
      if (t) t.textContent = judul;
      document.title = judul + " - Langkah";
      var crumb = el("crumbSekarang");
      if (crumb) crumb.textContent = judul;
    }

    function renderFilterKategori() {
      var box = el("filterKategori");
      if (!box) return;
      box.innerHTML = daftarKategori(state.gender).map(function (k) {
        var cek = state.kategori.indexOf(k) > -1;
        return '<label class="check-row"><input type="checkbox" data-kategori="' + esc(k) + '"' + (cek ? " checked" : "") + '><span>' + esc(k) + "</span></label>";
      }).join("");
    }

    function renderFilterUkuran() {
      var box = el("filterUkuran");
      if (!box) return;
      var daftar = ukuranTersedia();
      box.innerHTML = daftar.map(function (uk) {
        var aktif = state.ukuran.indexOf(uk) > -1;
        return '<button class="size-btn' + (aktif ? " is-active" : "") + '" type="button" data-ukuran="' + uk + '" aria-pressed="' + (aktif ? "true" : "false") + '">' + uk + "</button>";
      }).join("");
    }

    function renderFilterWarna() {
      var box = el("filterWarna");
      if (!box) return;
      box.innerHTML = daftarWarna().map(function (w) {
        var aktif = state.warna.indexOf(w.nama) > -1;
        return '<button class="color-row-btn' + (aktif ? " is-active" : "") + '" type="button" data-warna="' + esc(w.nama) + '" aria-pressed="' + (aktif ? "true" : "false") + '"><span class="swatch" style="--swatch:' + w.hex + '"></span><span>' + esc(w.nama) + "</span></button>";
      }).join("");
    }

    function renderFilterSelect() {
      var sale = el("filterSale");
      if (sale) sale.checked = state.sale;
      var urut = el("urutkan");
      if (urut) urut.value = state.urut;
      var cari = el("cariKatalog");
      if (cari) cari.value = state.q;
    }

    function renderHarga() {
      var minEl = el("hargaMin");
      var maxEl = el("hargaMax");
      if (!minEl || !maxEl) return;
      minEl.min = HARGA_MIN_DATA;
      minEl.max = HARGA_MAX_DATA;
      maxEl.min = HARGA_MIN_DATA;
      maxEl.max = HARGA_MAX_DATA;
      minEl.value = state.min;
      maxEl.value = state.max;
      var minLabel = el("hargaMinLabel");
      var maxLabel = el("hargaMaxLabel");
      if (minLabel) minLabel.textContent = formatRupiah(state.min);
      if (maxLabel) maxLabel.textContent = formatRupiah(state.max);
      var fill = el("hargaFill");
      if (fill) {
        var kiri = ((state.min - HARGA_MIN_DATA) / (HARGA_MAX_DATA - HARGA_MIN_DATA)) * 100;
        var kanan = ((state.max - HARGA_MIN_DATA) / (HARGA_MAX_DATA - HARGA_MIN_DATA)) * 100;
        fill.style.left = kiri + "%";
        fill.style.right = (100 - kanan) + "%";
      }
    }

    function produkLolos(p) {
      if (state.wishlist && !adaDiWishlist(p.id)) return false;
      if (state.gender && p.gender !== state.gender) return false;
      if (state.kategori.length && state.kategori.indexOf(p.kategori) === -1) return false;
      if (state.sale && !diskonPersen(p)) return false;
      if (state.q) {
        var teks = (p.nama + " " + p.merk + " " + p.kategori + " " + labelGender(p.gender) + " " +
          p.warna.map(function (w) { return w.nama; }).join(" ")).toLowerCase();
        if (teks.indexOf(state.q.trim().toLowerCase()) === -1) return false;
      }
      if (state.ukuran.length) {
        var adaUkuran = state.ukuran.some(function (uk) {
          return (p.stok[uk] || 0) > 0;
        });
        if (!adaUkuran) return false;
      }
      if (state.warna.length) {
        var adaWarna = p.warna.some(function (w) {
          return w.cocok && state.warna.indexOf(w.nama) > -1;
        });
        if (!adaWarna) return false;
      }
      if (p.harga < state.min || p.harga > state.max) return false;
      return true;
    }

    function urutkan(arr) {
      var hasil = arr.slice();
      if (state.urut === "termurah") {
        hasil.sort(function (a, b) { return a.harga - b.harga; });
      } else if (state.urut === "termahal") {
        hasil.sort(function (a, b) { return b.harga - a.harga; });
      } else if (state.urut === "nama") {
        hasil.sort(function (a, b) { return a.nama.localeCompare(b.nama, "id"); });
      } else if (state.urut === "diskon") {
        hasil.sort(function (a, b) { return diskonPersen(b) - diskonPersen(a); });
      } else {
        hasil.sort(function (a, b) {
          if (a.baru !== b.baru) return a.baru ? -1 : 1;
          return b.id - a.id;
        });
      }
      return hasil;
    }

    function renderChips() {
      var box = el("chipWrap");
      if (!box) return;
      var chips = [];
      if (state.gender) chips.push('<button class="chip" type="button" data-chip="gender">' + labelGender(state.gender) + " " + ikon("tutup") + "</button>");
      state.kategori.forEach(function (k) {
        chips.push('<button class="chip" type="button" data-chip="kategori" data-value="' + esc(k) + '">' + esc(k) + " " + ikon("tutup") + "</button>");
      });
      state.ukuran.forEach(function (uk) {
        chips.push('<button class="chip" type="button" data-chip="ukuran" data-value="' + uk + '">Ukuran ' + uk + " " + ikon("tutup") + "</button>");
      });
      state.warna.forEach(function (w) {
        chips.push('<button class="chip" type="button" data-chip="warna" data-value="' + esc(w) + '">' + esc(w) + " " + ikon("tutup") + "</button>");
      });
      if (state.sale) chips.push('<button class="chip" type="button" data-chip="sale">Diskon ' + ikon("tutup") + "</button>");
      if (state.wishlist) chips.push('<button class="chip" type="button" data-chip="wishlist">Wishlist ' + ikon("tutup") + "</button>");
      if (state.q) chips.push('<button class="chip" type="button" data-chip="q">"' + esc(state.q) + '" ' + ikon("tutup") + "</button>");
      if (state.min > HARGA_MIN_DATA || state.max < HARGA_MAX_DATA) {
        chips.push('<button class="chip" type="button" data-chip="harga">' + formatRupiah(state.min) + " - " + formatRupiah(state.max) + " " + ikon("tutup") + "</button>");
      }
      if (!chips.length) {
        box.innerHTML = "";
        return;
      }
      box.innerHTML = '<span class="chip-label">Filter aktif</span>' + chips.join("") + '<button class="chip-clear" type="button" id="hapusSemua">Hapus semua</button>';
    }

    function renderGrid() {
      var hasil = urutkan(PRODUK.filter(produkLolos));
      var total = hasil.length;
      var totalHalaman = Math.max(1, Math.ceil(total / state.perHalaman));
      if (state.halaman > totalHalaman) state.halaman = totalHalaman;
      var mulai = (state.halaman - 1) * state.perHalaman;
      var potong = hasil.slice(mulai, mulai + state.perHalaman);
      var grid = el("gridProduk");
      var info = el("katalogInfo");
      if (!grid) return;

      if (!total) {
        grid.innerHTML =
          '<div class="empty-state">' +
          '<div class="empty-icon">' + ikon("cari") + "</div>" +
          "<h2>Tidak ada sepatu yang cocok</h2>" +
          "<p>Coba ubah filter, hapus beberapa pilihan, atau cari kata lain.</p>" +
          '<button class="btn btn-dark" type="button" data-reset-filter>Reset filter</button>' +
          "</div>";
        if (info) info.innerHTML = "Menunjukkan <strong>0</strong> hasil pencarian";
        renderPagination(0);
        return;
      }

      grid.innerHTML = potong.map(function (p) {
        var w = null;
        if (state.warna.length) {
          w = p.warna.filter(function (x) {
            return x.cocok && state.warna.indexOf(x.nama) > -1;
          })[0] || null;
        }
        return kartuProduk(p, w);
      }).join("");
      if (info) info.innerHTML = "Menunjukkan <strong>" + total + "</strong> hasil pencarian";
      renderPagination(totalHalaman);
    }

    function renderPagination(totalHalaman) {
      var nav = el("pagination");
      if (!nav) return;
      if (totalHalaman <= 1) {
        nav.innerHTML = "";
        return;
      }
      var html = '<button class="page-btn page-arrow" type="button" data-page="' + (state.halaman - 1) + '"' + (state.halaman === 1 ? " disabled" : "") + ' aria-label="Halaman sebelumnya">' + ikon("kiri") + "</button>";
      for (var i = 1; i <= totalHalaman; i++) {
        html += '<button class="page-btn' + (i === state.halaman ? " is-active" : "") + '" type="button" data-page="' + i + '"' + (i === state.halaman ? ' aria-current="page"' : "") + ">" + i + "</button>";
      }
      html += '<button class="page-btn page-arrow" type="button" data-page="' + (state.halaman + 1) + '"' + (state.halaman === totalHalaman ? " disabled" : "") + ' aria-label="Halaman berikutnya">' + ikon("panah") + "</button>";
      nav.innerHTML = html;
    }

    function segarkan() {
      renderFilterKategori();
      renderFilterUkuran();
      renderFilterWarna();
      renderFilterSelect();
      renderHarga();
      renderChips();
      renderGrid();
      renderKepala();
    }

    function resetFilter() {
      state.gender = "";
      state.kategori = [];
      state.ukuran = [];
      state.warna = [];
      state.min = HARGA_MIN_DATA;
      state.max = HARGA_MAX_DATA;
      state.sale = false;
      state.q = "";
      state.wishlist = false;
      state.urut = "default";
      state.halaman = 1;
      segarkan();
      tutupDrawer();
    }

    function pasangEvent() {
      var panel = el("filterPanel");

      if (panel) {
        panel.addEventListener("click", function (e) {
          var k = e.target.closest("[data-ukuran]");
          if (k) {
            var uk = Number(k.dataset.ukuran);
            var idx = state.ukuran.indexOf(uk);
            if (idx > -1) state.ukuran.splice(idx, 1);
            else state.ukuran.push(uk);
            state.halaman = 1;
            segarkan();
            return;
          }
          var w = e.target.closest("[data-warna]");
          if (w) {
            var nama = w.dataset.warna;
            var wi = state.warna.indexOf(nama);
            if (wi > -1) state.warna.splice(wi, 1);
            else state.warna.push(nama);
            state.halaman = 1;
            segarkan();
          }
        });

        panel.addEventListener("change", function (e) {
          if (e.target.matches("[data-kategori]")) {
            var kat = e.target.dataset.kategori;
            var idx = state.kategori.indexOf(kat);
            if (e.target.checked && idx === -1) state.kategori.push(kat);
            if (!e.target.checked && idx > -1) state.kategori.splice(idx, 1);
            state.halaman = 1;
            segarkan();
          }
          if (e.target.id === "filterSale") {
            state.sale = e.target.checked;
            state.halaman = 1;
            segarkan();
          }
        });
      }

      var minEl = el("hargaMin");
      var maxEl = el("hargaMax");
      if (minEl && maxEl) {
        minEl.addEventListener("input", function () {
          var v = Number(minEl.value);
          if (v > state.max) {
            v = state.max;
            minEl.value = v;
          }
          state.min = v;
          state.halaman = 1;
          renderHarga();
          renderChips();
          renderGrid();
        });
        maxEl.addEventListener("input", function () {
          var v = Number(maxEl.value);
          if (v < state.min) {
            v = state.min;
            maxEl.value = v;
          }
          state.max = v;
          state.halaman = 1;
          renderHarga();
          renderChips();
          renderGrid();
        });
      }

      var urut = el("urutkan");
      if (urut) {
        urut.addEventListener("change", function () {
          state.urut = this.value;
          state.halaman = 1;
          renderGrid();
        });
      }

      var cari = el("cariKatalog");
      if (cari) {
        cari.addEventListener("input", function () {
          state.q = this.value.trim();
          state.halaman = 1;
          renderChips();
          renderGrid();
        });
      }

      var chipWrap = el("chipWrap");
      if (chipWrap) {
        chipWrap.addEventListener("click", function (e) {
          if (e.target.closest("#hapusSemua")) {
            resetFilter();
            return;
          }
          var chip = e.target.closest("[data-chip]");
          if (!chip) return;
          var jenis = chip.dataset.chip;
          var nilai = chip.dataset.value;
          if (jenis === "gender") {
            state.gender = "";
            state.ukuran = [];
          } else if (jenis === "kategori") {
            state.kategori = state.kategori.filter(function (x) { return x !== nilai; });
          } else if (jenis === "ukuran") {
            state.ukuran = state.ukuran.filter(function (x) { return x !== Number(nilai); });
          } else if (jenis === "warna") {
            state.warna = state.warna.filter(function (x) { return x !== nilai; });
          } else if (jenis === "sale") {
            state.sale = false;
          } else if (jenis === "wishlist") {
            state.wishlist = false;
          } else if (jenis === "q") {
            state.q = "";
          } else if (jenis === "harga") {
            state.min = HARGA_MIN_DATA;
            state.max = HARGA_MAX_DATA;
          }
          state.halaman = 1;
          segarkan();
        });
      }

      var grid = el("gridProduk");
      if (grid) {
        grid.addEventListener("click", function (e) {
          if (e.target.closest("[data-reset-filter]")) resetFilter();
        });
      }

      var pagination = el("pagination");
      if (pagination) {
        pagination.addEventListener("click", function (e) {
          var btn = e.target.closest("[data-page]");
          if (!btn || btn.disabled) return;
          state.halaman = Number(btn.dataset.page);
          renderGrid();
          renderChips();
          var top = el("katalogTop");
          if (top) top.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }

      var reset = el("resetFilter");
      if (reset) reset.addEventListener("click", resetFilter);

      var btnFilter = el("btnFilter");
      if (btnFilter) btnFilter.addEventListener("click", function () {
        var panelEl = el("filterPanel");
        var overlay = el("filterOverlay");
        if (!panelEl) return;
        panelEl.classList.add("is-open");
        if (overlay) overlay.hidden = false;
        document.body.classList.add("no-scroll");
        var close = el("closeFilter");
        if (close) close.focus();
      });

      var closeFilter = el("closeFilter");
      if (closeFilter) closeFilter.addEventListener("click", tutupFilter);
      var overlay = el("filterOverlay");
      if (overlay) overlay.addEventListener("click", tutupFilter);
      var apply = el("applyFilter");
      if (apply) apply.addEventListener("click", tutupFilter);
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") tutupFilter();
      });

      document.addEventListener("wishlist:changed", function () {
        if (state.wishlist) {
          renderChips();
          renderGrid();
        }
      });
    }

    function tutupFilter() {
      var panelEl = el("filterPanel");
      var wasOpen = panelEl && panelEl.classList.contains("is-open");
      if (panelEl) panelEl.classList.remove("is-open");
      var overlay = el("filterOverlay");
      if (overlay) overlay.hidden = true;
      document.body.classList.remove("no-scroll");
      if (wasOpen) {
        var btn = el("btnFilter");
        if (btn) btn.focus();
      }
    }

    if (state.kategori.length) {
      var kategoriAwal = daftarKategori(state.gender);
      state.kategori = state.kategori.filter(function (k) {
        return kategoriAwal.indexOf(k) > -1;
      });
    }
    segarkan();
    pasangEvent();
  }

  /* =========================================================
     DETAIL PRODUK
     ========================================================= */
  function initProduk() {
    var produk = cariProduk(bacaParam("id"));
    var konten = el("detailKonten");
    var nf = el("detailNotFound");

    if (!produk) {
      if (konten) konten.hidden = true;
      if (nf) nf.hidden = false;
      var lain = el("relatedSection");
      if (lain) lain.hidden = true;
      return;
    }

    document.title = produk.nama + " - Langkah";
    var warnaIndex = 0;
    var ukuranTerpilih = null;
    var qty = 1;

    function warnaAktif() {
      return produk.warna[warnaIndex] || produk.warna[0];
    }

    function infoWarna(item) {
      return produk.warna.filter(function (w) {
        return w.nama === item || w.hex === item;
      })[0] || produk.warna[0];
    }

    function tersedia(ukuran) {
      var dasar = produk.stok[ukuran] || 0;
      return Math.max(0, dasar - qtyDiKeranjang(produk.id, ukuran));
    }

    function renderBreadcrumb() {
      var kategori = el("crumbKategori");
      var nama = el("crumbNama");
      if (kategori) {
        kategori.textContent = "Sepatu " + labelGender(produk.gender);
        kategori.href = "katalog.html?gender=" + produk.gender;
      }
      if (nama) nama.textContent = produk.nama;
    }

    function renderInfo() {
      var w = warnaAktif();
      var judul = el("detailTitle");
      var harga = el("detailPrice");
      var desc = el("detailDesc");
      var badge = el("detailBadge");
      if (judul) judul.textContent = produk.nama;
      if (harga) {
        harga.innerHTML = '<span class="price-now' + (diskonPersen(produk) ? " is-sale" : "") + '">' + formatRupiah(produk.harga) + "</span>" + hargaCoretHTML(produk);
      }
      if (desc) desc.textContent = produk.deskripsi;
      if (badge) {
        var d = diskonPersen(produk);
        badge.hidden = !(produk.baru || d);
        badge.textContent = produk.baru && !d ? "Baru" : d ? "Diskon " + d + "%" : "";
        badge.className = "detail-badge" + (d && !produk.baru ? " is-sale" : "");
      }
      var meta = el("detailMeta");
      if (meta) meta.textContent = "Warna " + w.nama + ". " + produk.warna.length + " pilihan warna tersedia.";
    }

    function renderThumbs() {
      var box = el("detailThumbs");
      if (!box) return;
      box.innerHTML = produk.warna.map(function (w, i) {
        return (
          '<button class="detail-thumb' + (i === warnaIndex ? " is-active" : "") + '" type="button" data-index="' + i + '" aria-pressed="' + (i === warnaIndex ? "true" : "false") + '" aria-label="Tampilkan warna ' + esc(w.nama) + '">' +
          renderFoto(w.foto, "Sepatu " + produk.nama + " warna " + w.nama, { label: w.nama }) +
          "</button>"
        );
      }).join("");
    }

    function renderWarna() {
      var box = el("detailWarna");
      if (!box) return;
      box.innerHTML = produk.warna.map(function (w, i) {
        return (
          '<button class="swatch-btn' + (i === warnaIndex ? " is-active" : "") + '" type="button" data-warna-index="' + i + '" aria-pressed="' + (i === warnaIndex ? "true" : "false") + '">' +
          '<span class="swatch" style="--swatch:' + w.hex + '"></span><span>' + esc(w.nama) + "</span></button>"
        );
      }).join("");
    }

    function renderUkuran() {
      var box = el("detailUkuran");
      if (!box) return;
      var daftar = ukuranProduk(produk);
      box.innerHTML = daftar.map(function (uk) {
        var sisa = tersedia(uk);
        var aktif = ukuranTerpilih === uk;
        return '<button class="size-btn' + (aktif ? " is-active" : "") + (sisa <= 0 ? " is-off" : "") + '" type="button" data-ukuran-detail="' + uk + '" aria-pressed="' + (aktif ? "true" : "false") + '"' + (sisa <= 0 ? ' disabled aria-label="Ukuran ' + uk + ' habis"' : "") + ">" + uk + "</button>";
      }).join("");
      updateStok();
    }

    function updateStok() {
      var info = el("stokInfo");
      if (!info) return;
      if (!ukuranTerpilih) {
        info.textContent = "Pilih ukuran untuk melihat stok.";
        return;
      }
      var sisa = tersedia(ukuranTerpilih);
      info.textContent = sisa > 0 ? "Stok tersisa " + sisa + " pasang" : "Stok ukuran ini habis";
    }

    function updateQty() {
      var maks = ukuranTerpilih ? tersedia(ukuranTerpilih) : 10;
      if (maks < 1) maks = 1;
      if (qty > maks) qty = maks;
      if (qty < 1) qty = 1;
      var val = el("qtyValue");
      if (val) val.textContent = qty;
      var minus = el("qtyMinus");
      var plus = el("qtyPlus");
      if (minus) minus.disabled = qty <= 1;
      if (plus) plus.disabled = qty >= maks;
    }

    function renderGaleri(animasi) {
      var w = warnaAktif();
      var target = el("detailShoe");
      if (!target) return;
      var isi = renderFoto(w.foto, "Sepatu " + produk.nama + " warna " + w.nama, { label: "Foto " + produk.nama, eager: true });
      if (animasi && $) {
        $(target).fadeOut(120, function () {
          target.innerHTML = isi;
          $(target).fadeIn(160);
        });
      } else {
        target.innerHTML = isi;
      }
    }

    function renderWishlist() {
      var aktif = adaDiWishlist(produk.id);
      var btn = el("detailWish");
      var text = el("detailWishText");
      if (btn) {
        btn.dataset.wish = produk.id;
        btn.dataset.wishNama = produk.nama;
        btn.classList.toggle("is-active", aktif);
        btn.setAttribute("aria-pressed", aktif ? "true" : "false");
      }
      if (text) text.textContent = aktif ? "Tersimpan di wishlist" : "Simpan ke wishlist";
    }

    function renderAkordeon() {
      var isi = el("accordionDetailBody");
      if (isi) {
        isi.innerHTML = "<ul>" + produk.detail.map(function (d) {
          return "<li>" + esc(d) + "</li>";
        }).join("") + "</ul>";
      }
    }

    function renderLainnya() {
      var lain = PRODUK.filter(function (p) {
        return p.id !== produk.id && p.gender === produk.gender && p.kategori === produk.kategori;
      });
      PRODUK.forEach(function (p) {
        if (lain.length >= 4) return;
        if (p.id !== produk.id && lain.indexOf(p) === -1) lain.push(p);
      });
      lain = lain.slice(0, 4);
      var grid = el("relatedGrid");
      if (grid) grid.innerHTML = lain.map(function (p) { return kartuProduk(p); }).join("");
    }

    function renderSemua(animasi) {
      renderInfo();
      renderGaleri(animasi);
      renderThumbs();
      renderWarna();
      renderUkuran();
      renderWishlist();
      updateQty();
    }

    function pilihWarna(i) {
      if (i === warnaIndex) return;
      warnaIndex = i;
      ukuranTerpilih = null;
      qty = 1;
      sembunyikanError();
      renderInfo();
      renderGaleri(true);
      renderThumbs();
      renderWarna();
      renderUkuran();
      updateQty();
    }

    function sembunyikanError() {
      var grup = el("grupUkuran");
      var err = el("errorUkuran");
      if (grup) grup.classList.remove("has-error", "shake");
      if (err) err.classList.remove("is-visible");
    }

    function tampilkanError() {
      var grup = el("grupUkuran");
      var err = el("errorUkuran");
      if (grup) {
        grup.classList.add("has-error", "shake");
        setTimeout(function () { grup.classList.remove("shake"); }, 450);
      }
      if (err) err.classList.add("is-visible");
      var pertama = el("detailUkuran") ? el("detailUkuran").querySelector(".size-btn:not([disabled])") : null;
      if (pertama) pertama.focus();
    }

    function tambah() {
      if (!ukuranTerpilih) {
        tampilkanError();
        return;
      }
      var sisa = tersedia(ukuranTerpilih);
      if (sisa <= 0) {
        toast("Stok ukuran ini habis", "err");
        return;
      }
      if (qty > sisa) qty = sisa;
      tambahKeKeranjang(produk.id, ukuranTerpilih, warnaAktif().nama, qty);
      perbaruiBadge();
      toast("Berhasil masuk keranjang", "ok");
      renderUkuran();
      updateQty();
      updateStok();
    }

    function bukaModal() {
      var modal = el("sizeModal");
      if (!modal) return;
      modal.hidden = false;
      document.body.classList.add("no-scroll");
      var close = el("sizeGuideClose");
      if (close) close.focus();
    }

    function tutupModal() {
      var modal = el("sizeModal");
      if (!modal) return;
      modal.hidden = true;
      document.body.classList.remove("no-scroll");
    }

    function renderPanduan() {
      var body = el("sizeGuideBody");
      if (!body) return;
      var cm = {
        28: "17,5", 29: "18", 30: "19", 31: "19,5", 32: "20,5", 33: "21", 34: "21,5", 35: "22,5",
        36: "22,5", 37: "23", 38: "24", 39: "24,5", 40: "25,5", 41: "26", 42: "26,5", 43: "27,5", 44: "28", 45: "29"
      };
      var grup = [
        { nama: "Men", daftar: UKURAN.men },
        { nama: "Women", daftar: UKURAN.women },
        { nama: "Kids", daftar: UKURAN.kids }
      ];
      body.innerHTML = grup.map(function (g) {
        return "<h3>" + g.nama + '</h3><div class="table-wrap"><table><thead><tr><th>EU</th><th>Panjang kaki (cm)</th></tr></thead><tbody>' +
          g.daftar.map(function (uk) {
            return "<tr><td>" + uk + "</td><td>" + (cm[uk] || "-") + "</td></tr>";
          }).join("") + "</tbody></table></div>";
      }).join("");
    }

    renderBreadcrumb();
    renderAkordeon();
    renderSemua(false);
    renderLainnya();
    renderPanduan();

    var thumbs = el("detailThumbs");
    if (thumbs) {
      thumbs.addEventListener("click", function (e) {
        var b = e.target.closest("[data-index]");
        if (b) pilihWarna(Number(b.dataset.index));
      });
    }
    var warnaBox = el("detailWarna");
    if (warnaBox) {
      warnaBox.addEventListener("click", function (e) {
        var b = e.target.closest("[data-warna-index]");
        if (b) pilihWarna(Number(b.dataset.warnaIndex));
      });
    }
    var ukuranBox = el("detailUkuran");
    if (ukuranBox) {
      ukuranBox.addEventListener("click", function (e) {
        var b = e.target.closest("[data-ukuran-detail]");
        if (!b || b.disabled) return;
        ukuranTerpilih = Number(b.dataset.ukuranDetail);
        qty = 1;
        sembunyikanError();
        renderUkuran();
        updateQty();
      });
    }
    var minus = el("qtyMinus");
    var plus = el("qtyPlus");
    if (minus) minus.addEventListener("click", function () {
      if (qty > 1) { qty--; updateQty(); }
    });
    if (plus) plus.addEventListener("click", function () {
      var maks = ukuranTerpilih ? tersedia(ukuranTerpilih) : 10;
      if (qty < maks) { qty++; updateQty(); }
      else toast("Jumlah melebihi stok tersedia", "err");
    });
    var tambahBtn = el("tambahKeranjang");
    if (tambahBtn) tambahBtn.addEventListener("click", tambah);
    var sizeBtn = el("sizeGuideBtn");
    if (sizeBtn) sizeBtn.addEventListener("click", bukaModal);
    var sizeClose = el("sizeGuideClose");
    if (sizeClose) sizeClose.addEventListener("click", tutupModal);
    var sizeModal = el("sizeModal");
    if (sizeModal) {
      sizeModal.addEventListener("click", function (e) {
        if (e.target === sizeModal) tutupModal();
      });
    }
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") tutupModal();
    });

    elAll(".acc-head").forEach(function (head) {
      head.addEventListener("click", function () {
        var panel = document.getElementById(head.getAttribute("aria-controls"));
        if (!panel) return;
        var buka = head.getAttribute("aria-expanded") !== "true";
        head.setAttribute("aria-expanded", buka ? "true" : "false");
        if ($) {
          if (buka) {
            panel.hidden = false;
            $(panel).stop(true, true).hide().slideDown(180);
          } else {
            $(panel).stop(true, true).slideUp(180, function () {
              panel.hidden = true;
            });
          }
        } else {
          panel.hidden = !buka;
        }
      });
    });
  }

  /* =========================================================
     KERANJANG DAN CHECKOUT
     ========================================================= */
  function initKeranjang() {
    var voucherAktif = "";
    var FLASH_KEY = "langkah_flash";

    function getKurir() {
      var cek = document.querySelector('input[name="kurir"]:checked');
      return cek ? cek.value : "reguler";
    }

    function infoWarna(item, p) {
      if (!p) return { nama: "-", hex: "#E5E7EB", foto: "" };
      return p.warna.filter(function (w) {
        return w.nama === item.warna || w.hex === item.warna;
      })[0] || p.warna[0];
    }

    function subtotal() {
      return getKeranjang().reduce(function (total, it) {
        var p = cariProduk(it.id);
        return total + (p ? p.harga * it.qty : 0);
      }, 0);
    }

    function renderDaftar() {
      var items = getKeranjang();
      var isi = el("keranjangIsi");
      var kosong = el("keranjangKosong");
      if (!isi || !kosong) return;
      if (!items.length) {
        isi.hidden = true;
        kosong.hidden = false;
        return;
      }
      isi.hidden = false;
      kosong.hidden = true;
      var html = "";
      items.forEach(function (it, i) {
        var p = cariProduk(it.id);
        if (!p) return;
        var w = infoWarna(it, p);
        var stok = p.stok[it.ukuran] || 0;
        html +=
          '<article class="cart-item">' +
          '<a class="cart-thumb" href="produk.html?id=' + p.id + '" aria-label="Lihat ' + esc(p.nama) + '">' + renderFoto(w.foto, "Sepatu " + p.nama + " warna " + w.nama, { label: p.nama }) + "</a>" +
          '<div class="cart-info"><div class="cart-top"><div><h3>' + esc(p.nama) + "</h3>" +
          '<p class="cart-meta">Ukuran ' + it.ukuran + ", " + esc(w.nama) + "</p></div>" +
          '<div class="cart-price">' + formatRupiah(p.harga * it.qty) + "</div></div>" +
          '<p class="cart-unit">' + formatRupiah(p.harga) + " per pasang</p>" +
          '<div class="cart-actions"><div class="qty-control" role="group" aria-label="Jumlah ' + esc(p.nama) + '">' +
          '<button type="button" data-act="minus" data-idx="' + i + '" aria-label="Kurangi jumlah"' + (it.qty <= 1 ? " disabled" : "") + ">-</button>" +
          '<span class="qty-value">' + it.qty + "</span>" +
          '<button type="button" data-act="plus" data-idx="' + i + '" aria-label="Tambah jumlah"' + (it.qty >= stok ? " disabled" : "") + ">+</button></div>" +
          '<button class="link-danger" type="button" data-act="hapus" data-idx="' + i + '">Hapus</button></div></div>' +
          "</article>";
      });
      var daftar = el("daftarKeranjang");
      if (daftar) daftar.innerHTML = html;
    }

    function renderRingkasan() {
      var sub = subtotal();
      var diskon = hitungDiskon(voucherAktif, sub);
      var ongkir = sub > 0 ? hitungOngkir(getKurir()) : 0;
      var total = Math.max(0, sub - diskon + ongkir);
      var box = el("ringkasan");
      if (!box) return;
      box.innerHTML =
        '<div class="summary-row"><span>Subtotal</span><strong>' + formatRupiah(sub) + "</strong></div>" +
        '<div class="summary-row"><span>Diskon voucher' + (voucherAktif ? " (" + esc(voucherAktif) + ")" : "") + "</span><strong>-" + formatRupiah(diskon) + "</strong></div>" +
        '<div class="summary-row"><span>Ongkir (' + labelKurir(getKurir()) + ")</span><strong>" + (ongkir === 0 ? "Gratis" : formatRupiah(ongkir)) + "</strong></div>" +
        '<div class="summary-row summary-total"><span>Total</span><strong>' + formatRupiah(total) + "</strong></div>";
    }

    function segarkan() {
      renderDaftar();
      renderRingkasan();
      perbaruiBadge();
    }

    function pakaiVoucher() {
      var input = el("voucherInput");
      var msg = el("voucherMsg");
      if (!input || !msg) return;
      var kode = input.value.trim().toUpperCase();
      if (!kode) {
        voucherAktif = "";
        msg.className = "voucher-msg is-err";
        msg.textContent = "Masukkan kode voucher terlebih dahulu.";
        renderRingkasan();
        return;
      }
      if (!VOUCHER[kode]) {
        voucherAktif = "";
        msg.className = "voucher-msg is-err";
        msg.textContent = "Kode voucher tidak valid.";
        toast("Kode voucher tidak valid", "err");
        renderRingkasan();
        return;
      }
      voucherAktif = kode;
      msg.className = "voucher-msg is-ok";
      msg.textContent = "Voucher " + kode + " dipakai: " + VOUCHER[kode].label + ".";
      toast("Voucher berhasil dipakai", "ok");
      renderRingkasan();
    }

    var aturan = [
      { key: "nama", grup: "grupNama", err: "errNama", cek: function (v) { return v.trim().length < 3 ? "Nama minimal 3 karakter." : ""; } },
      { key: "telp", grup: "grupTelp", err: "errTelp", cek: function (v) { if (!v.trim()) return "Nomor HP wajib diisi."; return /^08\d{8,11}$/.test(v.trim()) ? "" : "Nomor HP harus diawali 08 dan terdiri dari 10-13 digit."; } },
      { key: "email", grup: "grupEmail", err: "errEmail", cek: function (v) { if (!v.trim()) return "Email wajib diisi."; return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? "" : "Format email tidak valid."; } },
      { key: "alamat", grup: "grupAlamat", err: "errAlamat", cek: function (v) { return v.trim().length < 10 ? "Alamat minimal 10 karakter." : ""; } }
    ];

    function setError(grup, errId, pesan) {
      var g = el(grup);
      var e = el(errId);
      if (g) g.classList.toggle("has-error", !!pesan);
      if (e) e.textContent = pesan || "";
    }

    function bersihkanError() {
      aturan.forEach(function (a) { setError(a.grup, a.err, ""); });
      setError("grupBayar", "errBayar", "");
      elAll("#formCheckout [aria-invalid]").forEach(function (f) { f.removeAttribute("aria-invalid"); });
    }

    function validasi() {
      var errors = [];
      aturan.forEach(function (a) {
        var field = el(a.key);
        if (!field) return;
        var pesan = a.cek(field.value);
        setError(a.grup, a.err, pesan);
        if (pesan) {
          field.setAttribute("aria-invalid", "true");
          errors.push({ field: field, grup: a.grup });
        }
      });
      var bayar = document.querySelector('input[name="bayar"]:checked');
      if (!bayar) {
        setError("grupBayar", "errBayar", "Pilih metode pembayaran.");
        errors.push({ field: null, grup: "grupBayar" });
      }
      return errors;
    }

    function buatPesanan(e) {
      e.preventDefault();
      var items = getKeranjang();
      if (!items.length) {
        toast("Keranjang masih kosong", "err");
        return;
      }
      bersihkanError();
      var errors = validasi();
      if (errors.length) {
        toast("Periksa kembali data pemesan", "err");
        if (errors[0].field) errors[0].field.focus();
        else {
          var bayarPertama = document.querySelector('input[name="bayar"]');
          if (bayarPertama) bayarPertama.focus();
        }
        return;
      }

      var sub = subtotal();
      var diskon = hitungDiskon(voucherAktif, sub);
      var ongkir = hitungOngkir(getKurir());
      var total = Math.max(0, sub - diskon + ongkir);
      var itemPesanan = items.map(function (it) {
        var p = cariProduk(it.id);
        var w = infoWarna(it, p);
        return {
          id: it.id,
          nama: p ? p.nama : "Produk",
          ukuran: it.ukuran,
          warna: it.warna,
          warnaNama: w.nama,
          qty: it.qty,
          harga: p ? p.harga : 0,
          subtotal: p ? p.harga * it.qty : 0
        };
      });

      var pesanan = {
        kode: buatKodePesanan(),
        tanggal: new Date().toISOString(),
        pembeli: el("nama").value.trim(),
        telp: el("telp").value.trim(),
        email: el("email").value.trim(),
        alamat: el("alamat").value.trim(),
        bayar: document.querySelector('input[name="bayar"]:checked').value,
        kurir: getKurir(),
        voucher: voucherAktif,
        item: itemPesanan,
        subtotal: sub,
        diskon: diskon,
        ongkir: ongkir,
        total: total,
        status: "Diproses"
      };

      tambahPesanan(pesanan);
      kosongkanKeranjang();
      perbaruiBadge();
      try {
        sessionStorage.setItem(FLASH_KEY, "Pesanan " + pesanan.kode + " berhasil dibuat.");
      } catch (err) {
        console.warn("sessionStorage tidak tersedia", err);
      }
      window.location.href = "pesanan.html";
    }

    var daftar = el("daftarKeranjang");
    if (daftar) {
      daftar.addEventListener("click", function (e) {
        var btn = e.target.closest("button[data-act]");
        if (!btn) return;
        var idx = Number(btn.dataset.idx);
        var items = getKeranjang();
        var it = items[idx];
        if (!it) return;
        if (btn.dataset.act === "minus") {
          if (it.qty > 1) it.qty--;
        } else if (btn.dataset.act === "plus") {
          var p = cariProduk(it.id);
          var maks = p ? p.stok[it.ukuran] || 0 : it.qty;
          if (it.qty < maks) it.qty++;
          else toast("Stok tidak mencukupi", "err");
        } else if (btn.dataset.act === "hapus") {
          items.splice(idx, 1);
          toast("Item dihapus dari keranjang");
        }
        setKeranjang(items);
        segarkan();
      });
    }

    var btnVoucher = el("btnVoucher");
    if (btnVoucher) btnVoucher.addEventListener("click", pakaiVoucher);
    var voucherInput = el("voucherInput");
    if (voucherInput) {
      voucherInput.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          pakaiVoucher();
        }
      });
    }
    elAll('input[name="kurir"]').forEach(function (r) {
      r.addEventListener("change", renderRingkasan);
    });
    var form = el("formCheckout");
    if (form) form.addEventListener("submit", buatPesanan);
    aturan.forEach(function (a) {
      var field = el(a.key);
      if (!field) return;
      field.addEventListener("input", function () {
        setError(a.grup, a.err, "");
        field.removeAttribute("aria-invalid");
      });
    });
    elAll('input[name="bayar"]').forEach(function (r) {
      r.addEventListener("change", function () {
        setError("grupBayar", "errBayar", "");
      });
    });

    segarkan();
  }

  /* =========================================================
     RIWAYAT PESANAN
     ========================================================= */
  function initPesanan() {
    var FLASH_KEY = "langkah_flash";
    var filterAktif = "Semua";

    function kelasStatus(status) {
      if (status === "Dikirim") return "status-dikirim";
      if (status === "Selesai") return "status-selesai";
      if (status === "Dibatalkan") return "status-dibatalkan";
      return "status-diproses";
    }

    function kartuPesanan(o) {
      var itemsHtml = (o.item || []).map(function (it) {
        var p = cariProduk(it.id);
        var w = p ? (p.warna.filter(function (x) { return x.nama === (it.warnaNama || it.warna) || x.hex === it.warna; })[0] || p.warna[0]) : null;
        var uk = it.ukuran !== undefined ? it.ukuran : it.size;
        return (
          '<div class="order-item">' +
          '<div class="order-thumb">' + (p && w ? renderFoto(w.foto, "Sepatu " + p.nama, { label: p.nama }) : "") + "</div>" +
          '<div class="order-item-info"><strong>' + esc(it.nama) + "</strong><span>Ukuran " + uk + ", " + esc(it.warnaNama || it.warna || "-") + " x " + it.qty + "</span></div>" +
          '<div class="order-item-price">' + formatRupiah(it.subtotal || it.harga * it.qty) + "</div></div>"
        );
      }).join("");

      var aksi = "";
      if (o.status === "Diproses") {
        aksi = '<button class="btn btn-dark btn-sm" type="button" data-act="maju" data-kode="' + esc(o.kode) + '">Tandai dikirim</button>' +
          '<button class="btn btn-outline btn-sm" type="button" data-act="batal" data-kode="' + esc(o.kode) + '">Batalkan</button>';
      } else if (o.status === "Dikirim") {
        aksi = '<button class="btn btn-dark btn-sm" type="button" data-act="maju" data-kode="' + esc(o.kode) + '">Tandai selesai</button>';
      }

      return (
        '<article class="order-card">' +
        '<div class="order-head"><div><p class="order-code">' + esc(o.kode) + '</p><p class="order-date">' + formatTanggal(o.tanggal) + "</p></div>" +
        '<span class="status-badge ' + kelasStatus(o.status) + '">' + esc(o.status) + "</span></div>" +
        '<div class="order-meta"><p><strong>Pembeli</strong> ' + esc(o.pembeli) + " (" + esc(o.telp) + ")</p>" +
        "<p><strong>Alamat</strong> " + esc(o.alamat) + "</p>" +
        "<p><strong>Pengiriman</strong> " + labelKurir(o.kurir) + " dan <strong>Pembayaran</strong> " + esc(o.bayar) + (o.voucher ? ", voucher " + esc(o.voucher) : "") + "</p></div>" +
        '<div class="order-items">' + itemsHtml + "</div>" +
        '<div class="order-total"><span>Total</span><strong>' + formatRupiah(o.total) + "</strong></div>" +
        (aksi ? '<div class="order-actions">' + aksi + "</div>" : "") +
        "</article>"
      );
    }

    function renderPesanan() {
      var semua = getPesanan();
      var hasil = semua.filter(function (o) {
        return filterAktif === "Semua" ? true : o.status === filterAktif;
      });
      var list = el("daftarPesanan");
      var kosong = el("pesananKosong");
      if (!list || !kosong) return;
      if (!hasil.length) {
        list.innerHTML = "";
        kosong.hidden = false;
        var h = kosong.querySelector("h2");
        var p = kosong.querySelector("p");
        if (semua.length && filterAktif !== "Semua") {
          if (h) h.textContent = "Tidak ada pesanan berstatus " + filterAktif;
          if (p) p.textContent = "Coba pilih status lain atau lihat semua pesanan.";
        } else {
          if (h) h.textContent = "Belum ada pesanan";
          if (p) p.textContent = "Pesanan yang kamu buat akan muncul di sini. Yuk, cari sepatu yang cocok dulu.";
        }
        return;
      }
      kosong.hidden = true;
      list.innerHTML = hasil.map(kartuPesanan).join("");
    }

    function ubahStatus(kode, aksi) {
      var semua = getPesanan();
      var target = semua.filter(function (o) { return o.kode === kode; })[0];
      if (!target) return;
      if (aksi === "maju") {
        if (target.status === "Diproses") {
          target.status = "Dikirim";
          toast("Pesanan " + kode + " ditandai dikirim", "ok");
        } else if (target.status === "Dikirim") {
          target.status = "Selesai";
          toast("Pesanan " + kode + " selesai", "ok");
        }
      } else if (aksi === "batal" && target.status === "Diproses") {
        target.status = "Dibatalkan";
        toast("Pesanan " + kode + " dibatalkan");
      }
      simpanPesanan(semua);
      renderPesanan();
    }

    var filter = el("filterPesanan");
    if (filter) {
      filter.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-status]");
        if (!btn) return;
        filterAktif = btn.dataset.status;
        elAll("#filterPesanan .filter-pill").forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        renderPesanan();
      });
    }
    var list = el("daftarPesanan");
    if (list) {
      list.addEventListener("click", function (e) {
        var btn = e.target.closest("button[data-act]");
        if (!btn) return;
        ubahStatus(btn.dataset.kode, btn.dataset.act);
      });
    }

    try {
      var flash = sessionStorage.getItem(FLASH_KEY);
      if (flash) {
        sessionStorage.removeItem(FLASH_KEY);
        setTimeout(function () { toast(flash, "ok"); }, 250);
      }
    } catch (err) {
      console.warn("sessionStorage tidak tersedia", err);
    }

    renderPesanan();
  }

  /* ---------------- Inisialisasi ---------------- */

  document.addEventListener("DOMContentLoaded", function () {
    mountLayout();
    isiFotoStatis(document);
    pasangIkonStatis();
    initPencarian();
    initWishlistGlobal();
    perbaruiBadge();
    tandaiMenuAktif();

    var btnMenu = el("btnMenu");
    var drawerClose = el("drawerClose");
    var overlay = el("drawerOverlay");
    if (btnMenu) btnMenu.addEventListener("click", bukaDrawer);
    if (drawerClose) drawerClose.addEventListener("click", tutupDrawer);
    if (overlay) overlay.addEventListener("click", tutupDrawer);
    elAll(".mobile-drawer a").forEach(function (a) {
      a.addEventListener("click", tutupDrawer);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") tutupDrawer();
    });

    var page = document.body.dataset.page;
    if (page === "beranda") initBeranda();
    else if (page === "katalog") initKatalog();
    else if (page === "produk") initProduk();
    else if (page === "keranjang") initKeranjang();
    else if (page === "pesanan") initPesanan();
  });
})();
