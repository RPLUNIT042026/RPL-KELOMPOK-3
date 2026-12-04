<div align="center">
  <img src="../assets/UML/1.jpg" width="100%" alt="Smart Classroom Digital Twin System">
</div>

# Activity Diagram — Smart Classroom Digital Twin System

---

## 1. Activity Diagram Sistem

Diagram berikut menggambarkan alur aktivitas **Administrator**, **Dosen**, dan **Sistem Smart Classroom** berdasarkan pembagian hak akses (**RBAC**) serta seluruh Use Case (`UC-01` s.d. `UC-09`) **tanpa perangkat keras IoT fisik** (menggunakan simulasi perangkat lunak).

```mermaid
flowchart TD
    Start(["● Mulai"])

    subgraph SW_ADMIN ["🛡️ Administrator (Full Access CRUD)"]
        A1["Buka Web & Input Kredensial (UC-01)"]
        A2{"Pilih Aktivitas Admin"}
        A3["Kelola Ruang (UC-02) atau Akun (UC-04)"]
        A4["Kelola Jadwal Kuliah (UC-03)"]
        A5["Pantau Ruang & Denah 2D (UC-05, UC-06)<br/>+ Atur Parameter Simulasi Virtual (UC-07)"]
        A6["Buka Dashboard Analitik (UC-08)"]
        A7["Logout"]
    end

    subgraph SW_SISTEM ["⚙️ Sistem Smart Classroom (API, Engine & Database)"]
        S1["Verifikasi Akun, JWT & Role RBAC"]
        S2{"Akun Valid?"}
        S_Err["Tampilkan Pesan Login Gagal"]
        S3{"Cek Role Pengguna"}
        S_CRUD["Simpan / Perbarui / Hapus Data di DB"]
        S_UC09["Validasi Konflik Jadwal Otomatis (UC-09)"]
        S_Conf{"Jadwal Bentrok?"}
        S_WarnJ["Tampilkan Peringatan Konflik"]
        S_Fork["▬▬▬ Fork ▬▬▬"]
        S_Oku["Hitung Rasio Okupansi Virtual"]
        S_Sen["Simulasi Suhu & Perangkat Virtual"]
        S_Join["▬▬▬ Join ▬▬▬"]
        S_Norm{"Melebihi Kapasitas /<br/>Tidak Normal?"}
        S_Alert["Perbarui Denah 2D & Tampilkan Alert"]
        S_Twin["Perbarui Visualisasi Digital Twin 2D"]
        S_Ana["Agregasi Histori Jadwal & Log Simulasi"]
        S_View["Ambil Data Ruang, Jadwal & Digital Twin 2D"]
    end

    subgraph SW_DOSEN ["👨‍🏫 Dosen (Read-Only Access)"]
        D1["Buka Web & Input Kredensial (UC-01)"]
        D2["Pilih Menu Ketersediaan Ruang<br/>& Denah Digital Twin 2D (UC-05, UC-06)"]
        D3["Lihat Daftar Ruang, Jadwal &<br/>Visualisasi 2D (Read-Only)"]
        D4["Logout"]
    end

    Stop(["◉ Selesai"])

    %% Alur Awal & Login (UC-01)
    Start --> A1
    Start --> D1
    A1 --> S1
    D1 --> S1
    S1 --> S2
    S2 -- "[Tidak]" --> S_Err --> Start
    S2 -- "[Ya]" --> S3
    S3 -- "[Administrator]" --> A2
    S3 -- "[Dosen]" --> D2

    %% Alur Administrator
    A2 -- "[Ruang / Akun]" --> A3 --> S_CRUD --> A7
    A2 -- "[Jadwal]" --> A4 --> S_UC09 --> S_Conf
    S_Conf -- "[Ya]" --> S_WarnJ --> A4
    S_Conf -- "[Tidak]" --> S_CRUD
    A2 -- "[Pantau & Simulasi]" --> A5 --> S_Fork
    S_Fork --> S_Oku --> S_Join
    S_Fork --> S_Sen --> S_Join
    S_Join --> S_Norm
    S_Norm -- "[Ya]" --> S_Alert --> A7
    S_Norm -- "[Tidak]" --> S_Twin --> A7
    A2 -- "[Analitik]" --> A6 --> S_Ana --> A7
    A2 -- "[Keluar]" --> A7

    %% Alur Dosen (Read-Only)
    D2 --> S_View --> D3 --> D4

    %% Akhir Sesi
    A7 --> Stop
    D4 --> Stop

    %% Styling
    style SW_ADMIN fill:#F8FAFC,stroke:#94A3B8,stroke-width:1.5px,color:#0F172A
    style SW_SISTEM fill:#F0F9FF,stroke:#38BDF8,stroke-width:1.5px,color:#0F172A
    style SW_DOSEN fill:#F8FAFC,stroke:#94A3B8,stroke-width:1.5px,color:#0F172A

    classDef startEnd fill:#0F172A,color:#FFFFFF,stroke:#38BDF8,stroke-width:2px
    classDef actionAdmin fill:#1E3A8A,color:#FFFFFF,stroke:#60A5FA,stroke-width:1.5px
    classDef actionDosen fill:#0369A1,color:#FFFFFF,stroke:#38BDF8,stroke-width:1.5px
    classDef actionSys fill:#EFF6FF,color:#1E3A8A,stroke:#3B82F6,stroke-width:1.5px
    classDef decision fill:#DBEAFE,color:#0F172A,stroke:#2563EB,stroke-width:1.5px
    classDef warn fill:#FEE2E2,color:#991B1B,stroke:#EF4444,stroke-width:1.5px
    classDef sync fill:#0F172A,color:#FFFFFF,stroke:#0F172A,stroke-width:1px

    class Start,Stop startEnd
    class A1,A3,A4,A5,A6,A7 actionAdmin
    class D1,D2,D3,D4 actionDosen
    class S1,S_CRUD,S_UC09,S_Oku,S_Sen,S_Twin,S_Ana,S_View actionSys
    class A2,S2,S3,S_Conf,S_Norm decision
    class S_Err,S_WarnJ,S_Alert warn
    class S_Fork,S_Join sync

    linkStyle default stroke:#2563EB,stroke-width:1.75px
```

---

## 2. Keterangan Simbol Activity Diagram

| No. | Simbol | Nama Simbol | Keterangan |
|:---:|:---:|---|---|
| 1 | ● | **Initial Node** | Menandai awal dimulainya alur aktivitas sistem. |
| 2 | ◉ | **Final Node** | Menandai berakhirnya seluruh alur aktivitas sistem. |
| 3 | ▯▯▯ | **Swimlane** | Mengelompokkan aktivitas berdasarkan aktor atau sistem yang bertanggung jawab. |
| 4 | ▢ | **Action** | Menunjukkan kegiatan atau pemrosesan yang dijalankan oleh aktor maupun sistem. |
| 5 | ◇ | **Decision** | Menunjukkan percabangan alur berdasarkan kondisi (*guard*), seperti `[Ya]` atau `[Tidak]`. |
| 6 | ▬▬▬ | **Fork / Join** | *Fork* memecah proses menjadi aktivitas paralel (simulasi okupansi & sensor virtual), *Join* menyatukannya kembali. |
| 7 | ➝ | **Control Flow** | Menunjukkan arah perpindahan dari satu aktivitas ke aktivitas berikutnya. |

---

## 3. Swimlane (Aktor & Komponen yang Terlibat)

Sistem memiliki **3 swimlane** sesuai dengan Context Diagram dan Use Case Diagram:

| No. | Ikon | Swimlane | Peran & Tanggung Jawab |
|:---:|:---:|---|---|
| 1 | 🛡️ | **Administrator** | Memiliki **Full Access (CRUD)**: login, mengelola ruang kelas, jadwal kuliah, akun pengguna, memantau Digital Twin 2D, menjalankan simulasi okupansi/sensor virtual, melihat analitik utilisasi, serta logout. |
| 2 | 👨‍🏫 | **Dosen** | Memiliki **Read-Only Access**: login, melihat ketersediaan ruang & jadwal kuliah, memantau denah Digital Twin 2D serta status fasilitas virtual tanpa hak ubah/simulasi, dan logout. |
| 3 | ⚙️ | **Sistem Smart Classroom** | Menangani autentikasi JWT & RBAC, operasi database, validasi konflik jadwal otomatis (`UC-09`), perhitungan simulasi okupansi & perangkat virtual (`UC-07`), pembaruan Digital Twin 2D (`UC-06`), serta agregasi analitik (`UC-08`). |

---

## 4. Penjelasan Alur Aktivitas Sistem

### A. Login & Autentikasi RBAC (`UC-01`)
1. Aktivitas dimulai dari *initial node*, lalu **Administrator** atau **Dosen** membuka aplikasi web dan memasukkan *username* serta *password*.
2. **Sistem** memverifikasi akun, kata sandi, dan *role* pengguna melalui token JWT.
3. Pada *decision* **Akun Valid?**:
   - `[Tidak]` → Sistem menampilkan pesan login gagal dan pengguna mengulang proses login.
   - `[Ya]` → Sistem memeriksa *role* pengguna dan mengarahkan ke dashboard sesuai hak akses (*Full Access* untuk **Administrator** atau *Read-Only* untuk **Dosen**).

### B. Pengelolaan Data Master & Jadwal (`UC-02`, `UC-03`, `UC-04`, `UC-09`)
1. **Administrator** dapat memilih pengelolaan data ruang (`UC-02`), akun & hak akses (`UC-04`), atau jadwal kuliah (`UC-03`).
2. Khusus pengelolaan jadwal, **Sistem** otomatis menjalankan validasi konflik ruang dan dosen (`UC-09`).
3. Pada *decision* **Jadwal Bentrok?**:
   - `[Ya]` → Sistem menampilkan peringatan jadwal bentrok sehingga Administrator harus menyesuaikan ulang jadwal.
   - `[Tidak]` → Sistem menyimpan atau memperbarui data ke database.

### C. Pemantauan & Simulasi Digital Twin 2D (`UC-05`, `UC-06`, `UC-07`)
1. **Administrator** memantau ketersediaan ruang, denah Digital Twin 2D, dan mengatur parameter simulasi virtual (jumlah peserta, suhu, dan status lampu/AC/proyektor).
2. Alur dipecah melalui **Fork** agar **Sistem** memproses secara paralel:
   - Menghitung rasio okupansi ruang secara virtual.
   - Mensimulasikan suhu dan respons perangkat virtual.
3. Kedua proses disatukan oleh **Join**, lalu dievaluasi pada *decision* **Melebihi Kapasitas / Tidak Normal?**:
   - `[Ya]` → Sistem memperbarui denah 2D sekaligus menampilkan *alert* peringatan (*over-capacity* / suhu tinggi).
   - `[Tidak]` → Sistem memperbarui visualisasi kondisi normal pada Digital Twin 2D.

### D. Dashboard Analitik Utilisasi (`UC-08`)
1. **Administrator** membuka menu Dashboard Analitik Utilisasi.
2. **Sistem** mengagregasi histori jadwal kuliah dan log simulasi dari database untuk menampilkan grafik tingkat keterisian ruang dan jam sibuk (*peak hours*).

### E. Aktivitas Dosen (Read-Only) & Logout (`UC-05`, `UC-06`)
1. **Dosen** memilih menu ketersediaan ruang, jadwal kuliah (`UC-05`), dan denah Digital Twin 2D (`UC-06`).
2. **Sistem** mengambil data terkini dari database dan menampilkannya dalam mode **Read-Only**.
3. Setelah selesai beraktivitas, baik **Administrator** maupun **Dosen** melakukan **Logout** hingga alur berakhir pada *final node*.

---

<div align="center">

### SMART CLASSROOM DIGITAL TWIN SYSTEM

*Smart Campus | Digital Twin Project*

**INFORMATIKA TEAM © 2026**

</div>
