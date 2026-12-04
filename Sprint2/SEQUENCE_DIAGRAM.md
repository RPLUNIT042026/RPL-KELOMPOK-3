<div align="center">
  <img src="../assets/UML/3.jpg" width="100%" alt="Smart Classroom Digital Twin System">
</div>

---

## 1. Gambaran Umum Sequence Diagram

### Aktor (sesuai Use Case Diagram)

| Aktor | Hak Akses | Use Case yang Diakses |
|:---|:---|:---|
| 🛡️ **Administrator (Pengelola Fasilitas)** | Full Access (CRUD) | `UC-01`, `UC-02`, `UC-03`, `UC-04`, `UC-05`, `UC-06`, `UC-07`, `UC-08` |
| 👨‍🏫 **Dosen** | Read-Only Access | `UC-01`, `UC-05`, `UC-06` |
| ⚙️ **Sistem** | Otomatis | `UC-09` (`<<include>>` dari `UC-03`) |

### Komponen / Lifeline Utama

| Komponen | Peran dalam Sistem |
|:---|:---|
| **Web Frontend (`UI`)** | Antarmuka aplikasi web (login, kelola data, jadwal, Digital Twin 2D, dan dashboard analitik). |
| **Auth & RBAC Service (`Auth`) / Backend API (`API`)** | Layanan REST API yang menangani autentikasi JWT, otorisasi *role* (RBAC), serta orkestrasi logika bisnis. |
| **Validator / Simulation / Analytics Engine** | Modul validasi konflik jadwal (`UC-09`), simulasi okupansi/sensor virtual (`UC-07`), dan kalkulasi analitik (`UC-08`). |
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
    actor Admin as 🛡️ Administrator
    actor Dosen as 👨‍🏫 Dosen
    participant UI as 🖥️ Web Frontend
    participant Auth as 🔐 Auth & RBAC Service
    participant DB as 🗄️ Database

    alt Aktor = Administrator
        Admin->>UI: Buka halaman login & masukkan kredensial
    else Aktor = Dosen
        Dosen->>UI: Buka halaman login & masukkan kredensial
    end

    activate UI
    UI->>Auth: POST /api/auth/login (username, password)
    activate Auth
    Auth->>DB: Query data akun & role pengguna
    activate DB
    DB-->>Auth: Data akun, password hash & status akun
    deactivate DB

    Auth->>Auth: Verifikasi password & status akun

    alt Kredensial Valid
        Auth->>Auth: Generate Token JWT + klaim Role (RBAC)
        Auth-->>UI: 200 OK (JWT Token, Role, Profil)
        UI->>UI: Simpan token & muat menu sesuai Role

        alt Role = Administrator
            UI-->>Admin: Tampilkan Dashboard (Full Access CRUD)
        else Role = Dosen
            UI-->>Dosen: Tampilkan Dashboard (Read-Only Access)
        end
    else Kredensial Tidak Valid
        Auth-->>UI: 401 Unauthorized (Pesan kesalahan)
        alt Aktor = Administrator
            UI-->>Admin: Tampilkan notifikasi login gagal
        else Aktor = Dosen
            UI-->>Dosen: Tampilkan notifikasi login gagal
        end
    end

    deactivate Auth
    deactivate UI
```

---

## 3. SD-02: Kelola Data Ruang Kelas (UC-02)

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
    participant UI as 🖥️ Halaman Kelola Ruang
    participant API as ⚙️ Backend API & RBAC
    participant DB as 🗄️ Database

    Admin->>UI: Buka menu Kelola Data Ruang Kelas
    activate UI
    UI->>API: GET /api/rooms (JWT)
    activate API
    API->>API: Verifikasi JWT & cek hak akses (Role = Administrator)

    alt Hak Akses Valid
        API->>DB: Ambil daftar ruang, kapasitas & fasilitas virtual
        activate DB
        DB-->>API: Data ruang kelas
        deactivate DB
        API-->>UI: 200 OK (Daftar ruang)
        UI-->>Admin: Tampilkan daftar ruang kelas

        alt Tambah Ruang
            Admin->>UI: Isi data ruang (kode, nama, kapasitas, fasilitas virtual)
            UI->>API: POST /api/rooms (JWT + Data Ruang)
            API->>API: Validasi input (kode ruang unik, kapasitas valid)
            alt Data Valid
                API->>DB: INSERT data ruang kelas
                activate DB
                DB-->>API: Konfirmasi tersimpan
                deactivate DB
                API-->>UI: 201 Created
                UI-->>Admin: Tampilkan notifikasi berhasil & daftar ruang terbaru
            else Data Tidak Valid
                API-->>UI: 400 Bad Request (Pesan validasi)
                UI-->>Admin: Tampilkan pesan kesalahan input
            end
        else Ubah Ruang
            Admin->>UI: Ubah profil, kapasitas, atau fasilitas virtual
            UI->>API: PUT /api/rooms/{id} (JWT + Data Ruang)
            API->>API: Validasi input
            alt Data Valid
                API->>DB: UPDATE data ruang kelas
                activate DB
                DB-->>API: Konfirmasi diperbarui
                deactivate DB
                API-->>UI: 200 OK
                UI-->>Admin: Tampilkan notifikasi berhasil & daftar ruang terbaru
            else Data Tidak Valid
                API-->>UI: 400 Bad Request (Pesan validasi)
                UI-->>Admin: Tampilkan pesan kesalahan input
            end
        else Hapus Ruang
            Admin->>UI: Pilih ruang & konfirmasi penghapusan
            UI->>API: DELETE /api/rooms/{id} (JWT)
            API->>DB: DELETE data ruang kelas
            activate DB
            DB-->>API: Konfirmasi dihapus
            deactivate DB
            API-->>UI: 200 OK
            UI-->>Admin: Tampilkan notifikasi berhasil & daftar ruang terbaru
        end
    else Akses Ditolak
        API-->>UI: 403 Forbidden
        UI-->>Admin: Tampilkan pesan akses ditolak
    end

    deactivate API
    deactivate UI
```

---

## 4. SD-03: Kelola Jadwal Kuliah (UC-03 `<<include>>` UC-09)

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
    participant Validator as 🔍 Sistem: Validasi Konflik (UC-09)
    participant DB as 🗄️ Database

    Admin->>UI: Buka menu Kelola Jadwal Kuliah
    activate UI
    UI->>API: GET /api/schedules (JWT)
    activate API
    API->>API: Verifikasi JWT & cek hak akses (Role = Administrator)

    alt Hak Akses Valid
        API->>DB: Ambil daftar jadwal kuliah
        activate DB
        DB-->>API: Data jadwal kuliah
        deactivate DB
        API-->>UI: 200 OK (Daftar jadwal)
        UI-->>Admin: Tampilkan daftar jadwal kuliah

        alt Tambah Jadwal
            Admin->>UI: Input jadwal baru (ruang, dosen, mata kuliah, waktu)
            UI->>API: POST /api/schedules (JWT + Data Jadwal)
            Note over API,Validator: «include» UC-09 dipanggil otomatis (detail pada SD-09)
            API->>Validator: Validasi konflik jadwal (ruang, dosen, rentang waktu)
            activate Validator
            Validator-->>API: Hasil validasi (Konflik / Aman)
            deactivate Validator

            alt Terjadi Konflik Jadwal
                API-->>UI: 409 Conflict (Jadwal ruang/dosen bentrok)
                UI-->>Admin: Tampilkan peringatan konflik jadwal
            else Tidak Ada Konflik
                API->>DB: INSERT data jadwal kuliah
                activate DB
                DB-->>API: Konfirmasi jadwal tersimpan
                deactivate DB
                API-->>UI: 201 Created
                UI-->>Admin: Tampilkan notifikasi jadwal berhasil disimpan
            end
        else Ubah Jadwal
            Admin->>UI: Ubah data jadwal (ruang, dosen, mata kuliah, waktu)
            UI->>API: PUT /api/schedules/{id} (JWT + Data Jadwal)
            Note over API,Validator: «include» UC-09 dipanggil otomatis (detail pada SD-09)
            API->>Validator: Validasi konflik jadwal (kecuali ID jadwal yang diubah)
            activate Validator
            Validator-->>API: Hasil validasi (Konflik / Aman)
            deactivate Validator

            alt Terjadi Konflik Jadwal
                API-->>UI: 409 Conflict (Jadwal ruang/dosen bentrok)
                UI-->>Admin: Tampilkan peringatan konflik jadwal
            else Tidak Ada Konflik
                API->>DB: UPDATE data jadwal kuliah
                activate DB
                DB-->>API: Konfirmasi jadwal diperbarui
                deactivate DB
                API-->>UI: 200 OK
                UI-->>Admin: Tampilkan notifikasi jadwal berhasil diperbarui
            end
        else Hapus Jadwal
            Admin->>UI: Pilih jadwal & konfirmasi penghapusan
            UI->>API: DELETE /api/schedules/{id} (JWT)
            API->>DB: DELETE data jadwal kuliah
            activate DB
            DB-->>API: Konfirmasi jadwal dihapus
            deactivate DB
            API-->>UI: 200 OK
            UI-->>Admin: Tampilkan notifikasi jadwal berhasil dihapus
        end
    else Akses Ditolak
        API-->>UI: 403 Forbidden
        UI-->>Admin: Tampilkan pesan akses ditolak
    end

    deactivate API
    deactivate UI
```

---

## 5. SD-04: Kelola Akun & Hak Akses (UC-04)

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
    participant UI as 🖥️ Halaman Kelola Akun
    participant API as ⚙️ Backend API & RBAC
    participant DB as 🗄️ Database

    Admin->>UI: Buka menu Kelola Akun & Hak Akses
    activate UI
    UI->>API: GET /api/users (JWT)
    activate API
    API->>API: Verifikasi JWT & cek hak akses (Role = Administrator)

    alt Hak Akses Valid
        API->>DB: Ambil daftar akun & role pengguna
        activate DB
        DB-->>API: Data akun pengguna
        deactivate DB
        API-->>UI: 200 OK (Daftar akun)
        UI-->>Admin: Tampilkan daftar akun & role

        alt Buat Akun Baru
            Admin->>UI: Isi data akun & pilih role (Administrator / Dosen)
            UI->>API: POST /api/users (JWT + Data Akun & Role)
            API->>API: Validasi input (username unik) & hash password
            alt Data Valid
                API->>DB: INSERT akun & role
                activate DB
                DB-->>API: Konfirmasi tersimpan
                deactivate DB
                API-->>UI: 201 Created
                UI-->>Admin: Tampilkan notifikasi & daftar akun terbaru
            else Username Sudah Digunakan / Input Tidak Valid
                API-->>UI: 400 Bad Request (Pesan validasi)
                UI-->>Admin: Tampilkan pesan kesalahan input
            end
        else Atur Ulang Kata Sandi
            Admin->>UI: Pilih akun & masukkan kata sandi baru
            UI->>API: PUT /api/users/{id}/password (JWT + Password Baru)
            API->>API: Validasi & hash password baru
            API->>DB: UPDATE password hash
            activate DB
            DB-->>API: Konfirmasi diperbarui
            deactivate DB
            API-->>UI: 200 OK
            UI-->>Admin: Tampilkan notifikasi kata sandi diperbarui
        else Tetapkan Role
            Admin->>UI: Pilih akun & ubah role
            UI->>API: PUT /api/users/{id}/role (JWT + Role Baru)
            API->>DB: UPDATE role pengguna
            activate DB
            DB-->>API: Konfirmasi diperbarui
            deactivate DB
            API-->>UI: 200 OK
            UI-->>Admin: Tampilkan notifikasi & daftar akun terbaru
        else Hapus / Nonaktifkan Akun
            Admin->>UI: Pilih akun & konfirmasi hapus/nonaktifkan
            UI->>API: DELETE /api/users/{id} (JWT)
            API->>DB: DELETE / UPDATE status akun
            activate DB
            DB-->>API: Konfirmasi akun dihapus/dinonaktifkan
            deactivate DB
            API-->>UI: 200 OK
            UI-->>Admin: Tampilkan notifikasi & daftar akun terbaru
        end
    else Akses Ditolak
        API-->>UI: 403 Forbidden
        UI-->>Admin: Tampilkan pesan akses ditolak
    end

    deactivate API
    deactivate UI
```

---

## 6. SD-05: Lihat Ketersediaan Ruang & Jadwal (UC-05)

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
    participant DB as 🗄️ Database

    alt Aktor = Administrator
        Admin->>UI: Buka & filter ketersediaan ruang (waktu, kapasitas, ruang)
    else Aktor = Dosen
        Dosen->>UI: Buka & filter ketersediaan ruang (waktu, kapasitas, ruang)
    end

    activate UI
    UI->>API: GET /api/rooms/availability?time=... (JWT)
    activate API
    API->>API: Verifikasi JWT & Role (Administrator / Dosen)

    alt Hak Akses Valid
        API->>DB: Query ruang kosong/terjadwal, jadwal kuliah, kapasitas & fasilitas virtual
        activate DB
        DB-->>API: Daftar ruang, jadwal & status fasilitas virtual
        deactivate DB
        API-->>UI: 200 OK (Data ketersediaan ruang & jadwal)

        alt Aktor = Administrator
            UI-->>Admin: Tampilkan ruang tersedia, jadwal, kapasitas & fasilitas virtual
        else Aktor = Dosen
            UI-->>Dosen: Tampilkan ruang tersedia, jadwal, kapasitas & fasilitas virtual (Read-Only)
        end
    else Akses Ditolak
        API-->>UI: 403 Forbidden
        alt Aktor = Administrator
            UI-->>Admin: Tampilkan pesan akses ditolak
        else Aktor = Dosen
            UI-->>Dosen: Tampilkan pesan akses ditolak
        end
    end

    deactivate API
    deactivate UI
```

---

## 7. SD-06: Pantau Digital Twin 2D & Fasilitas (UC-06)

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
    participant UI as 🗺️ Digital Twin 2D UI
    participant API as ⚙️ Backend API & RBAC
    participant DB as 🗄️ Database

    alt Aktor = Administrator
        Admin->>UI: Buka denah Digital Twin 2D & pilih ruang kelas
    else Aktor = Dosen
        Dosen->>UI: Buka denah Digital Twin 2D & pilih ruang kelas
    end

    activate UI
    UI->>API: GET /api/rooms/{id}/digital-twin (JWT)
    activate API
    API->>API: Verifikasi JWT & Role (Administrator / Dosen)

    alt Hak Akses Valid
        API->>DB: Ambil data ruang, kapasitas, status okupansi & perangkat virtual
        activate DB
        DB-->>API: Data kondisi ruang terkini
        deactivate DB
        API-->>UI: 200 OK (State Digital Twin & fasilitas virtual)

        alt Aktor = Administrator
            UI-->>Admin: Render denah 2D (status kosong/terisi, lampu, AC, proyektor)
        else Aktor = Dosen
            UI-->>Dosen: Render denah 2D & fasilitas virtual (Read-Only)
        end
    else Akses Ditolak
        API-->>UI: 403 Forbidden
        alt Aktor = Administrator
            UI-->>Admin: Tampilkan pesan akses ditolak
        else Aktor = Dosen
            UI-->>Dosen: Tampilkan pesan akses ditolak
        end
    end

    deactivate API
    deactivate UI
```

---

## 8. SD-07: Jalankan Simulasi Okupansi & Sensor Virtual (UC-07)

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
    participant UI as 🗺️ Digital Twin 2D UI
    participant API as ⚙️ Backend API & RBAC
    participant Sim as 🧪 Simulation Engine
    participant DB as 🗄️ Database

    Admin->>UI: Atur parameter simulasi (jumlah peserta, suhu/cahaya, perangkat)
    activate UI
    UI->>API: POST /api/rooms/{id}/simulate (JWT + Parameter Simulasi)
    activate API
    API->>API: Verifikasi JWT & Role (Administrator)

    alt Hak Akses Valid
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
            UI-->>Admin: Perbarui Digital Twin 2D & tampilkan alert peringatan
        else Kondisi Normal
            Sim-->>API: Status Normal (model Digital Twin diperbarui)
            API-->>UI: 200 OK (State terbaru)
            UI-->>Admin: Perbarui visualisasi Digital Twin 2D
        end
        deactivate Sim
    else Akses Ditolak
        API-->>UI: 403 Forbidden
        UI-->>Admin: Tampilkan pesan akses ditolak
    end

    deactivate API
    deactivate UI
```

---

## 9. SD-08: Lihat Dashboard Analitik Utilisasi (UC-08)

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
    participant UI as 🖥️ Web Frontend
    participant API as ⚙️ Backend API & RBAC
    participant Analytics as 📈 Analytics Service
    participant DB as 🗄️ Database

    Admin->>UI: Buka menu Dashboard Analitik Utilisasi
    activate UI
    UI->>API: GET /api/analytics/utilization (JWT)
    activate API
    API->>API: Verifikasi JWT & Role (Administrator)

    alt Hak Akses Valid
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
        UI-->>Admin: Tampilkan grafik jam sibuk, tingkat keterisian, & efisiensi ruang
    else Akses Ditolak
        API-->>UI: 403 Forbidden
        UI-->>Admin: Tampilkan pesan akses ditolak
    end

    deactivate API
    deactivate UI
```

---

## 10. SD-09: Validasi Konflik Jadwal Otomatis (UC-09)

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
    participant API as ⚙️ Backend API - Kelola Jadwal (UC-03)
    participant Validator as 🔍 Sistem: Validasi Konflik (UC-09)
    participant DB as 🗄️ Database

    Note over API,Validator: UC-09 dipanggil otomatis lewat «include» dari UC-03 (Tambah / Ubah Jadwal)
    API->>Validator: Validasi jadwal (ruang, dosen, tanggal, jam mulai & selesai, opsional ID jadwal)
    activate Validator

    Validator->>DB: Cek jadwal eksisting pada ruang yang sama (kecuali ID jadwal yang diubah)
    activate DB
    DB-->>Validator: Daftar jadwal ruang pada rentang waktu tersebut
    deactivate DB

    Validator->>DB: Cek jadwal eksisting pada dosen yang sama (kecuali ID jadwal yang diubah)
    activate DB
    DB-->>Validator: Daftar jadwal dosen pada rentang waktu tersebut
    deactivate DB

    Validator->>Validator: Analisis irisan waktu (jam mulai < jam selesai lain & sebaliknya)

    alt Ruang atau Dosen Bentrok
        Validator-->>API: Konflik terdeteksi (detail jadwal bentrok)
    else Tidak Ada Irisan Waktu
        Validator-->>API: Validasi lolos (Aman)
    end

    deactivate Validator
```

---

## 11. Penjelasan Detail Setiap Sequence Diagram

### 1. SD-01: Login & Autentikasi RBAC (`UC-01`)

Aktor: **Administrator**, **Dosen**.

1. Salah satu aktor (**Administrator** atau **Dosen** melalui fragment `alt`) memasukkan `username` dan `password` pada halaman login.
2. Frontend mengirim `POST /api/auth/login` ke **Auth & RBAC Service**, yang mengambil data akun, *password hash*, status akun, dan *role* dari **Database**.
3. Jika **valid**, sistem membuat **Token JWT** berisi *role*, lalu menampilkan Dashboard sesuai hak akses: Administrator (Full Access CRUD) atau Dosen (Read-Only).
4. Jika **tidak valid**, sistem mengembalikan `401 Unauthorized` dan menampilkan pesan kesalahan kepada aktor yang melakukan login.

### 2. SD-02: Kelola Data Ruang Kelas (`UC-02`)

Aktor: **Administrator**.

1. Administrator membuka menu Kelola Data Ruang; API memverifikasi JWT dan *role* Administrator.
2. Sistem menampilkan daftar ruang, kapasitas, dan fasilitas virtual (lampu, AC, proyektor).
3. Administrator memilih **Tambah** (`POST`), **Ubah** (`PUT`), atau **Hapus** (`DELETE`) ruang. Data input divalidasi (`400 Bad Request` jika tidak valid) sebelum diproses ke Database.
4. Sistem menampilkan notifikasi dan daftar terbaru. *Role* lain ditolak dengan `403 Forbidden`.

### 3. SD-03: Kelola Jadwal Kuliah (`UC-03` `<<include>>` `UC-09`)

Aktor: **Administrator**.

1. Administrator membuka menu Kelola Jadwal; API memverifikasi JWT dan *role* Administrator, lalu menampilkan daftar jadwal dari Database.
2. Administrator memilih operasi **Tambah** (`POST`), **Ubah** (`PUT`), atau **Hapus** (`DELETE`) jadwal.
3. Khusus operasi **Tambah** dan **Ubah**, API memanggil **UC-09** secara otomatis (relasi `<<include>>`) untuk memvalidasi konflik ruang dan dosen (detail pada `SD-09`).
4. Jika **konflik**, API mengembalikan `409 Conflict` dan peringatan ditampilkan. Jika **aman**, jadwal disimpan/diperbarui di Database (`201 Created` / `200 OK`).

### 4. SD-04: Kelola Akun & Hak Akses (`UC-04`)

Aktor: **Administrator**.

1. Administrator membuka menu Kelola Akun; API memverifikasi JWT dan *role* Administrator.
2. Sistem menampilkan daftar akun dan *role*.
3. Administrator memilih **Buat Akun Baru** (validasi *username* unik & *hash password*), **Atur Ulang Kata Sandi**, **Tetapkan Role** (Administrator atau Dosen), atau **Hapus / Nonaktifkan Akun**.
4. Perubahan disimpan ke Database dan daftar terbaru ditampilkan. *Role* lain ditolak dengan `403 Forbidden`.

### 5. SD-05: Lihat Ketersediaan Ruang & Jadwal (`UC-05`)

Aktor: **Administrator**, **Dosen**.

1. Aktor (**Administrator** atau **Dosen** melalui fragment `alt`) memfilter ketersediaan ruang berdasarkan waktu, kapasitas, atau ruang kelas.
2. API memverifikasi JWT dan *role* (Administrator atau Dosen), lalu melakukan *query* ruang kosong/terjadwal beserta jadwal kuliah, kapasitas, dan fasilitas virtual.
3. Sistem menampilkan daftar ruang, jadwal, kapasitas, dan fasilitas virtual. Dosen mendapatkan tampilan *Read-Only*.

### 6. SD-06: Pantau Digital Twin 2D & Fasilitas (`UC-06`)

Aktor: **Administrator**, **Dosen**.

1. Aktor (**Administrator** atau **Dosen** melalui fragment `alt`) membuka denah Digital Twin 2D dan memilih ruang kelas.
2. API memverifikasi JWT dan *role* (Administrator atau Dosen). Jika ditolak, API mengembalikan `403 Forbidden`.
3. Jika valid, API mengambil status ruang (kosong/terisi), kapasitas, okupansi, serta status fasilitas virtual dari Database.
4. Frontend merender Digital Twin 2D. Dosen mendapatkan tampilan *Read-Only*.

### 7. SD-07: Jalankan Simulasi Okupansi & Sensor Virtual (`UC-07`)

Aktor: **Administrator**.

1. Administrator mengatur parameter simulasi (jumlah peserta, suhu/cahaya virtual, status perangkat).
2. API memverifikasi JWT dan *role* Administrator; akses tidak sah ditolak dengan `403 Forbidden`.
3. **Simulation Engine** menghitung rasio okupansi dan respons perangkat virtual, lalu menyimpan status dan log simulasi ke Database.
4. Kondisi **tidak normal** (mis. melebihi kapasitas atau suhu tinggi) menampilkan *alert* peringatan; kondisi **normal** langsung memperbarui visualisasi Digital Twin 2D.

### 8. SD-08: Lihat Dashboard Analitik Utilisasi (`UC-08`)

Aktor: **Administrator**.

1. Administrator membuka menu Dashboard Analitik; API memverifikasi JWT dan *role* Administrator.
2. **Analytics Service** mengambil histori jadwal dan log simulasi okupansi dari Database.
3. Layanan menghitung tingkat keterisian, efisiensi pemakaian, dan jam sibuk (*peak hours*), lalu ditampilkan dalam bentuk grafik.

### 9. SD-09: Validasi Konflik Jadwal Otomatis (`UC-09`)

Pelaku: **Sistem** (dipanggil otomatis oleh Backend API dari `UC-03`).

1. Modul penjadwalan (`UC-03`) mengirim data jadwal (ruang, dosen, tanggal, jam mulai & selesai, serta opsional ID jadwal saat mode ubah) ke modul **Validasi Konflik**.
2. Validator mengecek jadwal eksisting pada **ruang** yang sama dan pada **dosen** yang sama di Database (dengan mengecualikan ID jadwal yang sedang diubah).
3. Validator menganalisis irisan waktu antara jadwal baru dan jadwal eksisting.
4. Hasilnya dikembalikan ke `UC-03`: **konflik terdeteksi** (beserta detail jadwal yang bentrok) atau **validasi lolos (aman)**.

---

## 12. Pemetaan Sequence Diagram terhadap Use Case

| Kode Diagram | Judul Sequence Diagram | Use Case | Aktor Terlibat |
|:---:|:---|:---:|:---|
| **SD-01** | Login & Autentikasi RBAC | `UC-01` | Administrator, Dosen |
| **SD-02** | Kelola Data Ruang Kelas | `UC-02` | Administrator |
| **SD-03** | Kelola Jadwal Kuliah | `UC-03` | Administrator |
| **SD-04** | Kelola Akun & Hak Akses | `UC-04` | Administrator |
| **SD-05** | Lihat Ketersediaan Ruang & Jadwal | `UC-05` | Administrator, Dosen |
| **SD-06** | Pantau Digital Twin 2D & Fasilitas | `UC-06` | Administrator, Dosen |
| **SD-07** | Jalankan Simulasi Okupansi & Sensor | `UC-07` | Administrator |
| **SD-08** | Lihat Dashboard Analitik Utilisasi | `UC-08` | Administrator |
| **SD-09** | Validasi Konflik Jadwal Otomatis | `UC-09` | Sistem (`<<include>>` dari `UC-03`) |

---

## 13. Keterangan Simbol Sequence Diagram

| Simbol / Sintaks | Nama | Penjelasan |
|:---|:---|:---|
| `actor` | **Actor** | Entitas pengguna eksternal yang berinteraksi dengan sistem. |
| `participant` | **Lifeline / Object** | Komponen atau layanan di dalam sistem yang saling bertukar pesan. |
| `->>` | **Synchronous Message** | Pengiriman permintaan/pesan dari satu komponen ke komponen lainnya. |
| `-->>` | **Return / Reply Message** | Pesan balasan atau respons hasil pemrosesan. |
| `activate` / `deactivate` | **Activation Bar** | Menunjukkan rentang waktu sebuah komponen aktif memproses pesan. |
| `alt ... else ... end` | **Alternative Fragment** | Percabangan logika (*if-else*), misalnya valid/tidak valid, konflik/aman, pilihan operasi CRUD, atau perbedaan aktor. |
| `Note` | **Note / Anotasi** | Penjelasan tambahan, misalnya relasi `«include»` antar use case. |

---

## 14. Tujuan Sequence Diagram

Sequence Diagram ini dibuat untuk:

- Menggambarkan alur komunikasi antar objek dan layanan sistem secara kronologis berdasarkan waktu.
- Memastikan **seluruh 9 use case** dan **aktor** pada Use Case Diagram memiliki representasi interaksi yang sesuai (*1-to-1 mapping*).
- Menjelaskan penerapan autentikasi **JWT** dan **RBAC** pada setiap permintaan API.
- Memperlihatkan validasi konflik jadwal otomatis (`UC-09`) yang dipanggil melalui relasi `<<include>>` dari `UC-03`.
- Menunjukkan cara kerja simulasi okupansi, sensor virtual, dan visualisasi **Digital Twin 2D** tanpa perangkat keras IoT fisik.
- Menjadi acuan teknis bagi tim pengembang dalam implementasi *endpoint* API, logika bisnis, dan pengujian sistem.

---

<div align="center">

### SMART CLASSROOM DIGITAL TWIN SYSTEM

*Smart Campus | Digital Twin Project*

**INFORMATIKA TEAM © 2026**

</div>
