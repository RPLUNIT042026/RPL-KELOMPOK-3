## 🔄 SEQUENCE DIAGRAM & ALUR INTERAKSI SISTEM

<!--
  KETERKAITAN:
  - Aktor: Administrator, Dosen, Pengelola Fasilitas Kampus (selaras dengan Context Diagram)
  - Use Case: UC-01 s.d. UC-09 (termasuk validasi konflik jadwal otomatis <<include>> pada UC-03)
  - Catatan: Seluruh kondisi ruang, sensor, dan okupansi disimulasikan lewat perangkat lunak.
-->

```mermaid
sequenceDiagram
    autonumber
    actor Admin as 🛡️ Administrator
    actor Dosen as 👨‍🏫 Dosen
    actor Fasilitas as 🏢 Pengelola Fasilitas Kampus
    participant FE as 🖥️ Frontend (React/Next.js)
    participant API as ⚙️ Backend API (Node.js/Express)
    participant DB as 🗄️ Database (PostgreSQL/Prisma)

    Note over Admin,DB: UC-01: Login & Autentikasi (JWT + RBAC)
    Admin->>FE: Input kredensial login
    FE->>API: POST /api/auth/login
    API->>DB: Cek user & role
    DB-->>API: Data user & role
    API-->>FE: Token JWT & hak akses
    FE-->>Admin: Tampilkan dashboard sesuai role

    Note over Admin,DB: UC-02, UC-03 & UC-09: Kelola Ruang/Jadwal + Validasi Bentrok
    Admin->>FE: Input data ruang (UC-02) & jadwal (UC-03)
    FE->>API: POST /api/schedules
    API->>API: Jalankan UC-09 (validasi konflik jadwal)
    API->>DB: Cek jadwal bentrok
    DB-->>API: Status konflik
    alt Bentrok
        API-->>FE: Notifikasi bentrok jadwal
        FE-->>Admin: Tampilkan peringatan bentrok
    else Tidak Bentrok
        API->>DB: Simpan ruang & jadwal
        DB-->>API: Konfirmasi tersimpan
        API-->>FE: Respons sukses & status sistem
        FE-->>Admin: Tampilkan konfirmasi & informasi jadwal
    end

    Note over Dosen,DB: UC-05 & UC-06: Cek Ruang Tersedia, Jadwal & Fasilitas Virtual
    Dosen->>FE: Minta info ruang, jadwal, kapasitas & fasilitas
    FE->>API: GET /api/classrooms/availability
    API->>DB: Ambil data ruang & jadwal
    DB-->>API: Data ruang & jadwal
    API-->>FE: Ruang tersedia, jadwal, kapasitas & fasilitas virtual
    FE-->>Dosen: Tampilkan informasi ruang & jadwal

    Note over Fasilitas,DB: UC-06, UC-07 & UC-08: Simulasi Okupansi, Digital Twin & Analitik
    Fasilitas->>FE: Jalankan simulasi okupansi & sensor virtual (UC-07)
    FE->>API: POST /api/simulations/occupancy
    API->>API: Simulasi okupansi & status fasilitas virtual
    API->>DB: Simpan simulasi & perbarui metrik utilisasi
    DB-->>API: Data simulasi & analitik
    API-->>FE: Status ruang, simulasi okupansi & analitik jam sibuk
    FE-->>Fasilitas: Tampilkan Digital Twin 2D, okupansi & analitik
```
