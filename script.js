// Pertemuan 14: interaksi sederhana menggunakan DOM dan event.

// 1. Mengubah tema, melanjutkan contoh pertemuan 13.
const temaBtn = document.getElementById("temaBtn");
temaBtn.addEventListener("click", function () {
  const gelap = document.body.classList.toggle("gelap");
  temaBtn.textContent = gelap ? "Mode terang" : "Mode gelap";
  temaBtn.setAttribute("aria-pressed", String(gelap));
});

// 2. Menyaring kartu proyek berdasarkan kategori.
const filterProyek = document.getElementById("filterProyek");
const kartuProyek = document.querySelectorAll(".project");
const statusFilter = document.getElementById("statusFilter");

filterProyek.addEventListener("change", function () {
  const pilihan = filterProyek.value;
  let jumlahTampil = 0;

  kartuProyek.forEach(function (kartu) {
    const tampil = pilihan === "semua" || kartu.dataset.kategori === pilihan;
    kartu.hidden = !tampil;
    if (tampil) jumlahTampil += 1;
  });

  statusFilter.textContent = "Menampilkan " + jumlahTampil + " proyek.";
});

// 3. Memproses simulasi formulir. Validasi dasar berasal dari atribut HTML.
const kontakForm = document.getElementById("kontakForm");
const statusForm = document.getElementById("statusForm");

kontakForm.addEventListener("submit", function (event) {
  event.preventDefault(); // Tetap di halaman, tanpa pengiriman ke server.
  const nama = document.getElementById("nama").value.trim();
  statusForm.textContent = "Terima kasih, " + nama + ". Data latihan lolos validasi browser.";
  kontakForm.reset();
});
