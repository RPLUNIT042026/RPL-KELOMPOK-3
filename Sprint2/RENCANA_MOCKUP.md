
<div align="center">

# SMART CLASSROOM DIGITAL TWIN SYSTEM
### Rencana Mockup UI/UX — Navy Blue Edition

**INFORMATIKA TEAM · 2026**

</div>

---

## 1. Visual Mockup UI/UX

Rancangan tampilan aplikasi web **Smart Classroom Digital Twin System** menggunakan kombinasi warna Navy Blue, putih, dan biru muda. Desain dibuat dengan tampilan modern, sederhana, dan responsif agar mudah digunakan oleh Administrator maupun Dosen.

Mockup ini menggambarkan rancangan halaman utama aplikasi, mulai dari login, dashboard, Digital Twin 2D, pengelolaan jadwal, simulasi okupansi, hingga analitik penggunaan ruang.

Sistem dikembangkan tanpa perangkat IoT. Seluruh informasi ruangan, fasilitas virtual, dan simulasi diolah melalui aplikasi web dan database.

<div align="center">
  <img src="../assets/UML/mockup-navy.png" width="100%" alt="Mockup UI UX Navy Blue Smart Classroom Digital Twin System">
  <p><i>Gambaran rancangan antarmuka Smart Classroom Digital Twin System</i></p>
</div>

---

## 2. Struktur Layout & Design System

### 2.1 Struktur Aplikasi Web

| Bagian | Ukuran | Fungsi |
|---|---|---|
| **Sidebar** | 240 px | Menu navigasi utama seperti Dashboard, Digital Twin, Jadwal Ruang, Data Ruang, Kelola Akun, dan Analitik. |
| **Header** | 64 px | Menampilkan identitas sistem, informasi pengguna, role pengguna, dan tombol keluar. |
| **Workspace** | Fleksibel | Area konten utama yang menampilkan kartu ringkasan, denah Digital Twin 2D, tabel jadwal, formulir, dan grafik analitik. |
| **Content Card** | Fleksibel | Menampilkan informasi ruang kelas, fasilitas virtual, hasil simulasi, dan statistik penggunaan ruang. |

### 2.2 Palet Warna Navy Blue

| Elemen | Kode Warna | Keterangan |
|---|---|---|
| Background | `#F1F5F9` | Latar belakang utama aplikasi. |
| Card | `#FFFFFF` | Panel konten, tabel, dan formulir. |
| Sidebar | `#0B1F3A` | Navigasi utama berwarna navy. |
| Header | `#FFFFFF` | Bilah atas aplikasi. |
| Primary | `#123B68` | Tombol utama dan elemen penting. |
| Secondary | `#2563A6` | Tombol sekunder dan elemen navigasi aktif. |
| Accent | `#60A5FA` | Aksen, grafik, dan indikator informasi. |
| Border | `#D7E2EF` | Garis pemisah kartu dan tabel. |
| Success | `#16A36A` | Penanda kondisi ruang tersedia. |
| Warning | `#D97706` | Penanda peringatan kapasitas atau konflik jadwal. |
| Danger | `#DC2626` | Penanda kesalahan atau kondisi tidak valid. |
| Teks Utama | `#172B4D` | Judul dan isi konten utama. |
| Teks Sekunder | `#64748B` | Label pendukung dan placeholder. |

---

## 3. Matriks Hak Akses Halaman (RBAC)

Sesuai dengan Use Case Diagram dan Sequence Diagram, sistem memiliki dua aktor pengguna dengan pembagian hak akses sebagai berikut:

| Halaman / Modul | Administrator | Dosen |
|---|---|---|
| **1. Login (UC-01)** | Login | Login |
| **2. Dashboard Utama** | Ringkasan, jadwal, dan notifikasi | Ringkasan informasi dan jadwal |
| **3. Digital Twin 2D (UC-06)** | Melihat dan mengelola informasi fasilitas virtual | Melihat denah dan informasi fasilitas secara Read-Only |
| **4. Simulasi Okupansi (UC-07)** | Menjalankan simulasi virtual | — |
| **5. Jadwal & Ketersediaan Ruang (UC-03, UC-05, UC-09)** | Melihat dan mengelola jadwal serta validasi konflik otomatis | Melihat ketersediaan ruang dan jadwal |
| **6. Kelola Data Ruang (UC-02)** | Mengelola data ruang dan fasilitas virtual | — |
| **7. Kelola Akun & Hak Akses (UC-04)** | Mengelola akun dan menetapkan role | — |
| **8. Analitik Utilisasi (UC-08)** | Melihat grafik utilisasi dan laporan | — |

---

## 4. Ringkasan Spesifikasi Tiap Halaman & Pemetaan Use Case

| No. | Layar Mockup | Use Case | Elemen Utama & Aturan Tampilan |
|:---:|:---|:---:|---|
| **1** | **Login & RBAC** | UC-01 | Form username/email dan password, validasi login, serta pengalihan dashboard berdasarkan role Administrator atau Dosen. |
| **2** | **Dashboard Utama** | UC-05, UC-06 | Kartu ringkasan total ruang, ruang tersedia, ruang terisi, dan peringatan. Menampilkan informasi jadwal kuliah dan kondisi ruang. |
| **3** | **Digital Twin 2D** | UC-06 | Denah virtual ruang kelas, informasi kapasitas, status ruang, serta kondisi fasilitas virtual. Administrator dapat mengelola informasi, sedangkan Dosen hanya melihat. |
| **4** | **Simulasi Okupansi** | UC-07 | Form pemilihan ruang, input jumlah mahasiswa, parameter simulasi, hasil persentase okupansi, dan status kapasitas. Seluruh proses dilakukan melalui perangkat lunak. |
| **5** | **Jadwal & Ketersediaan** | UC-03, UC-05, UC-09 | Filter tanggal dan waktu, daftar ruang tersedia, formulir jadwal kuliah, serta validasi konflik jadwal otomatis. |
| **6** | **Kelola Ruang & Akun** | UC-02, UC-04 | Tabel CRUD data ruang, kapasitas, fasilitas virtual, akun pengguna, dan pengaturan hak akses khusus Administrator. |
| **7** | **Analitik Utilisasi** | UC-08 | Filter periode, metrik penggunaan ruang, grafik jam tersibuk, tingkat okupansi, dan statistik pemakaian ruang. |

---

## 5. Aturan Kondisi Antarmuka

| Kondisi Sistem | Representasi pada Mockup |
|---|---|
| **Ruang Kosong** | Kartu dengan indikator hijau dan label **Kosong / Tersedia**. |
| **Ruang Terisi** | Kartu dengan indikator biru dan label **Terisi**. |
| **Melebihi Kapasitas (Over-Capacity)** | Kartu dengan indikator oranye atau merah dan label **Peringatan Kapasitas**. |
| **Jadwal Bentrok (UC-09)** | Banner peringatan berwarna merah dan tombol Simpan dinonaktifkan sampai konflik diperbaiki. |
| **Simulasi Berhasil** | Panel hasil menampilkan persentase okupansi dan status kapasitas ruangan. |
| **Mode Dosen (Read-Only)** | Menu Data Ruang, Kelola Akun, Analitik, dan panel aksi pengelolaan atau simulasi tidak ditampilkan. |
| **Fasilitas Virtual** | Status fasilitas seperti lampu, AC, dan proyektor ditampilkan sebagai informasi virtual berdasarkan data sistem, bukan kondisi perangkat fisik. |

---

## 6. Prinsip Desain UI/UX

Rancangan antarmuka Smart Classroom Digital Twin System menggunakan beberapa prinsip desain berikut:

1. **Consistency:** Menggunakan warna, ikon, tombol, dan tata letak yang konsisten pada setiap halaman.
2. **Simplicity:** Menampilkan informasi penting secara sederhana agar pengguna mudah memahami fungsi aplikasi.
3. **User Friendly:** Menyediakan navigasi yang mudah digunakan oleh Administrator dan Dosen.
4. **Role-Based Interface:** Menampilkan menu dan fitur berdasarkan hak akses masing-masing pengguna.
5. **Responsive Design:** Menyesuaikan tampilan aplikasi pada berbagai ukuran layar.
6. **Visual Information:** Menggunakan kartu, tabel, denah 2D, dan grafik untuk mempermudah pemantauan informasi ruang kelas.

---

<div align="center">

### SMART CLASSROOM DIGITAL TWIN SYSTEM

*Smart Campus | Digital Twin Project*

**INFORMATIKA TEAM © 2026**

</div>
