# Sequence Diagram — Smart Classroom Digital Twin System

Alur interaksi sistem berbasis simulasi perangkat lunak (tanpa IoT fisik) dengan autentikasi JWT dan RBAC dalam satu diagram terpadu.

```mermaid
sequenceDiagram
    actor User as Pengguna (Admin / Dosen / Fasilitas)
    participant UI as Frontend
    participant API as Backend (API & RBAC)
    participant DB as Database

    %% 1. Login & Autentikasi (UC-01)
    User->>UI: Input username & password
    UI->>API: POST /auth/login
    API->>DB: Cek akun & role
    DB-->>API: Data pengguna

    alt Kredensial Valid
        API-->>UI: 200 OK (JWT + Role)
        UI-->>User: Tampilkan Dashboard

        %% 2. Aktivitas Berdasarkan Role (RBAC)
        alt Admin - Kelola Jadwal & Validasi Konflik (UC-03, UC-09)
            User->>UI: Input / ubah jadwal
            UI->>API: POST /schedules (JWT)
            API->>DB: Cek konflik ruang & dosen (UC-09)
            DB-->>API: Jadwal eksisting
            alt Konflik Ditemukan
                API-->>UI: 409 Conflict
                UI-->>User: Notifikasi jadwal bentrok
            else Tidak Ada Konflik
                API->>DB: Simpan jadwal
                DB-->>API: Sukses
                API-->>UI: 201 Created
                UI-->>User: Jadwal tersimpan
            end

        else Semua Role - Digital Twin 2D & Simulasi Virtual (UC-06, UC-07)
            User->>UI: Pilih ruang kelas
            UI->>API: GET /rooms/:id/twin
            API->>DB: Ambil status ruang & perangkat virtual
            DB-->>API: State ruang
            API-->>UI: Render denah Digital Twin 2D
            opt Admin / Fasilitas - Jalankan Simulasi (UC-07)
                User->>UI: Simulasi okupansi / perangkat virtual
                UI->>API: POST /rooms/:id/simulate
                API->>API: Hitung okupansi & sensor virtual
                API->>DB: Simpan status & log simulasi
                DB-->>API: Sukses
                alt Kondisi Tidak Normal
                    API-->>UI: State baru + Peringatan
                    UI-->>User: Update denah & tampilkan alert
                else Kondisi Normal
                    API-->>UI: State baru
                    UI-->>User: Update denah Digital Twin 2D
                end
            end

        else Dosen - Cek Ketersediaan Ruang (UC-05)
            User->>UI: Cari ruang kosong & jadwal
            UI->>API: GET /rooms/availability
            API->>DB: Query ruang kosong & kapasitas
            DB-->>API: Daftar ruang tersedia
            API-->>UI: Tampilkan ruang & fasilitas

        else Admin / Fasilitas - Analitik Utilisasi (UC-08)
            User->>UI: Buka Dashboard Analitik
            UI->>API: GET /analytics/utilization
            API->>DB: Ambil histori jadwal & simulasi
            DB-->>API: Dataset historis
            API->>API: Hitung jam sibuk & utilisasi
            API-->>UI: Tampilkan grafik analitik
        end

        User->>UI: Logout
        UI-->>User: Hapus sesi JWT
    else Kredensial Tidak Valid
        API-->>UI: 401 Unauthorized
        UI-->>User: Tampilkan pesan error
    end
```
