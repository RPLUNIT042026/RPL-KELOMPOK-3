<div align="center">

# SMART CLASSROOM DIGITAL TWIN SYSTEM
### Rencana Mockup UI/UX — Grayscale

**INFORMATIKA TEAM · 2026**

</div>

---

## 1. Visual Mockup UI/UX (Grayscale)

Rancangan tampilan aplikasi web **Smart Classroom Digital Twin System** dibuat dalam gaya **Grayscale** (hitam, putih, dan gradasi abu-abu tanpa warna mencolok) untuk memfokuskan evaluasi pada tata letak, hierarki informasi, dan alur pengguna sebelum tahap pewarnaan antarmuka.

<div align="center">
  <img src="../assets/UML/mockup-grayscale.svg" width="100%" alt="Mockup UI/UX Grayscale Smart Classroom Digital Twin">
</div>

---

## 2. Struktur Layout & Design System (Grayscale)

### Struktur Aplikasi Web

| Bagian | Ukuran | Fungsi |
|---|---|---|
| **Sidebar** | 240 px | Menu navigasi utama (Dashboard, Digital Twin, Jadwal Ruang, Data Ruang, Kelola Akun, Analitik). |
| **Header** | 64 px | Identitas sistem, indikator *role* pengguna (*Administrator* / *Dosen*), dan tombol keluar. |
| **Workspace** | Fleksibel | Area konten utama (kartu ringkasan, denah Digital Twin 2D, tabel jadwal, form CRUD, dan grafik analitik). |

### Palet Warna Grayscale

| Elemen | Kode Warna | Keterangan |
|---|---|---|
| Background | `#F5F5F5` | Latar area kerja aplikasi |
| Card | `#FFFFFF` | Panel konten, tabel, dan formulir |
| Sidebar | `#E5E5E5` | Latar menu navigasi samping |
| Header | `#F0F0F0` | Latar bilah atas aplikasi |
| Border | `#D4D4D4` | Garis pemisah kartu dan tabel |
| Tombol Utama & Aksen Aktif | `#404040` | Tombol aksi utama (*Simpan*, *Masuk*, *Jalankan Simulasi*) |
| Tombol Sekunder & Badge | `#E5E5E5` | Tombol batal, filter sekunder, dan status kosong |
| Peringatan / Konflik | `#171717` / `#262626` | Penanda kontras tinggi (*Over-Capacity* / Bentrok Jadwal) |
| Teks Utama | `#171717` | Judul dan isi konten utama |
| Teks Sekunder | `#737373` | Label pendukung dan *placeholder* |

---

## 3. Matriks Hak Akses Halaman (RBAC)

Sesuai dengan *Use Case Diagram* dan *Sequence Diagram*, sistem memiliki **2 aktor pengguna** dengan pembagian hak akses sebagai berikut:

| Halaman / Modul | Administrator *(Full Access CRUD)* | Dosen *(Read-Only)* |
|---|---|---|
| **1. Login (`UC-01`)** | ✓ | ✓ |
| **2. Dashboard Utama** | ✓ (Ringkasan, jadwal, notifikasi) | ✓ (Ringkasan & jadwal *Read-Only*) |
| **3. Digital Twin 2D & Simulasi (`UC-06`, `UC-07`)** | Pantau denah 2D & jalankan simulasi virtual | Pantau denah 2D & fasilitas (*Read-Only*) |
| **4. Jadwal & Ketersediaan Ruang (`UC-03`, `UC-05`, `UC-09`)** | Lihat ketersediaan & kelola jadwal (+ validasi `UC-09`) | Lihat ketersediaan ruang & jadwal (*Read-Only*) |
| **5. Kelola Data Ruang (`UC-02`)** | Kelola CRUD ruang & fasilitas virtual | — |
| **6. Kelola Akun & Hak Akses (`UC-04`)** | Kelola akun, *reset password*, & tetapkan *role* | — |
| **7. Analitik Utilisasi (`UC-08`)** | Lihat grafik utilisasi, *peak hours*, & unduh laporan | — |

---

## 4. Ringkasan Spesifikasi Tiap Halaman & Pemetaan Use Case

| No. | Layar Mockup | Use Case | Elemen Utama & Aturan Tampilan |
|:---:|:---|:---:|---|
| **1** | **Login & RBAC** | `UC-01` | Form *username/email* & *password*, pesan validasi kesalahan login, dan pengalihan otomatis sesuai *role* (*Administrator* vs *Dosen*). |
| **2** | **Dashboard Utama** | `UC-05`, `UC-06` | 3 kartu ringkasan (Total, Kosong, Terisi), tabel jadwal berlangsung, dan banner notifikasi peringatan sistem. |
| **3** | **Digital Twin 2D & Simulasi** | `UC-06`, `UC-07` | Denah ruang 2D (*Kosong*, *Terisi*, *Peringatan*) dengan panel kontrol simulasi virtual (peserta, suhu, cahaya, lampu, AC, proyektor) khusus *Administrator*. |
| **4** | **Jadwal & Ketersediaan** | `UC-03`, `UC-05`, `UC-09` | Filter waktu/tanggal, daftar ruang tersedia & terjadwal, serta form input jadwal dengan deteksi konflik otomatis (`UC-09`) yang menonaktifkan tombol simpan jika bentrok. |
| **5** | **Kelola Ruang & Akun** | `UC-02`, `UC-04` | Tabel CRUD ruang kelas beserta fasilitas virtual (`UC-02`) serta manajemen akun, kata sandi, dan penetapan *role* (`UC-04`) khusus *Administrator*. |
| **6** | **Analitik Utilisasi** | `UC-08` | Filter periode, metrik ringkas (Utilisasi, Jam Sibuk, Total Ruang), grafik batang *peak hours*, dan progres keterisian per ruang. |

---

## 5. Aturan Kondisi Antarmuka (Grayscale)

| Kondisi Sistem | Representasi pada Mockup Grayscale |
|---|---|
| **Ruang Kosong** | Kartu berbingkai garis putus-putus (`#A3A3A3`) dengan label abu-abu muda **Kosong**. |
| **Ruang Terisi** | Kartu solid (`#E5E5E5`) dengan label abu-abu gelap **Terisi**. |
| **Melebihi Kapasitas (*Over-Capacity*)** | Kartu berbingkai tebal (`#171717`) dengan label kontras **Peringatan** (teks putih di atas hitam). |
| **Jadwal Bentrok (`UC-09`)** | Banner peringatan kontras tinggi (`#262626`) dan tombol *Simpan* dinonaktifkan (`#A3A3A3`). |
| **Mode Dosen (*Read-Only*)** | Menu *Data Ruang*, *Kelola Akun*, *Analitik*, serta panel aksi CRUD/simulasi tidak ditampilkan. |

---

<div align="center">

**SMART CLASSROOM DIGITAL TWIN SYSTEM** · *INFORMATIKA TEAM © 2026*

</div>
