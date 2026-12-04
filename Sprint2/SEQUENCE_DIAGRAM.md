<div align="center">
  <img src="../assets/UML/3.jpg" width="100%" alt="Smart Classroom Digital Twin System">
</div>

---

## 1. Gambaran Umum

| Aktor | Hak Akses | Use Case |
|:---|:---|:---|
| 🛡️ **Administrator** | Full Access (CRUD) | `UC-01`, `UC-02`, `UC-03`, `UC-04`, `UC-05`, `UC-06`, `UC-07`, `UC-08` |
| 👨‍🏫 **Dosen** | Read-Only Access | `UC-01`, `UC-05`, `UC-06` |
| ⚙️ **Sistem** | Otomatis (`<<include>>`) | `UC-09` (dipanggil dari `UC-03`) |

---

## 2. Sequence Diagram Terpadu (UC-01 s.d. UC-09)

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
    actor Dosen as 👨‍🏫 Dosen
    participant UI as 🖥️ Web Frontend
    participant API as ⚙️ Backend API & RBAC
    participant Engine as 🧠 Engine (Validasi, Simulasi, Analitik)
    participant DB as 🗄️ Database

    Note over Admin,DB: UC-01: Login & Autentikasi RBAC
    alt Login Administrator
        Admin->>UI: Input username & password
    else Login Dosen
        Dosen->>UI: Input username & password
    end
    activate UI
    UI->>API: POST /api/auth/login
    activate API
    API->>DB: Cek akun, password & role
    DB-->>API: Data akun & role

    alt Kredensial Valid
        API-->>UI: Token JWT + Role
        alt Role = Administrator
            UI-->>Admin: Tampilkan Dashboard (Full Access)
        else Role = Dosen
            UI-->>Dosen: Tampilkan Dashboard (Read-Only)
        end
    else Kredensial Tidak Valid
        API-->>UI: 401 Unauthorized
        alt Login Administrator
            UI-->>Admin: Tampilkan pesan login gagal
        else Login Dosen
            UI-->>Dosen: Tampilkan pesan login gagal
        end
    end
    deactivate API
    deactivate UI

    Note over Admin,DB: Fitur Pengelolaan Khusus Administrator (RBAC Verified)

    opt UC-02: Kelola Data Ruang Kelas
        Admin->>UI: Tambah / ubah / hapus data ruang
        UI->>API: Request CRUD ruang (JWT)
        activate API
        API->>DB: Simpan / perbarui / hapus ruang & fasilitas virtual
        DB-->>API: Konfirmasi
        API-->>UI: Data ruang terbaru
        deactivate API
        UI-->>Admin: Tampilkan notifikasi & daftar ruang
    end

    opt UC-03: Kelola Jadwal Kuliah («include» UC-09)
        Admin->>UI: Tambah / ubah / hapus jadwal kuliah
        UI->>API: Request CRUD jadwal (JWT)
        activate API
        opt Tambah / Ubah Jadwal («include» UC-09: Validasi Konflik)
            API->>Engine: Validasi bentrok ruang, dosen & waktu
            activate Engine
            Engine->>DB: Cek jadwal eksisting
            DB-->>Engine: Daftar jadwal terkait
            Engine-->>API: Hasil validasi (Konflik / Aman)
            deactivate Engine
        end
        alt Konflik Terdeteksi
            API-->>UI: 409 Conflict
            UI-->>Admin: Tampilkan peringatan jadwal bentrok
        else Aman / Hapus Jadwal
            API->>DB: Simpan / perbarui / hapus jadwal
            DB-->>API: Konfirmasi
            API-->>UI: Jadwal berhasil diproses
            UI-->>Admin: Tampilkan jadwal terbaru
        end
        deactivate API
    end

    opt UC-04: Kelola Akun & Hak Akses
        Admin->>UI: Buat akun, reset password, ubah role, atau hapus akun
        UI->>API: Request kelola akun (JWT)
        activate API
        API->>DB: Simpan / perbarui / hapus data akun & role
        DB-->>API: Konfirmasi
        API-->>UI: Data akun terbaru
        deactivate API
        UI-->>Admin: Tampilkan notifikasi & daftar akun
    end

    Note over Admin,DB: Fitur Pemantauan Bersama (Administrator & Dosen)

    opt UC-05 & UC-06: Ketersediaan Ruang, Jadwal & Digital Twin 2D
        alt Akses Administrator
            Admin->>UI: Filter ruang/jadwal atau pilih ruang pada denah 2D
        else Akses Dosen
            Dosen->>UI: Filter ruang/jadwal atau pilih ruang pada denah 2D
        end
        UI->>API: GET ketersediaan ruang, jadwal & state Digital Twin 2D (JWT)
        activate API
        API->>DB: Query ruang, jadwal, okupansi & perangkat virtual
        DB-->>API: Data ruang & fasilitas virtual
        API-->>UI: Response data & state Digital Twin
        deactivate API
        alt Role = Administrator
            UI-->>Admin: Tampilkan ketersediaan, jadwal & denah 2D
        else Role = Dosen
            UI-->>Dosen: Tampilkan ketersediaan, jadwal & denah 2D (Read-Only)
        end
    end

    Note over Admin,DB: Fitur Simulasi & Analitik Khusus Administrator

    opt UC-07: Jalankan Simulasi Okupansi & Sensor Virtual
        Admin->>UI: Atur parameter simulasi (peserta, suhu, perangkat)
        UI->>API: POST /api/rooms/{id}/simulate (JWT)
        activate API
        API->>Engine: Hitung okupansi & respons perangkat virtual
        activate Engine
        Engine->>DB: Simpan status ruang & log simulasi
        DB-->>Engine: Konfirmasi
        Engine-->>API: State terbaru (Normal / Warning)
        deactivate Engine
        API-->>UI: Hasil simulasi Digital Twin
        deactivate API
        UI-->>Admin: Perbarui denah 2D (+ alert jika over-capacity)
    end

    opt UC-08: Lihat Dashboard Analitik Utilisasi
        Admin->>UI: Buka Dashboard Analitik Utilisasi
        UI->>API: GET /api/analytics/utilization (JWT)
        activate API
        API->>Engine: Hitung persentase utilisasi & jam sibuk (peak hours)
        activate Engine
        Engine->>DB: Ambil histori jadwal & log simulasi
        DB-->>Engine: Dataset historis
        Engine-->>API: Agregasi metrik & grafik
        deactivate Engine
        API-->>UI: Data dashboard analitik
        deactivate API
        UI-->>Admin: Tampilkan grafik utilisasi & peak hours
    end
```

---

## 3. Ringkasan Alur per Use Case

- **`UC-01` (Login & RBAC):** Administrator atau Dosen melakukan autentikasi. Sistem memvalidasi kredensial di database dan mengembalikan token JWT sesuai hak akses (*Full Access* untuk Administrator, *Read-Only* untuk Dosen).
- **`UC-02` (Kelola Ruang):** Administrator melakukan tambah, ubah, atau hapus data ruang kelas beserta fasilitas virtualnya.
- **`UC-03` & `UC-09` (Kelola Jadwal & Validasi Konflik):** Saat Administrator menambah atau mengubah jadwal, sistem otomatis menjalankan `UC-09` untuk mengecek irisan waktu ruang dan dosen agar tidak bentrok.
- **`UC-04` (Kelola Akun):** Administrator mengelola akun pengguna, kata sandi, dan penetapan *role*.
- **`UC-05` & `UC-06` (Ketersediaan Ruang & Digital Twin 2D):** Administrator dan Dosen dapat memantau ketersediaan ruang, jadwal kuliah, serta kondisi ruang dan perangkat virtual pada denah 2D (Dosen bersifat *Read-Only*).
- **`UC-07` (Simulasi Okupansi & Sensor):** Administrator mensimulasikan jumlah peserta dan sensor virtual untuk memperbarui status Digital Twin 2D dan mendeteksi kondisi *over-capacity*.
- **`UC-08` (Analitik Utilisasi):** Administrator melihat grafik utilisasi ruang dan jam sibuk (*peak hours*) berdasarkan histori jadwal dan log simulasi.

---

## 4. Keterangan Simbol

| Simbol | Nama | Fungsi |
|:---|:---|:---|
| `actor` / `participant` | **Actor & Lifeline** | Entitas pengguna dan komponen sistem yang berinteraksi. |
| `->>` / `-->>` | **Message / Reply** | Pengiriman permintaan dan pesan balasan antar komponen. |
| `activate` / `deactivate` | **Activation Bar** | Menunjukkan durasi komponen aktif memproses permintaan. |
| `alt ... else ... end` | **Alternative** | Percabangan kondisi (valid/gagal, konflik/aman, perbedaan *role*). |
| `opt ... end` | **Optional** | Blok fitur/use case yang dijalankan sesuai pilihan aksi pengguna. |

---

<div align="center">

### SMART CLASSROOM DIGITAL TWIN SYSTEM

*Smart Campus | Digital Twin Project*

**INFORMATIKA TEAM © 2026**

</div>
