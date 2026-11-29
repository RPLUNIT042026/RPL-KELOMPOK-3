<div align="center">

<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&color=0:10172A,35:164E83,70:087EAD,100:38BDF8&height=200&section=header&text=SMART%20CLASSROOM%20DIGITAL%20TWIN%20SYSTEM&fontSize=31&fontColor=FFFFFF&fontAlignY=40&animation=fadeIn&desc=SMART%20CAMPUS%20%7C%20DIGITAL%20TWIN%20PROJECT&descAlignY=62&descSize=14"/>

<img src="https://readme-typing-svg.demolab.com?font=Orbitron&weight=700&size=20&duration=3000&pause=1000&color=5BC0BE&center=true&vCenter=true&width=640&height=45&lines=Mission+Control+%E2%80%A2+Online;Five+Minds%2C+One+Mission;Learn+%C2%B7+Create+%C2%B7+Collaborate" alt="Mission Control">

### 🌌 *“FIVE MINDS, ONE MISSION.”*

# 🧩 PROJECT PROFILE

*Versi digital dari ruang kuliah, tanpa perangkat keras tambahan.*

</div>

---

## 🎯 LATAR BELAKANG & MASALAH

- Pengelolaan dan pemantauan kondisi ruang kelas sering kali masih dilakukan secara manual atau bergantung pada perangkat IoT/sensor fisik yang membutuhkan biaya instalasi dan perawatan tambahan.
- Informasi terkait tata letak, pemanfaatan ruang, serta kondisi simulasi kelas belum terpusat dalam satu tampilan digital yang mudah diakses.
- Diperlukan model *digital twin* berbasis perangkat lunak yang dapat merepresentasikan ruang kelas secara terstruktur dan terukur sejak tahap perencanaan.

---

## 🚀 TUJUAN PROYEK

- Membangun prototipe **Smart Classroom Digital Twin System** yang berfungsi sebagai replika digital ruang kelas.
- Menyediakan antarmuka visual untuk memantau dan mensimulasikan kondisi ruang kelas secara terstruktur.
- Menerapkan alur kerja **Rekayasa Perangkat Lunak** yang rapi—mulai dari perencanaan, analisis kebutuhan, perancangan, implementasi, pengujian, hingga rilis.

---

## 📋 INFORMASI PROJECT

| ITEM | DETAIL |
|---|---|
| 🏷️ Nama Project | Smart Classroom Digital Twin System |
| 🖥️ Jenis | Aplikasi web (Digital Twin berbasis perangkat lunak) |
| 🏫 Domain | Manajemen fasilitas dan ruang kuliah kampus pintar |
| 🔁 Metodologi | Agile, kerangka kerja Scrum |
| 📍 Fase Saat Ini | Sprint 1: Analisis dan Desain Sistem |
| 🔌 Perangkat Keras | Tidak ada, seluruh data sensor disimulasikan oleh perangkat lunak |

---

## 📖 RINGKASAN

Aplikasi web yang merepresentasikan ruang kuliah universitas secara digital. Pengguna dapat mengelola data ruang kelas, menyusun jadwal kuliah tanpa bentrok, memantau kondisi ruang yang disimulasikan, dan menganalisis pemakaian ruang melalui dashboard visual.

---

## 👥 PENGGUNA SASARAN & HAK AKSES (RBAC)

| AKTOR | HAK AKSES | KEBUTUHAN UTAMA |
|---|---|---|
| 🛡️ **Administrator** | Full Access (CRUD) | Mengelola ruang kelas, jadwal, pengguna, dan konfigurasi sistem |
| 👨‍🏫 **Dosen** | Read-Only Access | Melihat ruang dan jadwal tersedia, kapasitas, serta status fasilitas virtual |
| 🏢 **Pengelola Fasilitas Kampus** | Monitoring & Simulation | Memantau okupansi, kondisi ruang, simulasi, dan analitik pemakaian |

---

## ⭐ FITUR UTAMA

| FITUR | DESKRIPSI |
|---|---|
| 🏫 Classroom Management | Profil ruang, kapasitas, dan fasilitas virtual (lampu, AC, proyektor) |
| 📅 Schedule Management | Penjadwalan kuliah dengan validasi bentrok otomatis (`<<include>>`) |
| 🗺️ Digital Twin Overview | Tampilan interaktif 2D/kartu untuk status ruang kelas |
| 👥 Occupancy Simulation | Simulasi jumlah peserta dan status kosong terisi |
| 📊 Utilization Analytics | Dashboard jam sibuk dan tingkat pemakaian ruang |
| 🔐 Role-Based Access | Hak akses berbeda untuk setiap aktor berbasis JWT & RBAC |

---

## 🧩 1. CONTEXT DIAGRAM

### 📐 Diagram Konteks

```mermaid
flowchart TD
    A["ADMINISTRATOR"]
    D["DOSEN"]
    P["PENGELOLA FASILITAS KAMPUS"]

    S(("Sistem Utama (Level 0):<br/>SMART CLASSROOM<br/>DIGITAL TWIN SYSTEM"))

    A -->|"Data ruang, jadwal,<br/>pengguna, dan konfigurasi sistem"| S
    S -->|"Informasi ruang,<br/>jadwal, dan status sistem"| A

    D -->|"Permintaan informasi<br/>ruang dan jadwal"| S
    S -->|"Informasi ruang tersedia,<br/>jadwal, kapasitas,<br/>dan fasilitas virtual"| D

    P -->|"Permintaan monitoring<br/>dan analisis ruang"| S
    S -->|"Status ruang,<br/>simulasi okupansi,<br/>dan analitik pemakaian"| P

    style S fill:#164E83,color:#FFFFFF,stroke:#38BDF8,stroke-width:3px
    style A fill:#0F294A,color:#FFFFFF,stroke:#38BDF8,stroke-width:2px
    style D fill:#0F294A,color:#FFFFFF,stroke:#38BDF8,stroke-width:2px
    style P fill:#0F294A,color:#FFFFFF,stroke:#5BC0BE,stroke-width:2px
```

### 📖 Penjelasan Context Diagram

- **Administrator ↔ Sistem:** Mengirim data ruang kelas, jadwal kuliah, data pengguna, dan konfigurasi sistem; menerima informasi ruang, jadwal, serta status pengelolaan sistem.
- **Dosen ↔ Sistem:** Mengirim permintaan informasi ruang kelas dan jadwal kuliah; menerima informasi ruang tersedia, jadwal aktif, kapasitas ruangan, dan status fasilitas virtual.
- **Pengelola Fasilitas Kampus ↔ Sistem:** Mengirim permintaan monitoring kondisi ruang dan analisis penggunaan; menerima status ruang (kosong/terisi), simulasi jumlah pengguna, analitik pemakaian, serta jam sibuk.

---

## 📐 2. USE CASE DIAGRAM & SPESIFIKASI

### 📊 Diagram Use Case

```mermaid
flowchart LR
    Admin(["🛡️ Administrator"])
    Dosen(["👨‍🏫 Dosen"])
    Fasilitas(["🏢 Pengelola Fasilitas Kampus"])

    subgraph System ["🖥️ SMART CLASSROOM DIGITAL TWIN SYSTEM"]
        direction TB
        UC1(["UC-01: Login & Autentikasi (RBAC)"])
        UC2(["UC-02: Kelola Data Ruang Kelas"])
        UC3(["UC-03: Kelola Jadwal Kuliah"])
        UC4(["UC-04: Kelola Akun & Hak Akses"])
        UC5(["UC-05: Lihat Ketersediaan Ruang & Jadwal"])
        UC6(["UC-06: Pantau Digital Twin 2D & Fasilitas"])
        UC7(["UC-07: Jalankan Simulasi Okupansi & Sensor"])
        UC8(["UC-08: Lihat Dashboard Analitik Utilisasi"])
        UC9(["UC-09: Validasi Konflik Jadwal Otomatis"])
    end

    Admin --> UC1 & UC2 & UC3 & UC4 & UC6 & UC7 & UC8
    Dosen --> UC1 & UC5 & UC6
    Fasilitas --> UC1 & UC6 & UC7 & UC8

    UC3 -.->|"<<include>>"| UC9
```

### 🔐 Matriks Hak Akses & Penjelasan Use Case

| KODE | USE CASE | 🛡️ ADMIN | 👨‍🏫 DOSEN | 🏢 FASILITAS | PENJELASAN FUNGSI |
|---|---|:---:|:---:|:---:|---|
| **UC-01** | Login & Autentikasi (RBAC) | ✅ | ✅ | ✅ | Autentikasi kredensial berbasis JWT dan pengalihan antarmuka sesuai *role*. |
| **UC-02** | Kelola Data Ruang Kelas | ✅ | ❌ | ❌ | CRUD profil ruang, kapasitas kursi, serta aset virtual (lampu, AC, proyektor). |
| **UC-03** | Kelola Jadwal Kuliah | ✅ | ❌ | ❌ | Menyusun jadwal kuliah dan otomatis memanggil **UC-09** saat disimpan. |
| **UC-04** | Kelola Akun & Hak Akses | ✅ | ❌ | ❌ | Pendaftaran akun pengguna, pengaturan ulang kata sandi, dan penetapan *role*. |
| **UC-05** | Lihat Ketersediaan Ruang & Jadwal | ✅ | ✅ | ✅ | Mengecek ruang kosong/terjadwal, kapasitas, dan fasilitas virtual sebelum kelas. |
| **UC-06** | Pantau Digital Twin 2D & Fasilitas | ✅ | ✅ | ✅ | Menampilkan denah 2D/kartu status ruang secara *real-time* beserta perangkat virtual. |
| **UC-07** | Simulasi Okupansi & Sensor | ✅ | ❌ | ✅ | Mensimulasikan jumlah peserta, status kosong/terisi, dan sensor perangkat lunak. |
| **UC-08** | Dashboard Analitik Utilisasi | ✅ | ❌ | ✅ | Menyajikan grafik jam sibuk (*peak hours*) dan persentase tingkat keterisian ruang. |
| **UC-09** | Validasi Konflik Jadwal Otomatis | ⚙️ *(Auto)* | ❌ | ❌ | Validasi otomatis (`<<include>>` dari **UC-03**) mencegah bentrok ruang/dosen di jam sama. |

---

## 🔄 3. SEQUENCE DIAGRAM TERPADU

### 📊 Diagram Urutan Interaksi Sistem

```mermaid
sequenceDiagram
    autonumber
    participant Admin as Administrator
    participant Dosen as Dosen
    participant Fasilitas as Pengelola Fasilitas Kampus
    participant FE as Web Frontend
    participant API as Backend API
    participant DB as Database

    Note over Admin,DB: 1. Login, Validasi Kredensial, Penerbitan JWT dan RBAC (UC-01)
    Admin->>FE: Input email dan password pada halaman login
    FE->>API: Kirim permintaan login
    API->>DB: Verifikasi kredensial dan role pengguna
    DB-->>API: Kembalikan status akun dan role
    alt Kredensial Valid
        API-->>FE: Terbitkan JWT dan hak akses RBAC
        FE-->>Admin: Buka Dashboard sesuai hak akses
    else Kredensial Tidak Valid
        API-->>FE: Tolak login autentikasi gagal
        FE-->>Admin: Tampilkan pesan gagal dan kembali ke Login
    end

    Note over Admin,DB: 2. Pengelolaan Ruang Kelas / Classroom Management (UC-02)
    Admin->>FE: Buka menu Manajemen Ruang Kelas
    FE->>API: Minta daftar ruang, kapasitas dan fasilitas virtual
    API->>DB: Query data ruang dan aset virtual
    DB-->>API: Kembalikan daftar ruang kelas
    API-->>FE: Tampilkan daftar ruang kelas

    alt Cari atau Filter Ruangan
        Admin->>FE: Input kata kunci atau filter gedung, kapasitas dan status
        FE->>API: Kirim parameter pencarian dan filter
        API->>DB: Saring data ruang sesuai kriteria
        DB-->>API: Kembalikan data ruang terfilter
        API-->>FE: Perbarui daftar ruang kelas
    else Tambah Ruang Kelas Baru
        Admin->>FE: Input kode, nama, gedung, lantai, kapasitas dan fasilitas
        FE->>API: Kirim data ruang kelas baru
        API->>DB: Cek keunikan kode ruang dan validasi input
        DB-->>API: Kembalikan status validasi dan kode ruang
        API-->>FE: Kirim hasil validasi atau data ruang dan state awal Digital Twin
        FE-->>Admin: Tampilkan pesan error atau notifikasi sukses dan perbarui daftar
    else Ubah Data atau Atur Kapasitas
        Admin->>FE: Pilih ruang dan ubah atribut atau kapasitas ruangan
        FE->>API: Kirim perubahan data dan kapasitas
        API->>DB: Validasi kapasitas lebih dari 0 dan perbarui data ruang bila valid
        DB-->>API: Kembalikan hasil validasi dan data ruang
        API-->>FE: Kirim pesan error atau notifikasi sukses dan rasio okupansi baru
        FE-->>Admin: Tampilkan pesan error atau perbarui informasi ruang
    else Hapus atau Nonaktifkan Ruang Kelas
        Admin->>FE: Pilih aksi hapus atau nonaktifkan ruang
        FE->>API: Kirim permintaan hapus atau nonaktifkan ruang
        API->>DB: Cek jadwal aktif pada ruang tersebut
        DB-->>API: Kembalikan status jadwal aktif ruangan
        API-->>FE: Kirim peringatan jadwal aktif atau saran Maintenance atau konfirmasi nonaktif
        FE-->>Admin: Tampilkan peringatan atau perbarui daftar ruang aktif
    end

    Note over Admin,DB: 3. Kelola Jadwal dan Validasi Bentrok Otomatis (UC-03 ke UC-09)
    Admin->>FE: Input data jadwal kuliah (mata kuliah, dosen, waktu, ruang)
    FE->>API: Kirim data jadwal kuliah beserta JWT
    API->>DB: Jalankan UC-09 (cek bentrok ruang/dosen/jam) dan simpan bila aman
    DB-->>API: Kembalikan hasil pengecekan konflik dan status simpan
    alt Jadwal Bentrok
        API-->>FE: Tolak simpan dan kirim detail bentrok jadwal
        FE-->>Admin: Tampilkan peringatan jadwal bentrok
    else Tidak Ada Bentrok
        API-->>FE: Konfirmasi jadwal tersimpan dan status sistem
        FE-->>Admin: Tampilkan konfirmasi dan informasi jadwal
    end

    Note over Dosen,DB: 4. Cek Ruang Tersedia, Jadwal dan Fasilitas Virtual (UC-05 dan UC-06)
    Dosen->>FE: Minta info ruang tersedia, jadwal, kapasitas dan fasilitas virtual
    FE->>API: Kirim permintaan data ruang dan jadwal
    API->>DB: Ambil data ruang, jadwal aktif, kapasitas dan fasilitas virtual
    DB-->>API: Kembalikan data ruang, jadwal dan aset virtual
    API-->>FE: Kirim daftar ruang tersedia, jadwal, kapasitas dan fasilitas virtual
    FE-->>Dosen: Tampilkan informasi ruang dan jadwal pada layar Dosen

    Note over Fasilitas,DB: 5. Simulasi Okupansi, Digital Twin 2D dan Analitik (UC-06, UC-07, UC-08)
    Fasilitas->>FE: Jalankan simulasi okupansi dan sensor virtual (UC-07)
    FE->>API: Kirim parameter simulasi jumlah peserta dan kondisi ruang
    API->>DB: Hitung status ruang/okupansi, simpan log dan perbarui analitik
    DB-->>API: Kembalikan state Digital Twin dan metrik jam sibuk/utilisasi
    API-->>FE: Kirim status ruang, simulasi okupansi dan analitik pemakaian
    FE-->>Fasilitas: Tampilkan Digital Twin 2D, okupansi dan grafik analitik

    Note over Admin,DB: 6. Logout dan Pembersihan Sesi
    Admin->>FE: Pilih menu Logout
    FE->>API: Kirim permintaan akhiri sesi
    API-->>FE: Konfirmasi sesi diakhiri
    FE->>FE: Hapus token dan bersihkan state aplikasi
    FE-->>Admin: Arahkan kembali ke halaman Login
```

### 📖 Penjelasan Sequence Diagram

1. **Autentikasi & Hak Akses (`UC-01`):** Pengguna masuk menggunakan email dan kata sandi; *Backend* memverifikasi kredensial serta menerbitkan token JWT dan hak akses (*RBAC*) untuk membuka *Dashboard*.
2. **Pengelolaan Ruang Kelas (`UC-02`):** Mencakup pencarian/penyaringan ruang, penambahan ruang baru (validasi kode unik dan pembuatan *state* awal *Digital Twin*), pengubahan kapasitas (`> 0` dan hitung ulang rasio okupansi), serta penonaktifan/penghapusan (diblokir dan disarankan ke status *Maintenance* bila masih ada jadwal aktif).
3. **Pengelolaan Jadwal & Validasi Bentrok (`UC-03` & `UC-09`):** Setiap penyimpanan jadwal otomatis memeriksa bentrok ruang maupun dosen di database sebelum menyimpan dan mengembalikan konfirmasi.
4. **Pengecekan Ruang & Jadwal oleh Dosen (`UC-05` & `UC-06`):** Dosen mengambil daftar ruang tersedia, jadwal kuliah, kapasitas, serta status fasilitas virtual (lampu, AC, proyektor).
5. **Simulasi Okupansi, Digital Twin 2D & Analitik (`UC-06`, `UC-07`, `UC-08`):** Pengelola Fasilitas Kampus menjalankan simulasi peserta dan perangkat lunak tanpa IoT fisik; sistem memperbarui status kosong/terisi, denah 2D, dan grafik jam sibuk.
6. **Pengakhiran Sesi (*Logout*):** Menginvalidasi sesi, membersihkan token/state aplikasi, dan mengarahkan pengguna kembali ke halaman *Login*.

---

## 🔀 4. SYSTEM FLOWCHART

### 📊 Flowchart Alur Utama Sistem

```mermaid
flowchart TD
    Start(["Mulai: User Membuka Aplikasi"]) --> ShowLogin["Sistem Menampilkan Halaman Login"]
    ShowLogin --> InputCred["User Memasukkan Email dan Password"]
    InputCred --> ValidateAuth{"Validasi Autentikasi\ndi Backend?"}

    ValidateAuth -- "Tidak Valid" --> ShowAuthErr["Sistem Menampilkan Pesan\nAutentikasi Gagal"]
    ShowAuthErr --> ShowLogin

    ValidateAuth -- "Valid" --> GenToken["Sistem Menerbitkan JWT\n& Memuat Hak Akses (RBAC)"]
    GenToken --> ShowDash["Pengguna Masuk ke Dashboard\n(Ringkasan KPI & Navigasi Sidebar)"]

    ShowDash --> SelectMenu{"Pengguna Memilih Menu"}

    SelectMenu -- "1. Manajemen Ruang Kelas" --> ProcessRoom["Sistem Memproses Permintaan\nData & Pengelolaan Ruang Kelas"]
    SelectMenu -- "2. Manajemen Jadwal" --> ProcessSched["Sistem Memproses Permintaan\nJadwal & Validasi Bentrok"]
    SelectMenu -- "3. Digital Twin Overview" --> ProcessDT["Sistem Memuat State Simulasi\n& Render Visual Digital Twin"]
    SelectMenu -- "4. Analitik & Penggunaan" --> ProcessAnalytics["Sistem Mengagregasi Data\nOkupansi & Utilisasi Ruangan"]
    SelectMenu -- "5. Profil Pengguna" --> ProcessProfile["Sistem Memproses Informasi\nProfil Akun Pengguna"]
    SelectMenu -- "6. Logout" --> EndSession["Pengguna Mengakhiri Sesi\n(Invalidasi Token & Clear State)"]

    ProcessRoom --> DisplayInfo["Sistem Menampilkan Informasi\nRuang Kelas / Hasil Pemrosesan"]
    ProcessSched --> DisplayInfo
    ProcessDT --> DisplayInfo
    ProcessAnalytics --> DisplayInfo
    ProcessProfile --> DisplayInfo

    DisplayInfo --> ContinueCheck{"Lanjutkan Aktivitas\nLain?"}
    ContinueCheck -- "Ya" --> ShowDash
    ContinueCheck -- "Tidak" --> EndSession

    EndSession --> RedirectLogin["Sistem Mengarahkan Kembali\nke Halaman Login"]
    RedirectLogin --> Stop(["Selesai"])
```

### 📊 Flowchart Proses Pengelolaan Ruang Kelas (*Classroom Management*)

```mermaid
flowchart TD
    StartRM(["Mulai: Masuk Menu Classroom Management"]) --> LoadRooms["Sistem Mengambil & Menampilkan\nDaftar Ruang Kelas"]
    LoadRooms --> ActionChoice{"Pilih Aksi\nPengelolaan"}

    ActionChoice -- "Cari / Filter" --> ApplyFilter["Input Kata Kunci / Filter Gedung,\nKapasitas & Status"]
    ApplyFilter --> QueryFiltered["Sistem Menyaring Data dari Database"]
    QueryFiltered --> LoadRooms

    ActionChoice -- "Tambah Ruang Baru" --> FormAdd["Input Kode Ruang, Nama, Gedung,\nLantai, Kapasitas & Fasilitas"]
    FormAdd --> CheckUnique{"Kode Ruang Unik &\nInput Valid?"}
    CheckUnique -- "Tidak" --> ErrAdd["Tampilkan Pesan Validasi Error"]
    ErrAdd --> FormAdd
    CheckUnique -- "Ya" --> InsertDB["Simpan Ruang Kelas Baru &\nBuat State Awal Digital Twin"]
    InsertDB --> NotifyOK["Tampilkan Notifikasi Sukses"]
    NotifyOK --> LoadRooms

    ActionChoice -- "Ubah Data / Atur Kapasitas" --> SelectEdit["Pilih Ruang Kelas & Edit Atribut\natau Kapasitas Ruangan"]
    SelectEdit --> CheckCap{"Kapasitas > 0 &\nFormat Valid?"}
    CheckCap -- "Tidak" --> ErrEdit["Tampilkan Pesan Error Kapasitas"]
    ErrEdit --> SelectEdit
    CheckCap -- "Ya" --> UpdateDB["Perbarui Data Ruang & Hitung Ulang\nRasio Okupansi Digital Twin"]
    UpdateDB --> NotifyOK

    ActionChoice -- "Hapus / Nonaktifkan" --> CheckActiveSched{"Ada Jadwal Aktif\npada Ruangan Ini?"}
    CheckActiveSched -- "Ya" --> WarnSched["Tolak Hapus Permanen;\nSarankan Ubah Status ke Maintenance"]
    WarnSched --> LoadRooms
    CheckActiveSched -- "Tidak" --> SoftDelete["Nonaktifkan / Hapus Data Ruang\ndari Daftar Aktif"]
    SoftDelete --> NotifyOK

    ActionChoice -- "Kembali ke Dashboard" --> EndRM(["Selesai"])
```

---

## 🎨 5. RENCANA MOCKUP UI/UX

- **Identitas Visual:** Tema gelap biru *navy* (`#0A192F` / `#10172A` latar utama, `#0F294A` / `#164E83` *card* dan *panel*, aksen `#38BDF8` & `#5BC0BE`) yang selaras dengan keseluruhan diagram sistem.
- **Struktur Layar Utama:**
  1. **Halaman Login (`UC-01`):** Form email, kata sandi, validasi gagal login, dan pengalihan ke *Dashboard* sesuai *role*.
  2. **Dashboard Utama (`UC-01`):** Ringkasan KPI (total ruang, ruang tersedia/terisi, rata-rata okupansi) + *sidebar* navigasi.
  3. **Classroom Management (`UC-02`):** Daftar ruang, filter gedung/kapasitas/status, form tambah/ubah kapasitas, serta proteksi hapus ruang berjadwal aktif.
  4. **Schedule Management (`UC-03`, `UC-09`):** Input jadwal kuliah dengan peringatan otomatis bila terjadi bentrok ruang atau dosen.
  5. **Room & Schedule Availability (`UC-05`):** Pencarian ruang kosong/terjadwal beserta kapasitas dan kesiapan fasilitas virtual bagi Dosen.
  6. **Digital Twin Overview — 2D (`UC-06`):** Denah/kartu ruang interaktif dengan status *Vacant*, *Occupied*, *Maintenance*, rasio okupansi, dan detail perangkat virtual (Lampu, AC, Proyektor).
  7. **Occupancy Simulation (`UC-07`):** Panel kontrol simulasi jumlah peserta, status ruangan, perangkat virtual, dan log simulasi *real-time*.
  8. **Utilization Analytics (`UC-08`):** Grafik jam sibuk (*peak hours*) dan tingkat keterisian per ruang/gedung.
  9. **User & Role Management, Profil & Logout (`UC-01`, `UC-04`):** Pengelolaan akun & *role* oleh Administrator, profil pengguna, dan *logout* untuk membersihkan sesi.

---

## 🧰 TEKNOLOGI YANG DIRENCANAKAN

| LAYER | TEKNOLOGI |
|---|---|
| Frontend | React / Next.js (TypeScript), Tailwind CSS, Recharts |
| Backend | Node.js, Express.js (TypeScript), REST API, JWT |
| Database | PostgreSQL, Prisma ORM |
| DevOps | Docker, Docker Compose, Nginx, GitHub Actions |

---

<div align="center">

# 💻 LANGUAGES & TECHNOLOGIES

<img src="https://skillicons.dev/icons?i=html,css,js,python,github,vscode&theme=dark" />

<br/><br/>

![HTML](https://img.shields.io/badge/HTML-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)

<br/><br/>

<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&color=0:10172A,35:164E83,70:087EAD,100:38BDF8&height=140&section=footer&text=DESIGN%20%E2%80%A2%20DEVELOP%20%E2%80%A2%20INNOVATE&fontSize=22&fontColor=FFFFFF&animation=fadeIn"/>

**INFORMATIKA TEAM © 2026**

</div>
