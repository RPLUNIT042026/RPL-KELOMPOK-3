<div align="center">

# SEQUENCE DIAGRAM
### SMART CLASSROOM DIGITAL TWIN SYSTEM

*Dokumentasi alur interaksi antar komponen sistem berbasis simulasi perangkat lunak, autentikasi JWT, dan RBAC.*

</div>

---

## 1. Komponen & Arsitektur Interaksi

Interaksi pada sistem dibagi ke dalam tiga lapisan utama agar pembagian tugas antar komponen tetap terstruktur:

| Lapisan | Komponen | Tanggung Jawab |
|---|---|---|
| **Client Tier** | `Pengguna`, `Web Frontend` | Input interaksi dari Admin, Dosen, dan Pengelola Fasilitas melalui antarmuka web. |
| **Application Tier** | `Auth & RBAC`, `Backend API`, `Validator`, `Simulation Engine`, `Analytics Service` | Validasi token JWT, pengecekan hak akses, deteksi konflik jadwal, simulasi sensor virtual, dan agregasi analitik. |
| **Data Tier** | `Database` | Penyimpanan data pengguna, ruang kelas, jadwal kuliah, status fasilitas virtual, dan log simulasi. |

---

## 2. SD-01 — Login & Autentikasi RBAC (`UC-01`)

```mermaid
sequenceDiagram
    autonumber
    actor User as Pengguna
    participant UI as Web Frontend
    participant Auth as Auth & RBAC
    participant DB as Database

    User->>UI: Input username & password
    activate UI
    UI->>Auth: POST /api/auth/login
    activate Auth
    Auth->>DB: Query akun & role
    activate DB
    DB-->>Auth: Data akun & password hash
    deactivate DB
    Auth->>Auth: Verifikasi kredensial

    alt Kredensial Valid
        Auth-->>UI: 200 OK (JWT Token + Role)
        UI-->>User: Tampilkan Dashboard sesuai role
    else Kredensial Tidak Valid
        Auth-->>UI: 401 Unauthorized
        UI-->>User: Tampilkan pesan error login
    end

    deactivate Auth
    deactivate UI
```

---

## 3. SD-02 — Kelola Jadwal & Validasi Konflik Otomatis (`UC-03`, `UC-09`)

```mermaid
sequenceDiagram
    autonumber
    actor Admin as Administrator
    participant UI as Halaman Jadwal
    participant API as Backend API
    participant Validator as Schedule Validator
    participant DB as Database

    Admin->>UI: Input / ubah data jadwal kuliah
    activate UI
    UI->>API: POST /api/schedules (JWT)
    activate API
    API->>API: Verifikasi JWT & Role Admin

    alt Hak Akses Valid
        Note over API,DB: Validasi Konflik Jadwal Otomatis (UC-09)
        API->>Validator: Cek bentrok ruang & dosen
        activate Validator
        Validator->>DB: Query jadwal pada waktu terkait
        activate DB
        DB-->>Validator: Daftar jadwal eksisting
        deactivate DB

        alt Konflik Ditemukan
            Validator-->>API: Konflik terdeteksi
            API-->>UI: 409 Conflict
            UI-->>Admin: Tampilkan peringatan jadwal bentrok
        else Tidak Ada Konflik
            Validator-->>API: Validasi lolos
            API->>DB: Simpan jadwal kuliah
            activate DB
            DB-->>API: Konfirmasi tersimpan
            deactivate DB
            API-->>UI: 201 Created
            UI-->>Admin: Jadwal berhasil disimpan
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

## 4. SD-03 — Digital Twin 2D & Simulasi Virtual (`UC-06`, `UC-07`)

```mermaid
sequenceDiagram
    autonumber
    actor User as Pengelola / Admin
    participant UI as Digital Twin 2D
    participant API as Backend API
    participant Sim as Simulation Engine
    participant DB as Database

    Note over User,DB: Bagian A - Monitoring Kondisi Ruang 2D (UC-06)
    User->>UI: Pilih ruang kelas pada denah 2D
    activate UI
    UI->>API: GET /api/rooms/{id}/digital-twin
    activate API
    API->>DB: Ambil status ruang & fasilitas virtual
    activate DB
    DB-->>API: Data kondisi ruang terkini
    deactivate DB
    API-->>UI: 200 OK (State Digital Twin)
    deactivate API
    UI-->>User: Render denah 2D & status perangkat
    deactivate UI

    Note over User,DB: Bagian B - Simulasi Okupansi & Sensor Virtual (UC-07)
    User->>UI: Atur parameter okupansi & perangkat virtual
    activate UI
    UI->>API: POST /api/rooms/{id}/simulate
    activate API
    API->>Sim: Proses simulasi kondisi ruang
    activate Sim
    Sim->>Sim: Hitung okupansi, suhu & cahaya virtual
    Sim->>DB: Simpan status terbaru & log simulasi
    activate DB
    DB-->>Sim: Konfirmasi tersimpan
    deactivate DB

    alt Kondisi Tidak Normal
        Sim-->>API: Status Warning (Over-capacity / Anomali)
        API-->>UI: 200 OK + Notifikasi Peringatan
        UI-->>User: Update denah 2D & tampilkan alert
    else Kondisi Normal
        Sim-->>API: Status Normal
        API-->>UI: 200 OK (State terbaru)
        UI-->>User: Perbarui visualisasi Digital Twin 2D
    end

    deactivate Sim
    deactivate API
    deactivate UI
```

---

## 5. SD-04 — Ketersediaan Ruang & Dashboard Analitik (`UC-05`, `UC-08`)

```mermaid
sequenceDiagram
    autonumber
    actor Dosen as Dosen
    actor Fasilitas as Pengelola Fasilitas
    participant UI as Web Frontend
    participant API as Backend API
    participant Analytics as Analytics Service
    participant DB as Database

    Note over Dosen,DB: Skenario 1 - Ketersediaan Ruang & Jadwal (UC-05)
    Dosen->>UI: Filter waktu, kapasitas, atau ruang
    activate UI
    UI->>API: GET /api/rooms/availability
    activate API
    API->>DB: Query ruang kosong, kapasitas & fasilitas
    activate DB
    DB-->>API: Daftar ruang tersedia
    deactivate DB
    API-->>UI: 200 OK
    deactivate API
    UI-->>Dosen: Tampilkan ruang tersedia & fasilitas
    deactivate UI

    Note over Fasilitas,DB: Skenario 2 - Dashboard Analitik Utilisasi (UC-08)
    Fasilitas->>UI: Buka Dashboard Analitik
    activate UI
    UI->>API: GET /api/analytics/utilization
    activate API
    API->>Analytics: Proses analitik pemakaian ruang
    activate Analytics
    Analytics->>DB: Ambil histori jadwal & log simulasi
    activate DB
    DB-->>Analytics: Dataset historis
    deactivate DB
    Analytics->>Analytics: Hitung tingkat utilisasi & jam sibuk
    Analytics-->>API: Hasil metrik & grafik
    deactivate Analytics
    API-->>UI: 200 OK
    deactivate API
    UI-->>Fasilitas: Tampilkan grafik utilisasi & peak hours
    deactivate UI
```

---

## 6. Penjelasan Singkat Alur Diagram

- **SD-01 (Login & RBAC):** Pengguna masuk dengan *username* dan *password*. Sistem memverifikasi akun lalu memberikan **Token JWT** agar tampilan dashboard menyesuaikan *role* (Admin, Dosen, atau Pengelola Fasilitas).
- **SD-02 (Kelola Jadwal & Cek Konflik):** Admin menginput atau mengubah jadwal kuliah. Sistem otomatis memeriksa potensi bentrok ruang dan dosen (`UC-09`) sebelum menyimpan data ke database.
- **SD-03 (Digital Twin 2D & Simulasi Virtual):** Pengguna memantau status ruang dan perangkat virtual (lampu, AC, proyektor) pada denah 2D. Admin atau Pengelola Fasilitas dapat menjalankan simulasi okupansi/sensor, dan sistem akan memunculkan peringatan jika terjadi kondisi tidak normal.
- **SD-04 (Ketersediaan Ruang & Analitik):** Dosen mengecek ruang yang kosong beserta kapasitasnya, sedangkan Pengelola Fasilitas melihat grafi
