<div align="center">

# SEQUENCE DIAGRAM
### SMART CLASSROOM DIGITAL TWIN SYSTEM

*Dokumentasi alur interaksi antar komponen sistem berbasis simulasi perangkat lunak, autentikasi JWT, dan RBAC.*

</div>

---

## 1. Komponen & Arsitektur Interaksi

Seluruh interaksi pada sistem dibagi ke dalam tiga lapisan utama agar pemisahan tanggung jawab (*separation of concerns*) tetap terstruktur:

| Lapisan | Komponen | Tanggung Jawab |
|---|---|---|
| **Client Tier** | `Pengguna`, `Web Frontend` | Input interaksi dari Admin, Dosen, dan Pengelola Fasilitas melalui antarmuka web. |
| **Application Tier** | `Auth & RBAC`, `Backend API`, `Validator`, `Simulation Engine`, `Analytics Service` | Validasi token JWT, pengecekan hak akses, deteksi konflik jadwal, simulasi sensor virtual, dan agregasi analitik. |
| **Data Tier** | `Database` | Penyimpanan data pengguna, ruang kelas, jadwal kuliah, status fasilitas virtual, dan log simulasi. |

---

## 2. SD-01 — Login & Autentikasi RBAC (`UC-01`)

```mermaid
%%{init: {
  "theme": "base",
  "themeVariables": {
    "actorBkg": "#FFFFFF",
    "actorBorder": "#2563EB",
    "actorTextColor": "#0F172A",
    "actorLineColor": "#94A3B8",
    "signalColor": "#1E3A8A",
    "signalTextColor": "#0F172A",
    "labelBoxBkgColor": "#1E3A8A",
    "labelBoxBorderColor": "#1E3A8A",
    "labelTextColor": "#FFFFFF",
    "loopTextColor": "#1E293B",
    "noteBkgColor": "#F8FAFC",
    "noteBorderColor": "#64748B",
    "noteTextColor": "#0F172A",
    "activationBkgColor": "#DBEAFE",
    "activationBorderColor": "#2563EB",
    "sequenceNumberColor": "#FFFFFF",
    "textColor": "#0F172A",
    "fontFamily": "Inter, Arial, sans-serif",
    "fontSize": "13px"
  }
}}%%
sequenceDiagram
    autonumber
    box rgb(241, 245, 249) Client Tier
        actor User as Pengguna
        participant UI as Web Frontend
    end
    box rgb(239, 246, 255) Security Tier
        participant Auth as Auth & RBAC
    end
    box rgb(240, 253, 244) Data Tier
        participant DB as Database
    end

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
%%{init: {
  "theme": "base",
  "themeVariables": {
    "actorBkg": "#FFFFFF",
    "actorBorder": "#2563EB",
    "actorTextColor": "#0F172A",
    "actorLineColor": "#94A3B8",
    "signalColor": "#1E3A8A",
    "signalTextColor": "#0F172A",
    "labelBoxBkgColor": "#1E3A8A",
    "labelBoxBorderColor": "#1E3A8A",
    "labelTextColor": "#FFFFFF",
    "loopTextColor": "#1E293B",
    "noteBkgColor": "#F8FAFC",
    "noteBorderColor": "#64748B",
    "noteTextColor": "#0F172A",
    "activationBkgColor": "#DBEAFE",
    "activationBorderColor": "#2563EB",
    "sequenceNumberColor": "#FFFFFF",
    "textColor": "#0F172A",
    "fontFamily": "Inter, Arial, sans-serif",
    "fontSize": "13px"
  }
}}%%
sequenceDiagram
    autonumber
    box rgb(241, 245, 249) Client Tier
        actor Admin as Administrator
        participant UI as Halaman Jadwal
    end
    box rgb(239, 246, 255) Application Tier
        participant API as Backend API
        participant Validator as Schedule Validator
    end
    box rgb(240, 253, 244) Data Tier
        participant DB as Database
    end

    Admin->>UI: Input / ubah data jadwal kuliah
    activate UI
    UI->>API: POST /api/schedules (JWT)
    activate API
    API->>API: Verifikasi JWT & Role Admin

    alt Hak Akses Valid
        rect rgba(219, 234, 254, 0.35)
            Note over API,DB: Validasi Konflik Jadwal Otomatis (UC-09)
            API->>Validator: Cek bentrok ruang & dosen
            activate Validator
            Validator->>DB: Query jadwal pada waktu terkait
            activate DB
            DB-->>Validator: Daftar jadwal eksisting
            deactivate DB
        end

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
%%{init: {
  "theme": "base",
  "themeVariables": {
    "actorBkg": "#FFFFFF",
    "actorBorder": "#2563EB",
    "actorTextColor": "#0F172A",
    "actorLineColor": "#94A3B8",
    "signalColor": "#1E3A8A",
    "signalTextColor": "#0F172A",
    "labelBoxBkgColor": "#1E3A8A",
    "labelBoxBorderColor": "#1E3A8A",
    "labelTextColor": "#FFFFFF",
    "loopTextColor": "#1E293B",
    "noteBkgColor": "#F8FAFC",
    "noteBorderColor": "#64748B",
    "noteTextColor": "#0F172A",
    "activationBkgColor": "#DBEAFE",
    "activationBorderColor": "#2563EB",
    "sequenceNumberColor": "#FFFFFF",
    "textColor": "#0F172A",
    "fontFamily": "Inter, Arial, sans-serif",
    "fontSize": "13px"
  }
}}%%
sequenceDiagram
    autonumber
    box rgb(241, 245, 249) Client Tier
        actor User as Pengelola / Admin
        participant UI as Digital Twin 2D
    end
    box rgb(239, 246, 255) Simulation Tier
        participant API as Backend API
        participant Sim as Simulation Engine
    end
    box rgb(240, 253, 244) Data Tier
        participant DB as Database
    end

    rect rgba(241, 245, 249, 0.45)
        Note over User,DB: Monitoring Kondisi Ruang 2D (UC-06)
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
    end

    rect rgba(219, 234, 254, 0.35)
        Note over User,DB: Simulasi Okupansi & Sensor Virtual (UC-07)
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
    end
```

---

## 5. SD-04 — Ketersediaan Ruang & Dashboard Analitik (`UC-05`, `UC-08`)

```mermaid
%%{init: {
  "theme": "base",
  "themeVariables": {
    "actorBkg": "#FFFFFF",
    "actorBorder": "#2563EB",
    "actorTextColor": "#0F172A",
    "actorLineColor": "#94A3B8",
    "signalColor": "#1E3A8A",
    "signalTextColor": "#0F172A",
    "labelBoxBkgColor": "#1E3A8A",
    "labelBoxBorderColor": "#1E
