
<div align="center">

# SEQUENCE DIAGRAM


*Alur interaksi antar objek dan komponen sistem berdasarkan skenario Use Case*

![Navy](https://img.shields.io/badge/THEME-DEEP_NAVY-172554?style=for-the-badge)
![Mermaid](https://img.shields.io/badge/DIAGRAM-MERMAID-1E40AF?style=for-the-badge)

</div>

---

## 1. Gambaran Umum Sequence Diagram

Sequence Diagram menggambarkan urutan interaksi antar aktor, antarmuka web (*Frontend*), layanan backend (*API & RBAC*), *Simulation/Validation Engine*, dan *Database* secara kronologis berdasarkan waktu.


### Komponen / Lifeline Utama

| Komponen | Peran dalam Sistem |
|:---|:---|
| **Aktor** (`Admin`, `Dosen`, `Fasilitas`) | Pengguna eksternal sistem sesuai peran pada RBAC. |
| **Web Frontend (`UI`)** | Antarmuka aplikasi web (halaman login, jadwal, Digital Twin 2D, dan dashboard analitik). |
| **Backend API & RBAC (`API`)** | Layanan REST API yang menangani autentikasi JWT, otorisasi *role*, serta orkestrasi logika bisnis. |
| **Validation / Simulation Engine** | Modul pemroses validasi konflik jadwal (`UC-09`), simulasi okupansi/sensor virtual (`UC-07`), dan kalkulasi analitik (`UC-08`). |
| **Database (`DB`)** | Penyimpanan data pengguna, ruang kelas, jadwal kuliah, status fasilitas virtual, dan log simulasi. |

---

## 2. SD-01: Login & Autentikasi RBAC (UC-01)

```mermaid
%%{init: {
  'theme': 'base',
  'themeVariables': {
    'background': '#F8FAFC',
    'primaryColor': '#172554',
    'primaryTextColor': '#F8FAFC',
    'primaryBorderColor': '#1E40AF',
    'lineColor': '#3B82F6',
    'secondaryColor': '#DBEAFE',
    'tertiaryColor': '#EFF6FF',
    'actorBkg': '#172554',
    'actorBorder': '#3B82F6',
    'actorTextColor': '#FFFFFF',
    'actorLineColor': '#64748B',
    'signalColor': '#1E40AF',
    'signalTextColor': '#1E293B',
    'labelBoxBkgColor': '#172554',
    'labelBoxBorderColor': '#3B82F6',
    'labelTextColor': '#FFFFFF',
    'loopTextColor': '#172554',
    'noteBkgColor': '#DBEAFE',
    'noteBorderColor': '#2563EB',
    'noteTextColor': '#172554',
    'activationBkgColor': '#1D4ED8',
    'activationBorderColor': '#1E40AF'
  }
}}%%
sequenceDiagram
    autonumber
    actor User as 👤 Pengguna<br/>(Admin / Dosen / Fasilitas)
    participant UI as 🖥️ Web Frontend
    participant Auth as 🔐 Auth & RBAC Service
    participant DB as 🗄️ Database

    User->>UI: Buka halaman login & masukkan kredensial
    activate UI
    UI->>Auth: POST /api/auth/login (username, password)
    activate Auth
    Auth->>DB: Query data akun & role pengguna
    activate DB
    DB-->>Auth: Data akun & password hash
    deactivate DB

    Auth->>Auth: Verifikasi password & status akun

    alt Kredensial Valid
        Auth->>Auth: Generate Token JWT + klaim Role (RBAC)
        Auth-->>UI: 200 OK (JWT Token, Role, Profil)
        UI->>UI: Simpan token & muat menu sesuai Role
        UI-->>User: Tampilkan Dashboard sesuai hak akses
    else Kredensial Tidak Valid
        Auth-->>UI: 401 Unauthorized (Pesan kesalahan)
        UI-->>User: Tampilkan notifikasi login gagal
    end

    deactivate Auth
    deactivate UI
```

---

## 3. SD-02: Kelola Jadwal Kuliah & Validasi Konflik Otomatis (UC-03 `<<include>>` UC-09)

```mermaid
%%{init: {
  'theme': 'base',
  'themeVariables': {
    'background': '#F8FAFC',
    'primaryColor': '#172554',
    'primaryTextColor': '#F8FAFC',
    'primaryBorderColor': '#1E40AF',
    'lineColor': '#3B82F6',
    'secondaryColor': '#DBEAFE',
    'tertiaryColor': '#EFF6FF',
    'actorBkg': '#172554',
    'actorBorder': '#3B82F6',
    'actorTextColor': '#FFFFFF',
    'actorLineColor': '#64748B',
    'signalColor': '#1E40AF',
    'signalTextColor': '#1E293B',
    'labelBoxBkgColor': '#172554',
    'labelBoxBorderColor': '#3B82F6',
    'labelTextColor': '#FFFFFF',
    'loopTextColor': '#172554',
    'noteBkgColor': '#DBEAFE',
    'noteBorderColor': '#2563EB',
    'noteTextColor': '#172554',
    'activationBkgColor': '#1D4ED8',
    'activationBorderColor': '#1E40AF'
  }
}}%%
sequenceDiagram
    autonumber
    actor Admin as 🛡️ Administrator
    participant UI as 🖥️ Halaman Kelola Jadwal
    participant API as ⚙️ Backend API & RBAC
    participant Validator as 🔍 Schedule Validator (UC-09)
    participant DB as 🗄️ Database

    Admin->>UI: Input/ubah jadwal (ruang, dosen, mata kuliah, waktu)
    activate UI
    UI->>API: POST /api/schedules (JWT + Data Jadwal)
    activate API

    API->>API: Verifikasi JWT & cek hak akses (Role = Admin)

    alt Hak Akses Valid
        API->>Validator: Validasi konflik jadwal (ruang, dosen, rentang waktu)
        activate Validator
        Validator->>DB: Cek jadwal eksisting pada ruang & dosen terkait
        activate DB
        DB-->>Validator: Daftar jadwal pada rentang waktu tersebut
        deactivate DB

        Validator->>Validator: Analisis irisan waktu ruang & dosen

        alt Terjadi Konflik Jadwal
            Validator-->>API: Konflik terdeteksi (detail bentrok)
            API-->>UI: 409 Conflict (Jadwal ruang/dosen bentrok)
            UI-->>Admin: Tampilkan peringatan konflik jadwal
        else Tidak Ada Konflik
            Validator-->>API: Validasi lolos (Aman)
            API->>DB: INSERT / UPDATE data jadwal kuliah
            activate DB
            DB-->>API: Konfirmasi jadwal tersimpan
            deactivate DB
            API-->>UI: 201 Created / 200 OK
            UI-->>Admin: Tampilkan notifikasi jadwal berhasil disimpan
        end
        deactivate Validator
    else Akses Ditolak
        API-->>UI: 403 Forbidden
        UI-->>Admin: Tampilkan pesan akses ditolak
    end

    deactivate API
    deactivate UI
```

---

## 4. SD-03: Pantau Digital Twin 2D & Simulasi Okupansi/Sensor Virtual (UC-06 & UC-07)

```mermaid
%%{init: {
  'theme': 'base',
  'themeVariables': {
    'background': '#F8FAFC',
    'primaryColor': '#172554',
    'primaryTextColor': '#F8FAFC',
    'primaryBorderColor': '#1E40AF',
    'lineColor': '#3B82F6',
    'secondaryColor': '#DBEAFE',
    'tertiaryColor': '#EFF6FF',
    'actorBkg': '#172554',
    'actorBorder': '#3B82F6',
    'actorTextColor': '#FFFFFF',
    'actorLineColor': '#64748B',
    'signalColor': '#1E40AF',
    'signalTextColor': '#1E293B',
    'labelBoxBkgColor': '#172554',
    'labelBoxBorderColor': '#3B82F6',
    'labelTextColor': '#FFFFFF',
    'loopTextColor': '#172554',
    'noteBkgColor': '#DBEAFE',
    'noteBorderColor': '#2563EB',
    'noteTextColor': '#172554',
    'activationBkgColor': '#1D4ED8',
    'activationBorderColor': '#1E40AF'
  }
}}%%
sequenceDiagram
    autonumber
    actor User as 🏢 Pengelola Fasilitas / 🛡️ Admin
    participant UI as 🗺️ Digital Twin 2D UI
    participant API as ⚙️ Backend API & RBAC
    participant Sim as 🧪 Simulation Engine
    participant DB as 🗄️ Database

    Note over User,DB: Bagian A: Memantau Kondisi Digital Twin 2D (UC-06)
    User->>UI: Pilih ruang kelas pada denah Digital Twin 2D
    activate UI
    UI->>API: GET /api/rooms/{id}/digital-twin (JWT)
    activate API
    API->>DB: Ambil data ruang, kapasitas, status okupansi & perangkat virtual
    activate DB
    DB-->>API: Data kondisi ruang terkini
    deactivate DB
    API-->>UI: 200 OK (State Digital Twin & fasilitas virtual)
    deactivate API
    UI-->>User: Render denah 2D (status kosong/terisi, lampu, AC, proyektor)
    deactivate UI

    Note over User,DB: Bagian B: Menjalankan Simulasi Okupansi & Perangkat Virtual (UC-07)
    User->>UI: Atur parameter simulasi (jumlah peserta, suhu/cahaya, perangkat)
    activate UI
    UI->>API: POST /api/rooms/{id}/simulate (JWT + Parameter Simulasi)
    activate API
    API->>API: Verifikasi JWT & Role (Admin / Pengelola Fasilitas)
    API->>Sim: Jalankan simulasi kondisi ruang & respons perangkat virtual
    activate Sim
    Sim->>Sim: Hitung rasio okupansi, suhu virtual, & status perangkat
    Sim->>DB: Simpan pembaruan status ruang & log simulasi
    activate DB
    DB-->>Sim: Konfirmasi tersimpan
    deactivate DB

    alt Kondisi Tidak Normal / Over-Capacity
        Sim-->>API: Status Warning (mis. melebihi kapasitas / suhu tinggi)
        API-->>UI: 200 OK + Notifikasi Peringatan
        UI-->>User: Perbarui Digital Twin 2D & tampilkan alert peringatan
    else Kondisi Normal
        Sim-->>API: Status Normal (model Digital Twin diperbarui)
        API-->>UI: 200 OK (State terbaru)
        UI-->>User: Perbarui visualisasi Digital Twin 2D secara real-time
    end

    deactivate Sim
    deactivate API
    deactivate UI
```

---

## 5. SD-04: Cek Ketersediaan Ruang (Dosen) & Dashboard Analitik Utilisasi (UC-05 & UC-08)

```mermaid
%%{init: {
  'theme': 'base',
  'themeVariables': {
    'background': '#F8FAFC',
    'primaryColor': '#172554',
    'primaryTextColor': '#F8FAFC',
    'primaryBorderColor': '#1E40AF',
    'lineColor': '#3B82F6',
    'secondaryColor': '#DBEAFE',
    'tertiaryColor': '#EFF6FF',
    'actorBkg': '#172554',
    'actorBorder': '#3B82F6',
    'actorTextColor': '#FFFFFF',
    'actorLineColor': '#64748B',
    'signalColor': '#1E40AF',
    'signalTextColor': '#1E293B',
    'labelBoxBkgColor': '#172554',
    'labelBoxBorderColor': '#3B82F6',
    'labelTextColor': '#FFFFFF',
    'loopTextColor': '#172554',
    'noteBkgColor': '#DBEAFE',
    'noteBorderColor': '#2563EB',
    'noteTextColor': '#172554',
    'activationBkgColor': '#1D4ED8',
    'activationBorderColor': '#1E40AF'
  }
}}%%
sequenceDiagram
    autonumber
    actor Dosen as 👨‍🏫 Dosen
    actor Fasilitas as 🏢 Pengelola Fasilitas
    participant UI as 🖥️ Web Frontend
    participant API as ⚙️ Backend API & RBAC
    participant Analytics as 📈 Analytics Service
    participant DB as 🗄️ Database

    Note over Dosen,DB: Skenario 1: Cek Ketersediaan Ruang & Jadwal (UC-05)
    Dosen->>UI: Filter waktu, kapasitas, atau ruang kelas
    activate UI
    UI->>API: GET /api/rooms/availability?time=... (JWT)
    activate API
    API->>API: Verifikasi JWT & Role (Read-Only Access)
    API->>DB: Query ruang kosong/terjadwal, kapasitas & fasilitas virtual
    activate DB
    DB-->>API: Daftar ruang & jadwal kuliah
    deactivate DB
    API-->>UI: 200 OK (Data ketersediaan ruang)
    deactivate API
    UI-->>Dosen: Tampilkan daftar ruang tersedia, kapasitas, & status fasilitas
    deactivate UI

    Note over Fasilitas,DB: Skenario 2: Lihat Dashboard Analitik Utilisasi (UC-08)
    Fasilitas->>UI: Buka menu Dashboard Analitik Utilisasi
    activate UI
    UI->>API: GET /api/analytics/utilization (JWT)
    activate API
    API->>API: Verifikasi JWT & Role (Admin / Pengelola Fasilitas)
    API->>Analytics: Proses data analitik pemakaian ruang
    activate Analytics
    Analytics->>DB: Ambil histori jadwal kuliah & log simulasi okupansi
    activate DB
    DB-->>Analytics: Dataset jadwal & okupansi historis
    deactivate DB
    Analytics->>Analytics: Hitung persentase utilisasi ruang & jam sibuk (peak hours)
    Analytics-->>API: Hasil agregasi metrik & grafik
    deactivate Analytics
    API-->>UI: 200 OK (Data grafik utilisasi & peak hours)
    deactivate API
    UI-->>Fasilitas: Tampilkan grafik jam sibuk, tingkat keterisian, & efisiensi ruang
    deactivate UI
```

---

## 6. Penjelasan Detail Setiap Sequence Diagram

### 1. Penjelasan SD-01: Login & Autentikasi RBAC (`UC-01`)

Diagram ini menjelaskan mekanisme keamanan akses awal bagi seluruh pengguna (**Administrator**, **Dosen**, dan **Pengelola Fasilitas Kampus**):

1. Pengguna membuka halaman login dan memasukkan `username` serta `password` melalui antarmuka web.
2. Frontend mengirimkan permintaan autentikasi (`POST /api/auth/login`) ke **Auth & RBAC Service**.
3. Layanan autentikasi mengambil data akun beserta *password hash* dan peran (*role*) dari **Database**.
4. Jika kredensial **valid**, sistem menghasilkan **Token JWT** yang memuat informasi identitas dan *role* pengguna, menyimpannya di sisi klien, lalu menampilkan menu Dashboard sesuai hak akses RBAC masing-masing aktor.
5. Jika kredensial **tidak valid**, sistem mengembalikan status `401 Unauthorized` dan menampilkan pesan kesalahan agar pengguna dapat memeriksa kembali inputnya.

---

### 2. Penjelasan SD-02: Kelola Jadwal Kuliah & Validasi Konflik Otomatis (`UC-03` & `UC-09`)

Diagram ini menggambarkan alur penyusunan atau perubahan jadwal perkuliahan oleh **Administrator** yang terhubung langsung dengan relasi `<<include>>` ke **UC-09**:

1. Administrator mengisi data jadwal baru atau pembaruan jadwal (mata kuliah, dosen pengampu, ruang kelas, dan rentang waktu).
2. Backend memverifikasi **Token JWT** dan memastikan bahwa pengguna memiliki *role* **Administrator**. Jika tidak sesuai, permintaan ditolak dengan kode `403 Forbidden`.
3. Sebelum data disimpan, API memanggil modul **Schedule Validator (`UC-09`)** untuk mengambil jadwal yang sudah tersimpan di Database pada ruang atau dosen yang sama.
4. Validator memeriksa irisan waktu secara otomatis:
   - **Jika terjadi konflik**, sistem membatalkan penyimpanan, mengembalikan `409 Conflict`, dan menampilkan detail jadwal bentrok kepada Administrator.
   - **Jika tidak ada konflik**, sistem menyimpan data jadwal ke Database (`201 Created` / `200 OK`) dan menampilkan konfirmasi berhasil.

---

### 3. Penjelasan SD-03: Pantau Digital Twin 2D & Simulasi Virtual (`UC-06` & `UC-07`)

Diagram ini dibagi menjadi dua bagian yang merepresentasikan pemantauan ruang secara *real-time* dan simulasi perangkat lunak tanpa perangkat keras IoT fisik:

- **Bagian A (Pantau Digital Twin 2D - `UC-06`):**
  1. Pengguna memilih ruang kelas pada tampilan antarmuka denah 2D.
  2. API mengambil status terkini ruang (kosong/terisi), kapasitas kursi, serta status fasilitas virtual (lampu, AC, proyektor) dari Database.
  3. Frontend merender visualisasi Digital Twin 2D secara interaktif. *(Catatan: Dosen juga dapat mengakses alur Bagian A dengan hak akses Read-Only).*

- **Bagian B (Simulasi Okupansi & Sensor Virtual - `UC-07`):**
  1. Administrator atau Pengelola Fasilitas mengatur parameter simulasi seperti jumlah peserta di dalam kelas, kondisi suhu/cahaya virtual, atau mengubah status perangkat virtual.
  2. **Simulation Engine** memproses kalkulasi rasio okupansi dan respons sensor/perangkat virtual, lalu mencatat status terbaru serta log simulasi ke Database.
  3. Jika kondisi ruangan terdeteksi **tidak normal** (misalnya melebihi kapasitas atau suhu terlalu tinggi), sistem mengirimkan peringatan (*alert*) ke antarmuka; jika **normal**, visualisasi Digital Twin 2D langsung diperbarui.

---

### 4. Penjelasan SD-04: Ketersediaan Ruang & Dashboard Analitik Utilisasi (`UC-05` & `UC-08`)

Diagram ini memperlihatkan dua alur layanan informasi dan analisis pemakaian ruang:

- **Skenario 1 (Cek Ketersediaan Ruang & Jadwal - `UC-05`):**
  1. **Dosen** memfilter pencarian berdasarkan waktu, kapasitas ruangan, atau ruang kelas tertentu.
  2. Backend memvalidasi JWT (hak akses *Read-Only*) dan melakukan *query* terhadap ruang yang kosong maupun terjadwal beserta status fasilitas virtualnya.
  3. Sistem menampilkan daftar ruang yang siap digunakan untuk kegiatan perkuliahan.

- **Skenario 2 (Dashboard Analitik Utilisasi - `UC-08`):**
  1. **Pengelola Fasilitas Kampus** (atau Administrator) membuka menu Dashboard Analitik.
  2. **Analytics Service** mengambil data histori jadwal kuliah dan log simulasi okupansi dari Database.
  3. Layanan menghitung metrik tingkat keterisian ruang, efisiensi pemakaian, serta jam sibuk (*peak hours*), lalu menampilkannya dalam bentuk grafik di Dashboard.

---

## 7. Pemetaan Sequence Diagram terhadap Use Case

| Kode Diagram | Judul Sequence Diagram | Use Case Terkait | Aktor Terlibat |
|:---:|:---|:---:|:---|
| **SD-01** | Login & Autentikasi RBAC | `UC-01` | Administrator, Dosen, Pengelola Fasilitas |
| **SD-02** | Kelola Jadwal Kuliah & Validasi Konflik | `UC-03`, `UC-09` | Administrator |
| **SD-03** | Pantau Digital Twin 2D & Simulasi Virtual | `UC-06`, `UC-07` | Administrator, Pengelola Fasilitas (serta Dosen untuk monitoring `UC-06`) |
| **SD-04** | Ketersediaan Ruang & Dashboard Analitik | `UC-05`, `UC-08` | Dosen (`UC-05`), Pengelola Fasilitas & Admin (`UC-08`) |

> **Catatan:** Pengelolaan Master Data Ruang (`UC-02`) dan Manajemen Akun & Hak Akses (`UC-04`) oleh Administrator mengikuti pola autentikasi JWT & RBAC yang sama seperti pada **SD-01** dan **SD-02** dengan operasi standar **CRUD** (*Create, Read, Update, Delete*) langsung menuju tabel master di Database melalui Backend API.

---

## 8. Keterangan Simbol Sequence Diagram

| Simbol / Sintaks | Nama | Penjelasan |
|:---|:---|:---|
| `actor` | **Actor** | Entitas pengguna eksternal yang berinteraksi dengan sistem. |
| `participant` | **Lifeline / Object** | Komponen atau layanan di dalam sistem yang saling bertukar pesan. |
| `->>` | **Synchronous Message** | Pengiriman permintaan/pesan dari satu komponen ke komponen lainnya. |
| `-->>` | **Return / Reply Message** | Pesan balasan atau respons hasil pemrosesan. |
| `activate` / `deactivate` | **Activation Bar** | Menunjukkan rentang waktu sebuah komponen aktif memproses pesan. |
| `alt ... else ... end` | **Alternative Fragment** | Percabangan logika (*if-else*), misalnya kondisi valid/tidak valid atau konflik/aman. |
| `Note` | **Note / Anotasi** | Penjelasan tambahan untuk memperjelas bagian alur tertentu. |

---

## 9. Tujuan Sequence Diagram

Sequence Diagram ini dibuat untuk:

- Menggambarkan alur komunikasi antar objek dan layanan sistem secara kronologis berdasarkan waktu.
- Menjelaskan bagaimana mekanisme autentikasi **JWT** dan **RBAC** diterapkan pada setiap permintaan API.
- Memperlihatkan proses validasi konflik jadwal otomatis (`UC-09`) sebelum data disimpan ke database.
- Menunjukkan cara kerja simulasi okupansi, sensor virtual, dan visualisasi **Digital Twin 2D** tanpa perangkat keras IoT fisik.
- Menjadi acuan teknis bagi tim pengembang dalam implementasi *endpoint* API, logika bisnis, dan pengujian sistem.

---

<div align="center">

### SMART CLASSROOM DIGITAL TWIN SYSTEM

*Smart Campus | Digital Twin Project*

**INFORMATIKA TEAM © 2026**

</div>
