---

## 🧩 USE CASE DIAGRAM, AKTOR & HAK AKSES

<!--
  PENJELASAN UMUM:
  Sistem Smart Classroom Digital Twin merepresentasikan ruang kuliah secara digital
  tanpa perangkat keras IoT fisik. Seluruh data kondisi ruang, okupansi, dan perangkat
  virtual (lampu, AC, proyektor) disimulasikan oleh perangkat lunak serta dilindungi
  autentikasi JWT dan Role-Based Access Control (RBAC).
-->

### 📐 Diagram Use Case

```mermaid
%% Diagram Use Case Smart Classroom Digital Twin System
%% Aktor: Administrator, Dosen, Pengelola Fasilitas
%% Relasi <<include>>: UC-03 (Kelola Jadwal Kuliah) otomatis memanggil UC-09 (Validasi Konflik Jadwal)
flowchart LR
    Admin(["🛡️ Administrator"])
    Dosen(["👨‍🏫 Dosen"])
    Fasilitas(["🏢 Pengelola Fasilitas"])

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

### 👥 Aktor & Hak Akses (Role-Based Access Control)

| AKTOR | HAK AKSES | PENJELASAN PERAN & WEWENANG |
|---|---|---|
| **🛡️ Administrator** | **Full Access (CRUD)** | Mengelola data ruang kelas, jadwal kuliah, akun serta *role* pengguna, sekaligus memantau Digital Twin, simulasi okupansi, dan analitik pemakaian ruang. |
| **👨‍🏫 Dosen** | **Read-Only Access** | Melihat ketersediaan ruang kelas dan jadwal kuliah, memeriksa kapasitas ruangan, serta memantau status fasilitas virtual sebelum kelas berlangsung. |
| **🏢 Pengelola Fasilitas Kampus** | **Monitoring & Simulation** | Memantau kondisi ruang melalui tampilan Digital Twin 2D, menjalankan simulasi okupansi/sensor virtual, dan menganalisis tingkat utilisasi ruang. |

### 📌 Penjelasan Setiap Use Case

| KODE | NAMA USE CASE | AKTOR TERKAIT | PENJELASAN FUNGSI |
|---|---|---|---|
| **UC-01** | Login & Autentikasi (RBAC) | Administrator, Dosen, Pengelola Fasilitas | Pengguna masuk ke sistem dengan kredensial terdaftar; sistem memverifikasi token JWT dan mengatur hak akses sesuai peran (*role*). |
| **UC-02** | Kelola Data Ruang Kelas | Administrator | Menambah, mengubah, dan menghapus profil ruang, kapasitas kursi, serta fasilitas virtual (lampu, AC, proyektor). |
| **UC-03** | Kelola Jadwal Kuliah | Administrator | Menyusun dan mengatur jadwal perkuliahan (mata kuliah, dosen, waktu, ruang) dengan memanggil **UC-09** secara otomatis. |
| **UC-04** | Kelola Akun & Hak Akses | Administrator | Membuat akun pengguna, mengatur ulang kata sandi, dan menetapkan *role* (Administrator, Dosen, Pengelola Fasilitas). |
| **UC-05** | Lihat Ketersediaan Ruang & Jadwal | Dosen | Mengecek ruang kelas yang kosong atau terjadwal pada waktu tertentu beserta kapasitasnya untuk menyesuaikan kebutuhan kelas. |
| **UC-06** | Pantau Digital Twin 2D & Fasilitas | Administrator, Dosen, Pengelola Fasilitas | Menampilkan representasi denah 2D/kartu status ruang secara *real-time* beserta status kosong/terisi dan kondisi fasilitas virtual. |
| **UC-07** | Jalankan Simulasi Okupansi & Sensor | Administrator, Pengelola Fasilitas | Mensimulasikan jumlah peserta di dalam kelas, perubahan status ruang, serta respons perangkat/sensor virtual tanpa hardware fisik. |
| **UC-08** | Lihat Dashboard Analitik Utilisasi | Administrator, Pengelola Fasilitas | Menyajikan grafik jam sibuk (*peak hours*), tingkat keterisian ruang, dan efisiensi pemakaian ruang berbasis data jadwal & simulasi. |
| **UC-09** | Validasi Konflik Jadwal Otomatis | Sistem (`<<include>>` dari UC-03) | Memeriksa otomatis apakah ruang atau dosen sudah digunakan pada rentang waktu yang sama agar tidak terjadi jadwal bentrok. |
