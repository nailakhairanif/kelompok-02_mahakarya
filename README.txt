kelompok-02_mahakarya
====================================================================
MAHAKARYA: MAHASISWA BERKARYA
Katalog Karya Mahasiswa Berbasis Situs Web
====================================================================

IDENTITAS PEMBUAT & PROYEK

Nama Proyek   : Mahakarya: Mahasiswa Berkarya
Mata Kuliah   : Pengantar Teknologi Informasi dan Komunikasi
Kelas / Prodi : TMJ 1B - Program Studi Teknik Multimedia dan Jaringan
Kelompok      : Kelompok 02

Anggota Kelompok:
Ardhyanto Nugraha          (2607421037)
Fatimah Fadlun Zahira      (2607421044)
Afif Naufal Bakhtiarrahman (2607421043)
Frasya Pandu Asmara        (2607421012)
Naila Khairani Fatima      (2607421045)

Dosen Pengampu: Anggi Mardiyono, S.Kom., M.Kom.

DESKRIPSI SINGKAT & STRUKTUR FOLDER

Mahakarya adalah prototipe website statis berbasis client-side yang
berfungsi sebagai katalog terpusat untuk menampilkan, menyaring, dan
mencari karya mahasiswa dalam satu halaman web.

Susunan file utama dalam folder proyek (kelompok-02_mahakarya/):
index.html             : Struktur utama halaman web (beranda,
                           katalog, detail dialog, profil anggota,
                           dan formulir masukan).
style.css              : Pengaturan tampilan visual, tata letak
                           responsif, serta tema terang dan gelap.
script.js              : Penyimpanan data karya simulasi, logika
                           filter & pencarian, dialog detail, mode
                           gelap, dan validasi formulir.
README.txt             : Dokumentasi penggunaan aplikasi.
laporan-proyek.pdf     : Laporan akhir proyek kelompok.
bukti-uji/             : Kumpulan tangkapan layar pengujian
                           (TC01.png - TC08.png) & tabel-pengujian.pdf.
kontribusi-anggota.pdf : Log pembagian kerja dan refleksi tim.

CARA MENJALANKAN APLIKASI

Ekstrak file ZIP proyek ke dalam satu folder di komputer/laptop.
Pastikan file index.html, style.css, dan script.js berada dalam
   satu direktori yang sama.
Klik dua kali file "index.html" atau buka menggunakan browser
   modern (Google Chrome, Microsoft Edge, atau Mozilla Firefox).
Website langsung dapat dijalankan secara lokal tanpa memerlukan
   server backend maupun instalasi database.
Cara alternatif lainnya adalah dengan membuka dari tautan GitHub.io yang ada di bagian About repositori ini.

DAFTAR FITUR

Katalog Karya Mahasiswa
   Menampilkan daftar 6 proyek/karya mahasiswa dalam bentuk kartu
   informasi yang rapi beserta jumlah karya yang sedang ditampilkan.
Filter Kategori & Pencarian Kata Kunci
   Menyaring karya berdasarkan kategori tertentu atau mencari karya
   melalui kata kunci (judul, teknologi, atau pembuat), lengkap
   dengan pesan "Tidak ada hasil" jika pencarian tidak cocok.
Detail Informasi Karya (Modal/Dialog)
   Menampilkan informasi lengkap saat karya dipilih (judul, pembuat,
   deskripsi proyek, dan teknologi yang digunakan).
Kartu Profil Anggota Kelompok
   Menampilkan daftar anggota Kelompok 02 beserta peran masing-masing
   dalam pengembangan proyek.
Formulir Masukan Simulasi
   Menyediakan formulir saran/apresiasi dengan validasi sisi browser
   (menolak input kosong/tidak sesuai) dan menampilkan pesan
   konfirmasi simulasi saat data valid dikirim.
Mode Gelap & Terang (Dark/Light Mode)
   Tombol pengalih tema tampilan agar nyaman dibaca pengguna.
Desain Responsif & Aksesibilitas Dasar
   Tampilan menyesuaikan layar desktop hingga perangkat mobile
   (lebar 360 px tanpa scroll horizontal) serta mendukung navigasi
   keyboard dasar (Tab dan Enter).

DATA FIKTIF / SIMULASI

Seluruh data karya yang ditampilkan pada katalog (sebanyak 6 contoh
karya seperti Ruang Belajar, Suara Kota, Cerita di Kampus, Arsip
Nusantara, Titik Temu, dan Imaji Semesta) serta proses pengiriman
formulir masukan bersifat data fiktif/simulasi untuk keperluan
prototipe. Data formulir tidak dikirim maupun disimpan ke server.

KETERGANTUNGAN (DEPENDENCIES)

Tidak ada ketergantungan library eksternal, framework, maupun
  server/database (pure HTML5, CSS3, dan Vanilla JavaScript).
Kebutuhan perangkat lunak: Web browser modern (Chrome, Edge, atau
  Firefox) dengan JavaScript dalam keadaan aktif.
Rencana publikasi daring: Dapat di-deploy langsung menggunakan
  layanan hosting statis seperti GitHub Pages.

KETERBATASAN SISTEM

Belum terhubung ke database maupun server backend.
Belum mendukung fitur login/autentikasi pengguna maupun unggah
  karya secara mandiri oleh pengguna.
====================================================================