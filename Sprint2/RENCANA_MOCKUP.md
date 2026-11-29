<div align="center">

# ✦ UI/UX BLUEPRINT ✦
### RENCANA MOCKUP

**SMART CLASSROOM DIGITAL TWIN SYSTEM**

*Cetak biru antarmuka web berbasis simulasi perangkat lunak, autentikasi JWT, dan Role-Based Access Control (RBAC).*

![Blueprint](https://img.shields.io/badge/UI%2FUX-BLUEPRINT-38BDF8?style=for-the-badge&labelColor=0A1F44)
![Design](https://img.shields.io/badge/DESIGN-SYSTEM-2DD4BF?style=for-the-badge&labelColor=0A1F44)
![Platform](https://img.shields.io/badge/PLATFORM-WEB-818CF8?style=for-the-badge&labelColor=0A1F44)

</div>

---

## 🎯 01. TUJUAN & STANDAR TATA LETAK

Dokumen ini menjadi acuan perancangan desain visual (*Mockup*) dan pengembangan *Frontend*. Tata letak aplikasi menggunakan struktur **Dashboard Shell** standar.

| Komponen | Ukuran / Posisi | Fungsi |
|:---|:---|:---|
| 🧭 **Sidebar Navigasi** | Kiri, 240px | Menampilkan menu dinamis sesuai *role* pengguna. |
| 🖥️ **Top Header** | Atas, 64px | Menampilkan judul halaman aktif, lencana *role* (`Administrator` / `Dosen` / `Pengelola Fasilitas`), dan tombol *Logout*. |
| 📊 **Workspace Utama** | Tengah-Kanan, Fluid | Area kerja untuk tabel, denah 2D, panel simulasi, atau grafik analitik. |

---

## 🎨 02. DESIGN SYSTEM RINGKAS

Design System digunakan untuk menjaga konsistensi visual seluruh halaman aplikasi.

| Kategori | Token / Nilai | Penggunaan pada Antarmuka |
|:---|:---|:---|
| 🔵 **Primary Color** | `#2563EB` (*Royal Blue*) | Tombol aksi utama (*Simpan*, *Masuk*, *Simulasi*), tautan aktif. |
| 🌌 **Secondary / Header** | `#1E3A8A` (*Deep Navy*) | Latar header sidebar, aksen kartu ringkasan. |
| 🟢 **Status: Kosong** | `#16A34A` (*Emerald*) | Badge ruang tersedia dan indikator perangkat mati/aman. |
| 🔷 **Status: Terisi** | `#2563EB` / `#D97706` | Badge ruang sedang digunakan / terjadwal kuliah. |
| 🔴 **Status: Peringatan** | `#DC2626` (*Crimson*) | Alert bentrok jadwal (`UC-09`) dan peringatan *over-capacity* (`UC-07`). |
| ✍️ **Tipografi** | `Inter` / `Roboto` | Angka kapasitas, tabel jadwal, dan label grafik (*tabular numbers*). |

### 🌈 Visual Color Palette

<div align="center">

![Royal Blue](https://placehold.co/100x35/2563EB/FFFFFF?text=BLUE)
![Deep Navy](https://placehold.co/100x35/1E3A8A/FFFFFF?text=NAVY)
![Emerald](https://placehold.co/100x35/16A34A/FFFFFF?text=GREEN)
![Cyan](https://placehold.co/100x35/38BDF8/071A33?text=CYAN)
![Crimson](https://placehold.co/100x35/DC2626/FFFFFF?text=RED)

</div>

---

<div align="center">

# 🗺️ 03. PETA NAVIGASI & MATRIKS RBAC

<p>
  <b style="color:#1E3A8A;">NAVIGATION FLOW & ROLE-BASED ACCESS CONTROL</b>
</p>

</div>

<div style="background-color:#EFF6FF; border-left:5px solid #1E3A8A; padding:14px; border-radius:8px;">

Peta navigasi menggambarkan hubungan antara proses autentikasi pengguna dengan halaman-halaman utama sistem.

</div>

### 🔗 Navigation Flow

```mermaid
flowchart TD
    A[Login] --> B[Autentikasi JWT]
    B --> C{Validasi Role}
    C --> D[Administrator]
    C --> E[Dosen]
    C --> F[Pengelola Fasilitas]

    D --> G[Dashboard]
    E --> G
    F --> G

    G --> H[Digital Twin 2D & Simulation]
    G --> I[Availability & Schedule]
    G --> J[Room Data]
    G --> K[Accounts & Roles]
    G --> L[Utilization Analytics]

    classDef navy fill:#1E3A8A,stroke:#172554,color:#FFFFFF,stroke-width:2px;
    classDef blue fill:#2563EB,stroke:#1E40AF,color:#FFFFFF,stroke-width:2px;
    classDef light fill:#DBEAFE,stroke:#1E3A8A,color:#172554,stroke-width:2px;

    class A,B navy;
    class C blue;
    class D,E,F light;
    class G,H,I,J,K,L navy;
```

### 🔐 Hak Akses Menu per Role

<div style="background-color:#EFF6FF; border-left:5px solid #1E3A8A; padding:12px; border-radius:8px;">

Matriks Role-Based Access Control (RBAC) menunjukkan pembagian hak akses setiap pengguna berdasarkan peran masing-masing dalam sistem.

</div>

| Kode | Nama Halaman | Administrator | Dosen | Pengelola Fasilitas |
|---|---|---|---|---|
| **M-01** | Halaman Login | Akses | Akses | Akses |
| **M-02** | Dashboard Utama | Ringkasan Penuh | Ringkasan Ruang & Jadwal | Ringkasan Ruang & Okupansi |
| **M-03** | Digital Twin 2D & Simulasi | Pantau + Simulasi | Pantau (*Read-Only*) | Pantau + Simulasi |
| **M-04** | Ketersediaan & Jadwal Kuliah | Lihat + Kelola (CRUD) | Lihat & Filter (*Read-Only*) | - |
| **M-05** | Kelola Data Ruang Kelas | Full CRUD | - | - |
| **M-06** | Kelola Akun & Hak Akses | Full CRUD | - | - |
| **M-07** | Dashboard Analitik Utilisasi | Lihat Analitik | - | Lihat Analitik |

---

---

## 4. Rancangan Wireframe Setiap Halaman

### M-01 — Halaman Login (`UC-01`)
Menangani autentikasi pengguna dan mengarahkan ke dashboard sesuai *role* pada token JWT.

```text
┌──────────────────────────────────────────────────────┐
│         SMART CLASSROOM DIGITAL TWIN SYSTEM          │
│            Masuk untuk mengakses sistem              │
│                                                      │
│   Username / Email                                   │
│   ┌──────────────────────────────────────────────┐   │
│   │ admin@kampus.ac.id                           │   │
│   └──────────────────────────────────────────────┘   │
│                                                      │
│   Password                                           │
│   ┌──────────────────────────────────────────────┐   │
│   │ ************                          [Show] │   │
│   └──────────────────────────────────────────────┘   │
│                                                      │
│   ┌──────────────────────────────────────────────┐   │
│   │  ! Username atau password tidak sesuai       │   │
│   └──────────────────────────────────────────────┘   │
│                                                      │
│   ┌──────────────────────────────────────────────┐   │
│   │                    MASUK                     │   │
│   └──────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────┘
```

---

### M-02 — Dashboard Utama (Ringkasan Sistem)
Menampilkan ringkasan kondisi ruang secara cepat, jadwal yang sedang berlangsung, dan notifikasi peringatan.

```text
┌──────────────────────────────────────────────────────────────────────┐
│ Smart Classroom Digital Twin            [Role: Admin]  [Keluar]      │
├────────────────┬─────────────────────────────────────────────────────┤
│ * Dashboard    │ RINGKASAN HARI INI                                  │
│ > Digital Twin │ ┌───────────┐ ┌───────────┐ ┌───────────┐ ┌───────┐ │
│ > Jadwal Ruang │ │ Ruang: 12 │ │ Kosong: 4 │ │ Terisi: 8 │ │ Warn:1│ │
│ > Data Ruang   │ └───────────┘ └───────────┘ └───────────┘ └───────┘ │
│ > Kelola Akun  │ JADWAL BERLANGSUNG                                  │
│ > Analitik     │ ┌─────────────────────────────────────────────────┐ │
│                │ │ R-101 | Pemrograman Web   | 08:00-10:00 | Aktif │ │
│                │ │ R-102 | Basis Data        | 08:00-10:00 | Aktif │ │
│                │ └─────────────────────────────────────────────────┘ │
│                │ NOTIFIKASI TERBARU                                  │
│                │ [!] R-103: Okupansi simulasi melebihi kapasitas     │
└────────────────┴─────────────────────────────────────────────────────┘
```

---

### M-03 — Digital Twin 2D & Simulasi Virtual (`UC-06`, `UC-07`)
Denah 2D interaktif di tengah menampilkan status ruang dan perangkat virtual. Panel kanan digunakan Admin/Pengelola Fasilitas untuk menjalankan simulasi (*disembunyikan pada mode Dosen*).

```text
┌──────────────────────────────────────────────────────────────────────┐
│ Smart Classroom Digital Twin            [Role: Admin]  [Keluar]      │
├────────────────┬────────────────────────────────┬────────────────────┤
│ > Dashboard    │ DENAH DIGITAL TWIN 2D          │ PANEL SIMULASI     │
│ * Digital Twin │ ┌────────────┐  ┌────────────┐ │ Ruang : R-103      │
│ > Jadwal Ruang │ │ R-101      │  │ R-102      │ │ Status: Over-Cap   │
│ > Data Ruang   │ │ [Terisi]   │  │ [Kosong]   │ │                    │
│ > Kelola Akun  │ │ 32/40 Kursi│  │ 0/35 Kursi │ │ Jumlah Peserta:    │
│ > Analitik     │ │ AC:ON L:ON │  │ AC:OFF     │ │ [========>] 45/40  │
│                │ └────────────┘  └────────────┘ │ Suhu Virtual: 29 C │
│                │ ┌────────────┐  ┌────────────┐ │ Cahaya      : 350Lx│
│                │ │ R-103      │  │ R-104      │ │ Perangkat Virtual: │
│                │ │ [Warning!] │  │ [Kosong]   │ │ [ON] Lampu [ON] AC │
│                │ │ 45/40 Kursi│  │ 0/30 Kursi │ │ [ON] Proyektor     │
│                │ └────────────┘  └────────────┘ │    [ Jalankan ]    │
└────────────────┴────────────────────────────────┴────────────────────┘
```

---

### M-04 — Ketersediaan Ruang & Kelola Jadwal (`UC-03`, `UC-05`, `UC-09`)
Dosen memakai bar filter untuk mencari ruang kosong. Admin memiliki tombol `+ Tambah Jadwal` yang otomatis menampilkan peringatan bila terdeteksi jadwal bentrok (`UC-09`).

```text
┌──────────────────────────────────────────────────────────────────────┐
│ KETERSEDIAAN RUANG & JADWAL KULIAH             [+ Tambah Jadwal]     │
├──────────────────────────────────────────────────────────────────────┤
│ Filter: [Tanggal: 29/11/2026] [Jam: 08:00-10:00] [Min Kursi: 30]     │
├──────────────────────────────────────────────────────────────────────┤
│ Ruang | Mata Kuliah        | Dosen        | Jam         | Status     │
│ R-101 | Pemrograman Web    | Budi, M.Kom  | 08:00-10:00 | Terjadwal  │
│ R-102 | -                  | -            | 08:00-10:00 | Kosong     │
│ R-104 | -                  | -            | 08:00-10:00 | Kosong     │
├──────────────────────────────────────────────────────────────────────┤
│ MODAL TAMBAH JADWAL (Admin)                                          │
│ Ruang: [R-101 v]  Dosen: [Budi, M.Kom v]  Waktu: [08:00 - 10:00]     │
│ ┌──────────────────────────────────────────────────────────────────┐ │
│ │ [!] KONFLIK TERDETEKSI (UC-09): R-101 sudah dipakai pada jam ini │ │
│ └──────────────────────────────────────────────────────────────────┘ │
│                                        [ Batal ]  [ Simpan Jadwal ]  │
└──────────────────────────────────────────────────────────────────────┘
```

---

### M-05 & M-06 — Manajemen Data Ruang & Akun (`UC-02`, `UC-04`, Khusus Admin)
Kedua halaman menggunakan pola tabel CRUD standar dengan modal input untuk menambah/mengubah data ruang maupun menetapkan *role* pengguna.

```text
┌──────────────────────────────────────────────────────────────────────┐
│ MANAJEMEN RUANG (UC-02)                        [+ Tambah Ruang]      │
├──────────────────────────────────────────────────────────────────────┤
│ Kode  | Lokasi    | Kapasitas | Fasilitas Virtual       | Aksi       │
│ R-101 | Lt. 1     | 40 Kursi  | Lampu, AC, Proyektor    | [Edt][Hps] │
│ R-102 | Lt. 1     | 35 Kursi  | Lampu, AC               | [Edt][Hps] │
├──────────────────────────────────────────────────────────────────────┤
│ MANAJEMEN AKUN & HAK AKSES (UC-04)             [+ Buat Akun]         │
├──────────────────────────────────────────────────────────────────────┤
│ Nama          | Username       | Role                | Aksi          │
│ Siti Rahma    | siti@kampus    | Pengelola Fasilitas | [Role][Reset] │
│ Budi Santoso  | budi@kampus    | Dosen               | [Role][Reset] │
└──────────────────────────────────────────────────────────────────────┘
```

---

### M-07 — Dashboard Analitik Utilisasi (`UC-08`, Admin & Pengelola Fasilitas)
Menyajikan metrik efisiensi ruang, grafik jam sibuk (*peak hours*), dan perbandingan keterisian tiap ruang berdasarkan histori jadwal serta simulasi.

```text
┌──────────────────────────────────────────────────────────────────────┐
│ ANALITIK UTILISASI RUANG                      [Periode: Bulan Ini v] │
├──────────────────────────────────────────────────────────────────────┤
│ [Rata-rata Utilisasi: 76%]   [Jam Sibuk: 10:00-12:00]   [Ruang: 12]  │
├───────────────────────────────────┼──────────────────────────────────┤
│ GRAFIK JAM SIBUK (PEAK HOURS)     │ TINGKAT KETERISIAN PER RUANG     │
│ 100% │      ██                    │ R-101 : [██████████████░░] 85%   │
│  75% │   ██ ██ ██                 │ R-102 : [██████████░░░░░░] 62%   │
│  50% │   ██ ██ ██ ██              │ R-103 : [███████████████░] 92%   │
│  25% │   ██ ██ ██ ██ ██           │ R-104 : [██████░░░░░░░░░░] 40%   │
│      └────────────────────        │                                  │
│        08 10 12 14 16             │ [Unduh Laporan Ringkas]          │
└───────────────────────────────────┴──────────────────────────────────┘
```

---

## 5. Aturan Interaksi & State Antarmuka

| Kondisi / State | Perilaku Tampilan | Halaman Terkait |
|---|---|---|
| **Mode Read-Only (Dosen)** | Tombol *Tambah/Edit/Hapus* dan *Panel Kontrol Simulasi* disembunyikan atau dinonaktifkan. | `M-03`, `M-04` |
| **Konflik Jadwal (`UC-09`)** | Banner merah muncul otomatis di dalam modal form dan tombol *Simpan* ditahan hingga jadwal diubah. | `M-04` |
| **Anomali Simulasi (`UC-07`)** | Kartu ruang pada denah 2D berubah berbingkai merah (`[Warning!]`) disertai notifikasi di Dashboard. | `M-02`, `M-03` |
| **Data Kosong (*Empty State*)** | Menampilkan pesan informatif (misal *"Tidak ada ruang kosong pada jam tersebut"*) dan tombol reset filter. | `M-04`, `M-07` |

---

## 6. Pemetaan Mockup terhadap Use Case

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
