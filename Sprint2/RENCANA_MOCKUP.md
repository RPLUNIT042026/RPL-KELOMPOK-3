<div align="center">

# RENCANA MOCKUP (UI/UX BLUEPRINT)
### SMART CLASSROOM DIGITAL TWIN SYSTEM

*Perencanaan antarmuka, peta navigasi RBAC, komponen halaman, dan sketsa tata letak aplikasi web.*

</div>

---

## 1. Tujuan & Ruang Lingkup

Dokumen ini menjadi panduan desain antarmuka (*User Interface*) sebelum tahap pembuatan desain visual (Figma) dan implementasi kode *Frontend*. Seluruh tampilan dirancang untuk aplikasi web berbasis simulasi perangkat lunak (tanpa IoT fisik) dengan pembagian menu otomatis sesuai peran pengguna (**RBAC**).

---

## 2. Panduan Gaya Visual (Design System Ringkas)

| Elemen | Ketentuan Desain | Fungsi |
|---|---|---|
| **Warna Utama** | Royal Blue (`#2563EB`) & Deep Navy (`#1E3A8A`) | Tombol aksi utama, menu aktif, dan aksen header. |
| **Status: Kosong** | Hijau (`#16A34A`) | Menandakan ruang kelas tersedia / tidak ada jadwal aktif. |
| **Status: Terisi** | Biru / Kuning (`#2563EB` / `#D97706`) | Menandakan ruang sedang digunakan atau terjadwal. |
| **Status: Peringatan** | Merah (`#DC2626`) | Menandakan konflik jadwal (`UC-09`) atau kondisi simulasi tidak normal. |
| **Tipografi** | Sans-Serif (`Inter` / `Roboto`) | Keterbacaan tinggi untuk tabel jadwal, angka kapasitas, dan metrik grafik. |

---

## 3. Peta Navigasi & Hak Akses RBAC

```mermaid
flowchart LR
    Login["M-01: Halaman Login"] --> Role{Verifikasi RBAC}

    Role -->|Administrator| Dash["M-02: Dashboard Utama"]
    Role -->|Dosen| Dash
    Role -->|Pengelola Fasilitas| Dash

    Dash --> Twin["M-03: Digital Twin 2D & Simulasi"]
    Dash --> Jadwal["M-04: Ketersediaan & Jadwal Kuliah"]
    Dash --> Ruang["M-05: Kelola Data Ruang"]
    Dash --> Akun["M-06: Kelola Akun & Role"]
    Dash --> Analitik["M-07: Analitik Utilisasi"]
```

### Matriks Akses Halaman per Role

| Kode | Halaman | Administrator | Dosen | Pengelola Fasilitas |
|---|---|---|---|---|
| **M-01** | Halaman Login | Akses | Akses | Akses |
| **M-02** | Dashboard Utama | Full Ringkasan | Ringkasan Ruang & Jadwal | Ringkasan Ruang & Okupansi |
| **M-03** | Digital Twin 2D & Simulasi | Pantau + Simulasi | Pantau (*Read-Only*) | Pantau + Simulasi |
| **M-04** | Ketersediaan & Jadwal Kuliah | Lihat + Kelola (CRUD) | Lihat & Filter (*Read-Only*) | - |
| **M-05** | Kelola Data Ruang Kelas | Full CRUD | - | - |
| **M-06** | Kelola Akun & Hak Akses | Full CRUD | - | - |
| **M-07** | Dashboard Analitik Utilisasi | Lihat Analitik | - | Lihat Analitik |

---

## 4. Rincian Halaman & Sketsa Tata Letak (Wireframe)

### M-01 — Halaman Login (`UC-01`)
**Komponen Utama:** Logo/judul sistem, input *username/email*, input *password* (dengan tombol *show/hide*), kotak pesan *error* autentikasi, dan tombol **Masuk**.

```text
+----------------------------------------------------+
|         SMART CLASSROOM DIGITAL TWIN SYSTEM        |
|                                                    |
|   +--------------------------------------------+   |
|   | Username / Email                           |   |
|   +--------------------------------------------+   |
|   | Password                                   |   |
|   +--------------------------------------------+   |
|   | [Alert: Username atau password salah]      |   |
|   +--------------------------------------------+   |
|   |                 [ MASUK ]                  |   |
|   +--------------------------------------------+   |
+----------------------------------------------------+
```

---

### M-02 — Dashboard Utama (Ringkasan Sistem)
**Komponen Utama:**
- **Sidebar Navigasi:** Menu dinamis sesuai *role* pengguna (RBAC) + tombol Logout.
- **Kartu Ringkasan (KPI Cards):** Total Ruang, Ruang Kosong Saat Ini, Ruang Terisi, dan Jumlah Peringatan Aktif.
- **Daftar Jadwal Hari Ini:** Tabel ringkas jadwal yang sedang berlangsung.
- **Panel Notifikasi:** Peringatan jika ada ruang berstatus *over-capacity* atau suhu simulasi tidak normal.

---

### M-03 — Digital Twin 2D & Simulasi Virtual (`UC-06`, `UC-07`)
**Komponen Utama:**
- **Area Tengah (Denah Digital Twin 2D):** Kartu/denah ruang kelas interaktif yang menampilkan kode ruang, status (*Kosong/Terisi/Peringatan*), jumlah peserta vs kapasitas, serta indikator perangkat virtual (*Lampu, AC, Proyektor*).
- **Panel Kanan (Kontrol Simulasi — Khusus Admin & Pengelola Fasilitas):** Slider jumlah peserta, pengatur suhu & pencahayaan virtual, *toggle* ON/OFF perangkat virtual, dan tombol **Jalankan Simulasi**. *(Disembunyikan atau mode baca saja untuk Dosen).*

```text
+--------------------------------------------------------------------+
| HEADER: Smart Classroom Digital Twin       [Role Badge]  [Logout]  |
+--------------+--------------------------------+--------------------+
| SIDEBAR      | DENAH DIGITAL TWIN 2D          | PANEL SIMULASI     |
|              |                                | (Admin/Fasilitas)  |
| > Dashboard  | +------------+  +------------+ | Ruang: R-101       |
| * Twin 2D    | | R-101      |  | R-102      | | Okupansi: [====--] |
| > Jadwal     | | [Terisi]   |  | [Kosong]   | | Peserta : 32 / 40  |
| > Data Ruang | | 32/40 Kursi|  | 0/35 Kursi | | Suhu    : 23 C     |
| > Akun       | | AC:ON L:ON |  | AC:OFF     | | Cahaya  : 350 Lux  |
| > Analitik   | +------------+  +------------+ |                    |
|              |                                | Perangkat Virtual: |
|              | [Status Alert: Normal / Warn]  | [ON] Lampu [ON] AC |
|              |                                | [ON] Proyektor     |
|              |                                | [Jalankan Simulasi]|
+--------------+--------------------------------+--------------------+
```

---

### M-04 — Ketersediaan Ruang & Kelola Jadwal (`UC-03`, `UC-05`, `UC-09`)
**Komponen Utama:**
- **Bar Filter Pencarian:** Filter berdasarkan tanggal, rentang jam, kapasitas minimal, dan status ketersediaan (*Kosong / Terjadwal*).
- **Tabel Jadwal & Ruang:** Menampilkan mata kuliah, dosen pengampu, ruang, jam mulai-selesai, kapasitas, dan status fasilitas virtual.
- **Modal Tambah/Edit Jadwal (Khusus Admin):** Form pengisian jadwal disertai **banner peringatan konflik otomatis (`UC-09`)** apabila ruang atau dosen sudah terpakai pada jam yang sama.

---

### M-05 — Kelola Data Ruang Kelas (`UC-02`, Khusus Admin)
**Komponen Utama:**
- **Tombol Aksi:** `+ Tambah Ruang Kelas`.
- **Tabel Master Ruang:** Kolom Kode Ruang, Nama Gedung/Lantai, Kapasitas Kursi, Daftar Fasilitas Virtual (*AC, Lampu, Proyektor*), dan Aksi (*Edit / Hapus*).
- **Modal Form Ruang:** Input profil ruang dan *checklist* perangkat virtual yang tersedia.

---

### M-06 — Kelola Akun & Hak Akses (`UC-04`, Khusus Admin)
**Komponen Utama:**
- **Tombol Aksi:** `+ Buat Akun Baru`.
- **Tabel Pengguna:** Nama Lengkap, Username/Email, *Role Badge* (`Administrator`, `Dosen`, `Pengelola Fasilitas`), Status Akun (*Aktif/Nonaktif*), dan Aksi (*Ubah Role / Reset Password / Hapus*).

---

### M-07 — Dashboard Analitik Utilisasi (`UC-08`, Admin & Pengelola Fasilitas)
**Komponen Utama:**
- **Filter Periode:** Harian, Mingguan, atau Bulanan.
- **Grafik Jam Sibuk (*Peak Hours*):** Grafik batang jam penggunaan kelas paling padat.
- **Grafik Tingkat Keterisian Ruang:** Persentase pemakaian masing-masing ruang berdasarkan data jadwal dan log simulasi.

```text
+--------------------------------------------------------------------+
| HEADER: Analitik Utilisasi Ruang           [Filter: Bulan Ini v]   |
+--------------------------------------------------------------------+
| [Utilisasi: 76%]   [Jam Sibuk: 10:00-12:00]   [Total Ruang: 12]    |
+----------------------------------+---------------------------------+
| GRAFIK JAM SIBUK (PEAK HOURS)    | TINGKAT KETERISIAN PER RUANG    |
|                                  |                                 |
| 100% |      ##                   | R-101 : [################--] 85%|
|  75% |   ## ## ##                | R-102 : [############------] 62%|
|  50% |   ## ## ## ##             | R-103 : [##################] 92%|
|  25% |   ## ## ## ## ##          | R-104 : [########----------] 40%|
|      +-------------------        |                                 |
|        08 10 12 14 16            | [Ekspor Ringkasan]              |
+----------------------------------+---------------------------------+
```

---

## 5. Pemetaan Mockup terhadap Use Case

| Kode Mockup | Nama Halaman | Use Case Terkait |
|---|---|---|
| **M-01** | Halaman Login | `UC-01` |
| **M-02** | Dashboard Utama | Ringkasan `UC-05`, `UC-06`, `UC-08` |
| **M-03** | Digital Twin 2D & Simulasi Virtual | `UC-06`, `UC-07` |
| **M-04** | Ketersediaan Ruang & Kelola Jadwal | `UC-03`, `UC-05`, `UC-09` |
| **M-05** | Kelola Data Ruang Kelas | `UC-02` |
| **M-06** | Kelola Akun & Hak Akses | `UC-04` |
| **M-07** | Dashboard Analitik Utilisasi | `UC-08` |

---

<div align="center">

**SMART CLASSROOM DIGITAL TWIN SYSTEM**  
*INFORMATIKA TEAM © 2026*

</div>
