<div align="center">
  <img src="../assets/UML/2.jpg" width="100%" alt="Smart Classroom Digital Twin System">
</div>


## 1. Diagram Use Case

Diagram berikut menggambarkan hubungan antara aktor dan fungsionalitas yang tersedia pada sistem Smart Classroom Digital Twin.

```mermaid
%%{init: {
  "theme": "base",
  "themeVariables": {
    "background": "#F4F7FC",
    "primaryColor": "#142D4E",
    "primaryTextColor": "#FFFFFF",
    "primaryBorderColor": "#315B89",
    "lineColor": "#315B89",
    "secondaryColor": "#E4EDF8",
    "tertiaryColor": "#FFFFFF",
    "fontFamily": "Segoe UI, Arial, sans-serif",
    "fontSize": "14px"
  },
  "flowchart": {
    "curve": "basis",
    "nodeSpacing": 45,
    "rankSpacing": 65,
    "htmlLabels": true
  }
}}%%

flowchart LR

    Admin(["🛡️ Administrator"])
    Dosen(["👨‍🏫 Dosen"])
    Fasilitas(["🏢 Pengelola Fasilitas"])

    subgraph System ["SMART CLASSROOM DIGITAL TWIN SYSTEM"]
        direction TB

        UC1(["UC-01<br/>Login & Autentikasi<br/>(RBAC)"])
        UC2(["UC-02<br/>Kelola Data Ruang Kelas"])
        UC3(["UC-03<br/>Kelola Jadwal Kuliah"])
        UC4(["UC-04<br/>Kelola Akun & Hak Akses"])
        UC5(["UC-05<br/>Lihat Ketersediaan Ruang & Jadwal"])
        UC6(["UC-06<br/>Pantau Digital Twin 2D & Fasilitas"])
        UC7(["UC-07<br/>Jalankan Simulasi Okupansi & Sensor"])
        UC8(["UC-08<br/>Lihat Dashboard Analitik Utilisasi"])
        UC9{"UC-09<br/>Validasi Konflik<br/>Jadwal Otomatis"}

    end

    Admin --> UC1
    Admin --> UC2
    Admin --> UC3
    Admin --> UC4
    Admin --> UC6
    Admin --> UC7
    Admin --> UC8

    Dosen --> UC1
    Dosen --> UC5
    Dosen --> UC6

    Fasilitas --> UC1
    Fasilitas --> UC6
    Fasilitas --> UC7
    Fasilitas --> UC8

    UC3 -.->|«include»| UC9

    classDef actor fill:#142D4E,stroke:#315B89,color:#FFFFFF,stroke-width:2px;
    classDef usecase fill:#1C3F68,stroke:#527EAE,color:#FFFFFF,stroke-width:1.8px;
    classDef decision fill:#DCE8F6,stroke:#315B89,color:#142D4E,stroke-width:2px;

    class Admin,Dosen,Fasilitas actor;
    class UC1,UC2,UC3,UC4,UC5,UC6,UC7,UC8 usecase;
    class UC9 decision;

    style System fill:#EAF0F8,stroke:#142D4E,stroke-width:3px,color:#142D4E
```

---

## 2. Aktor & Hak Akses (Role-Based Access Control)

Tabel berikut menjelaskan pembagian hak akses berdasarkan peran pengguna di dalam sistem.

| **AKTOR** | **HAK AKSES** | **PENJELASAN PERAN & WEWENANG** |
|:---|:---|:---|
| 🛡️ **Administrator** | **Full Access (CRUD)** | Mengelola data ruang kelas, jadwal kuliah, akun serta *role* pengguna, sekaligus memantau Digital Twin, simulasi okupansi, dan analitik pemakaian ruang. |
| 👨‍🏫 **Dosen** | **Read-Only Access** | Melihat ketersediaan ruang kelas dan jadwal kuliah, memeriksa kapasitas ruangan, serta memantau status fasilitas virtual sebelum kelas berlangsung. |
| 🏢 **Pengelola Fasilitas Kampus** | **Monitoring & Simulation** | Memantau kondisi ruang melalui tampilan Digital Twin 2D, menjalankan simulasi okupansi/sensor virtual, dan menganalisis tingkat utilisasi ruang. |

---

## 📌 3. Penjelasan Setiap Use Case

Berikut merupakan penjelasan fungsi dari setiap use case yang terdapat pada sistem.

| **KODE** | **NAMA USE CASE** | **AKTOR TERKAIT** | **PENJELASAN FUNGSI** |
|:---:|:---|:---|:---|
| **UC-01** | Login & Autentikasi (RBAC) | Administrator, Dosen, Pengelola Fasilitas | Pengguna masuk ke sistem dengan kredensial terdaftar; sistem memverifikasi token JWT dan mengatur hak akses sesuai peran (*role*). |
| **UC-02** | Kelola Data Ruang Kelas | Administrator | Menambah, mengubah, dan menghapus profil ruang, kapasitas kursi, serta fasilitas virtual (lampu, AC, proyektor). |
| **UC-03** | Kelola Jadwal Kuliah | Administrator | Menyusun dan mengatur jadwal perkuliahan (mata kuliah, dosen, waktu, ruang) dengan memanggil **UC-09** secara otomatis. |
| **UC-04** | Kelola Akun & Hak Akses | Administrator | Membuat akun pengguna, mengatur ulang kata sandi, dan menetapkan *role* (Administrator, Dosen, Pengelola Fasilitas). |
| **UC-05** | Lihat Ketersediaan Ruang & Jadwal | Dosen | Mengecek ruang kelas yang kosong atau terjadwal pada waktu tertentu beserta kapasitasnya untuk menyesuaikan kebutuhan kelas. |
| **UC-06** | Pantau Digital Twin 2D & Fasilitas | Administrator, Dosen, Pengelola Fasilitas | Menampilkan representasi denah 2D/kartu status ruang secara *real-time* beserta status kosong/terisi dan kondisi fasilitas virtual. |
| **UC-07** | Jalankan Simulasi Okupansi & Sensor | Administrator, Pengelola Fasilitas | Mensimulasikan jumlah peserta di dalam kelas, perubahan status ruang, serta respons perangkat/sensor virtual tanpa hardware fisik. |
| **UC-08** | Lihat Dashboard Analitik Utilisasi | Administrator, Pengelola Fasilitas | Menyajikan grafik jam sibuk (*peak hours*), tingkat keterisian ruang, dan efisiensi pemakaian ruang berbasis data jadwal & simulasi. |
| **UC-09** | Validasi Konflik Jadwal Otomatis | Sistem (`<<include>>` dari UC-03) | Memeriksa otomatis apakah ruang atau dosen sudah digunakan pada rentang waktu yang sama agar tidak terjadi jadwal bentrok. |

---

## 🔐 4. Ringkasan Hak Akses

| **FITUR SISTEM** | **ADMINISTRATOR** | **DOSEN** | **PENGELOLA FASILITAS** |
|:---|:---:|:---:|:---:|
| Login & Autentikasi | ✅ | ✅ | ✅ |
| Kelola Data Ruang | ✅ | ❌ | ❌ |
| Kelola Jadwal Kuliah | ✅ | ❌ | ❌ |
| Kelola Akun & Hak Akses | ✅ | ❌ | ❌ |
| Lihat Ketersediaan Ruang | ✅ | ✅ | ❌ |
| Pantau Digital Twin 2D | ✅ | ✅ | ✅ |
| Simulasi Okupansi & Sensor | ✅ | ❌ | ✅ |
| Dashboard Analitik | ✅ | ❌ | ✅ |
| Validasi Konflik Jadwal | Otomatis | ❌ | ❌ |

---


<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Georgia&weight=800&size=24&duration=3000&pause=800&color=0B132B&center=true&vCenter=true&width=750&lines=SMART+CLASSROOM+DIGITAL+TWIN+SYSTEM" alt="SMART CLASSROOM DIGITAL TWIN SYSTEM" />

*Smart Campus | Digital Twin Project*

**INFORMATIKA TEAM © 2026**

</div>

buatkan ulang kodenya yang harus diganti adalah gambar diagram use casenya, saya mau gambar use case itu yang misal seperti dosen admin dan yang satunya itu adalah gambar orang, kayak memang use case, yang ada di kode itu bukan use case dosen minta use case yang admin dan 2 lainnya itu gambar orang gitu, terus arah garis2 nya itu salah  juga, setelahnya gambar nya tetap warna navy ya
