<div align="center">
  <img src="../assets/UML/3.jpg" width="100%" alt="Smart Classroom Digital Twin System">
</div>

# Sequence Diagram — Smart Classroom Digital Twin System

Sequence diagram berikut menggambarkan alur interaksi utama sistem secara ringkas dalam **4 fase** yang memetakan seluruh **9 Use Case (`UC-01` s.d. `UC-09`)**.

---

## 1. Pemetaan Aktor & Use Case

| Aktor | Hak Akses | Use Case |
|:---|:---|:---|
| 🛡️ **Administrator** | Full Access (CRUD) | `UC-01`, `UC-02`, `UC-03`, `UC-04`, `UC-05`, `UC-06`, `UC-07`, `UC-08` |
| 👨‍🏫 **Dosen** | Read-Only Access | `UC-01`, `UC-05`, `UC-06` |
| ⚙️ **Sistem** | Otomatis (`<<include>>`) | `UC-09` (dipanggil otomatis dari `UC-03`) |

---

## 2. Sequence Diagram Sistem

```mermaid
%%{init: {
  'theme': 'base',
  'themeVariables': {
    'background': '#FFFFFF',
    'primaryColor': '#0F172A',
    'primaryTextColor': '#FFFFFF',
    'primaryBorderColor': '#38BDF8',
    'lineColor': '#64748B',
    'actorBkg': '#0F172A',
    'actorBorder': '#38BDF8',
    'actorTextColor': '#FFFFFF',
    'actorLineColor': '#94A3B8',
    'signalColor': '#1E40AF',
    'signalTextColor': '#0F172A',
    'labelBoxBkgColor': '#1E3A8A',
    'labelBoxBorderColor': '#3B82F6',
    'labelTextColor': '#FFFFFF',
    'loopTextColor': '#1E3A8A',
    'noteBkgColor': '#DBEAFE',
    'noteBorderColor': '#2563EB',
    'noteTextColor': '#1E3A8A',
    'activationBkgColor': '#93C5FD',
    'activationBorderColor': '#1D4ED8'
  }
}}%%
sequenceDiagram
    autonumber
    actor Admin as 🛡️ Administrator
    actor Dosen as 👨‍🏫 Dosen
    participant UI as 🖥️ Web Frontend
    participant API as ⚙️ Backend & Engine
    participant DB as 🗄️ Database

    rect rgb(239, 246, 255)
        Note over Admin,DB: FASE 1 — Login & Autentikasi RBAC (UC-01)
        alt Akses Administrator
            Admin->>UI: Login (username & password)
        else Akses Dosen
            Dosen->>UI: Login (username & password)
        end
        UI->>API: Autentikasi pengguna
        activate API
        API->>DB: Verifikasi akun & role
        DB-->>API: Status akun & role
        API-->>UI: Token JWT + Role
        deactivate API
        alt Role = Administrator
            UI-->>Admin: Tampilkan Dashboard (Full Access)
        else Role = Dosen
            UI-->>Dosen: Tampilkan Dashboard (Read-Only)
        end
    end

    rect rgb(248, 250, 252)
        Note over Admin,DB: FASE 2 — Pengelolaan Data & Jadwal oleh Admin (UC-02, UC-03, UC-04, UC-09)
        Admin->>UI: Kelola ruang (UC-02), akun (UC-04), atau jadwal (UC-03)
        UI->>API: Kirim request CRUD (JWT)
        activate API
        opt Tambah / Ubah Jadwal («include» UC-09)
            API->>DB: Cek jadwal eksisting
            DB-->>API: Data jadwal terkait
            API->>API: UC-09: Validasi konflik ruang & dosen
        end
        alt Jadwal Bentrok
            API-->>UI: 409 Conflict (Jadwal bentrok)
            UI-->>Admin: Tampilkan peringatan konflik
        else Valid / Sukses
            API->>DB: Simpan / perbarui / hapus data
            DB-->>API: Konfirmasi berhasil
            API-->>UI: 200 OK (Data terbaru)
            UI-->>Admin: Tampilkan notifikasi & data terbaru
        end
        deactivate API
    end

    rect rgb(240, 249, 255)
        Note over Admin,DB: FASE 3 — Pemantauan Ruang & Digital Twin 2D (UC-05, UC-06)
        alt Aktor = Administrator
            Admin->>UI: Buka ketersediaan ruang & denah 2D
        else Aktor = Dosen
            Dosen->>UI: Buka ketersediaan ruang & denah 2D
        end
        UI->>API: GET ketersediaan, jadwal & state Digital Twin (JWT)
        activate API
        API->>DB: Query ruang, jadwal & fasilitas virtual
        DB-->>API: Data ruang & status perangkat
        API-->>UI: Data ketersediaan & Digital Twin 2D
        deactivate API
        alt Role = Administrator
            UI-->>Admin: Tampilkan jadwal & denah 2D
        else Role = Dosen
            UI-->>Dosen: Tampilkan jadwal & denah 2D (Read-Only)
        end
    end

    rect rgb(236, 253, 245)
        Note over Admin,DB: FASE 4 — Simulasi Okupansi & Analitik Utilisasi (UC-07, UC-08)
        Admin->>UI: Jalankan simulasi (UC-07) / buka analitik (UC-08)
        UI->>API: Request simulasi sensor atau agregasi analitik (JWT)
        activate API
        API->>API: Hitung okupansi, perangkat virtual & peak hours
        API->>DB: Simpan log simulasi / ambil histori jadwal
        DB-->>API: Data hasil & histori
        API-->>UI: State Digital Twin terbaru & grafik analitik
        deactivate API
        UI-->>Admin: Perbarui denah 2D (+ alert) & tampilkan grafik
    end
```

---

## 3. Ringkasan Alur Tiap Fase

| Fase | Cakupan Use Case | Penjelasan Singkat |
|:---|:---|:---|
| **Fase 1** | `UC-01` | Administrator atau Dosen masuk dengan kredensial; sistem memvalidasi akun lalu mengarahkan ke dashboard sesuai hak akses (*Full Access* vs *Read-Only*). |
| **Fase 2** | `UC-02`, `UC-03`, `UC-04`, `UC-09` | Administrator mengelola ruang, akun, dan jadwal kuliah. Khusus penambahan/perubahan jadwal, sistem otomatis menjalankan validasi bentrok (`UC-09`). |
| **Fase 3** | `UC-05`, `UC-06` | Administrator dan Dosen memantau ketersediaan ruang, jadwal kuliah, serta kondisi ruang & fasilitas virtual melalui denah Digital Twin 2D. |
| **Fase 4** | `UC-07`, `UC-08` | Administrator menjalankan simulasi okupansi/sensor virtual pada denah 2D serta melihat grafik analitik utilisasi dan jam sibuk (*peak hours*). |

---

<div align="center">

**SMART CLASSROOM DIGITAL TWIN SYSTEM** · *INFORMATIKA TEAM © 2026*

</div>
