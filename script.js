// Mahakarya - Katalog Karya Mahasiswa (Studi Kasus D)
// Seluruh data di bawah ini adalah data contoh/simulasi untuk tugas Pengantar TI & TIK.

const dataKarya = [
  {
    kode: "01 / PRODUCT",
    judul: "Ruang Belajar",
    kategori: "Desain UI/UX",
    label: "DESAIN UI/UX · DEMO",
    deskripsi: "Aplikasi belajar kolaboratif",
    deskripsiLengkap: "Purwarupa antarmuka aplikasi belajar kolaboratif yang memudahkan mahasiswa berbagi catatan kuliah dan jadwal diskusi kelompok.",
    teknologi: ["Wireframe", "UI Design", "Prototype"],
    bannerClass: "banner-1"
  },
  {
    kode: "02 / VISUAL",
    judul: "Suara Kota",
    kategori: "Poster",
    label: "POSTER · DEMO",
    deskripsi: "Eksplorasi tipografi urban",
    deskripsiLengkap: "Karya poster digital bertema kehidupan perkotaan yang mengeksplorasi tata letak tipografi modern dan kontras warna.",
    teknologi: ["Tipografi", "Layout Poster", "Grafis"],
    bannerClass: "banner-2"
  },
  {
    kode: "03 / MOTION",
    judul: "Cerita di Kampus",
    kategori: "Video",
    label: "VIDEO · DEMO",
    deskripsi: "Dokumenter keseharian mahasiswa",
    deskripsiLengkap: "Konsep video dokumenter pendek yang menggambarkan aktivitas mahasiswa semester 1 di laboratorium dan ruang komunitas kampus.",
    teknologi: ["Storyboard", "Editing Video", "Audio"],
    bannerClass: "banner-3"
  },
  {
    kode: "04 / DIGITAL",
    judul: "Arsip Nusantara",
    kategori: "Website",
    label: "WEBSITE · DEMO",
    deskripsi: "Ruang digital budaya Indonesia",
    deskripsiLengkap: "Website statis informatif yang mengkurasi artikel ringkas dan galeri visual tentang keragaman budaya Nusantara.",
    teknologi: ["HTML5", "CSS Grid", "JavaScript"],
    bannerClass: "banner-4"
  },
  {
    kode: "05 / IDENTITY",
    judul: "Titik Temu",
    kategori: "Branding",
    label: "BRANDING · DEMO",
    deskripsi: "Identitas ruang komunitas kreatif",
    deskripsiLengkap: "Panduan identitas visual meliputi logo, palet warna, dan sistem ikon untuk komunitas kreatif mahasiswa lintas jurusan.",
    teknologi: ["Brand Identity", "Logo", "Color System"],
    bannerClass: "banner-5"
  },
  {
    kode: "06 / EXPLORATION",
    judul: "Imaji Semesta",
    kategori: "Ilustrasi",
    label: "ILUSTRASI · DEMO",
    deskripsi: "Eksperimen warna dan imajinasi",
    deskripsiLengkap: "Seri ilustrasi digital bertema luar angkasa dan teknologi masa depan dengan pendekatan warna gradien.",
    teknologi: ["Digital Art", "Ilustrasi", "Gradien"],
    bannerClass: "banner-6"
  }
];

const dataAnggota = [
  {
    inisial: "AN",
    nama: "Andi Nugroho (Dummy)",
    peran: "Koordinator & Analis · SIM-01",
    deskripsi: "Analisis masalah, user story, & laporan proyek"
  },
  {
    inisial: "BR",
    nama: "Bunga Rahma (Dummy)",
    peran: "UI/UX Designer · SIM-02",
    deskripsi: "Wireframe, riset & pengalaman pengguna"
  },
  {
    inisial: "CL",
    nama: "Citra Lestari (Dummy)",
    peran: "Frontend HTML & CSS · SIM-03",
    deskripsi: "Struktur semantik, mode gelap & responsif 360px"
  },
  {
    inisial: "DM",
    nama: "Dimas Mahendra (Dummy)",
    peran: "JavaScript Developer · SIM-04",
    deskripsi: "Filter DOM, pencarian, modal & validasi form"
  },
  {
    inisial: "EL",
    nama: "Eka Laksono (Dummy)",
    peran: "QA & Operasional · SIM-05",
    deskripsi: "Pengujian 8 skenario, bukti uji & rencana KAD 4"
  }
];

// 1. Mode gelap / terang
const temaBtn = document.getElementById("temaBtn");
const temaIcon = document.getElementById("temaIcon");

temaBtn.addEventListener("click", function () {
  const gelap = document.body.classList.toggle("gelap");
  temaBtn.setAttribute("aria-pressed", String(gelap));
  temaBtn.setAttribute("aria-label", gelap ? "Aktifkan mode terang" : "Aktifkan mode gelap");
  temaIcon.textContent = gelap ? "\u2600" : "\u263D";
});

// 2. Filter & Pencarian Katalog
const filterKategori = document.getElementById("filterKategori");
const cariKarya = document.getElementById("cariKarya");
const infoKategori = document.getElementById("infoKategori");
const infoCari = document.getElementById("infoCari");
const statusFilter = document.getElementById("statusFilter");
const katalogGrid = document.getElementById("katalogGrid");
const emptyState = document.getElementById("emptyState");
const emptyResetBtn = document.getElementById("emptyResetBtn");

// Dialog detail karya
const detailDialog = document.getElementById("detailDialog");
const dialogBanner = document.getElementById("dialogBanner");
const dialogTopMeta = document.getElementById("dialogTopMeta");
const dialogJudul = document.getElementById("dialogJudul");
const dialogKategori = document.getElementById("dialogKategori");
const dialogDeskripsi = document.getElementById("dialogDeskripsi");
const dialogTeknologi = document.getElementById("dialogTeknologi");
const tutupDialogBtn = document.getElementById("tutupDialogBtn");

function bukaDetailKarya(item) {
  dialogBanner.className = "dialog-banner " + item.bannerClass;
  dialogTopMeta.textContent = item.kode;
  dialogJudul.textContent = item.judul;
  dialogKategori.textContent = item.label;
  dialogDeskripsi.textContent = item.deskripsiLengkap;

  dialogTeknologi.replaceChildren();
  item.teknologi.forEach(function (tek) {
    const chip = document.createElement("span");
    chip.className = "tag-chip";
    chip.textContent = tek;
    dialogTeknologi.append(chip);
  });

  if (typeof detailDialog.showModal === "function") {
    detailDialog.showModal();
  }
}

tutupDialogBtn.addEventListener("click", function () {
  detailDialog.close();
});

detailDialog.addEventListener("click", function (event) {
  if (event.target === detailDialog) {
    detailDialog.close();
  }
});

function buatKartuKarya(item) {
  const artikel = document.createElement("article");
  artikel.className = "project-card";

  const banner = document.createElement("div");
  banner.className = "card-banner " + item.bannerClass;

  const kode = document.createElement("span");
  kode.className = "card-code";
  kode.textContent = item.kode;

  const judul = document.createElement("h3");
  judul.className = "card-title";
  judul.textContent = item.judul;

  banner.append(kode, judul);

  const body = document.createElement("div");
  body.className = "card-body";

  const kat = document.createElement("span");
  kat.className = "card-kat";
  kat.textContent = item.label;

  const desc = document.createElement("p");
  desc.className = "card-desc";
  desc.textContent = item.deskripsi;

  const linkBtn = document.createElement("button");
  linkBtn.type = "button";
  linkBtn.className = "card-link";
  linkBtn.textContent = "Lihat eksplorasi karya";
  linkBtn.addEventListener("click", function () {
    bukaDetailKarya(item);
  });

  body.append(kat, desc, linkBtn);
  artikel.append(banner, body);
  return artikel;
}

function renderKatalog() {
  const kategoriDipilih = filterKategori.value;
  const kataKunciRaw = cariKarya.value.trim();
  const kataKunci = kataKunciRaw.toLowerCase();

  infoKategori.textContent = kategoriDipilih === "semua" ? "Semua Kategori" : kategoriDipilih;
  infoCari.textContent = kataKunciRaw === "" ? "Belum ada kata kunci" : "Kata kunci: \"" + kataKunciRaw + "\"";

  const hasil = dataKarya.filter(function (item) {
    const cocokKategori = kategoriDipilih === "semua" || item.kategori === kategoriDipilih;
    const teksGabungan = (
      item.judul + " " + item.kategori + " " + item.label + " " + item.deskripsi + " " + item.teknologi.join(" ")
    ).toLowerCase();
    const cocokKata = kataKunci === "" || teksGabungan.includes(kataKunci);
    return cocokKategori && cocokKata;
  });

  katalogGrid.replaceChildren();
  hasil.forEach(function (item) {
    katalogGrid.append(buatKartuKarya(item));
  });

  emptyState.hidden = hasil.length > 0;
  statusFilter.textContent =
    "Menampilkan " + hasil.length + " dari " + dataKarya.length + " karya (data simulasi).";
}

function resetFilter() {
  filterKategori.value = "semua";
  cariKarya.value = "";
  renderKatalog();
}

filterKategori.addEventListener("change", renderKatalog);
cariKarya.addEventListener("input", renderKatalog);
emptyResetBtn.addEventListener("click", resetFilter);

// 3. Render Kartu Anggota Kelompok
const anggotaGrid = document.getElementById("anggotaGrid");

function renderAnggota() {
  anggotaGrid.replaceChildren();
  dataAnggota.forEach(function (anggota) {
    const card = document.createElement("article");
    card.className = "member-card";

    const badge = document.createElement("div");
    badge.className = "member-badge";
    badge.setAttribute("aria-hidden", "true");
    badge.textContent = anggota.inisial;

    const nama = document.createElement("h3");
    nama.className = "member-name";
    nama.textContent = anggota.nama;

    const peran = document.createElement("p");
    peran.className = "member-role";
    peran.textContent = anggota.peran;

    const desc = document.createElement("p");
    desc.className = "member-desc";
    desc.textContent = anggota.deskripsi;

    card.append(badge, nama, peran, desc);
    anggotaGrid.append(card);
  });
}

// 4. Toggle Buka Formulir & Validasi Simulasi
const bukaFormBtn = document.getElementById("bukaFormBtn");
const masukanForm = document.getElementById("masukanForm");
const karyaTujuan = document.getElementById("karyaTujuan");
const statusForm = document.getElementById("statusForm");

bukaFormBtn.addEventListener("click", function () {
  const akanBuka = masukanForm.hidden;
  masukanForm.hidden = !akanBuka;
  bukaFormBtn.setAttribute("aria-expanded", String(akanBuka));
});

function isiPilihanKarya() {
  dataKarya.forEach(function (item) {
    const opsi = document.createElement("option");
    opsi.value = item.judul;
    opsi.textContent = item.judul + " (" + item.kategori + ")";
    karyaTujuan.append(opsi);
  });
}

masukanForm.addEventListener("submit", function (event) {
  event.preventDefault();
  if (!masukanForm.reportValidity()) {
    return;
  }

  const nama = document.getElementById("nama").value.trim();
  const karya = karyaTujuan.value;
  statusForm.textContent =
    "Valid. Terima kasih, " + nama + ". Masukan untuk \"" + karya +
    "\" lolos validasi browser (hanya simulasi; data tidak dikirim atau disimpan).";
  masukanForm.reset();
});

// Inisialisasi
renderKatalog();
renderAnggota();
isiPilihanKarya();
