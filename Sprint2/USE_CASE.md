<div align="center">
  <img src="../assets/UML/2.jpg" width="100%" alt="Smart Classroom Digital Twin System">
</div>

---

## 1. Diagram Use Case

Diagram berikut menggambarkan hubungan antara aktor dan fungsionalitas yang tersedia pada sistem Smart Classroom Digital Twin. Sistem memiliki **2 aktor** (Administrator dan Dosen) dan **9 use case**. Sistem dikembangkan sebagai aplikasi web tanpa perangkat keras IoT fisik, sehingga data sensor dan okupansi dibuat melalui simulasi perangkat lunak.

<div align="center">
  <img src="../assets/UML/use-case-diagram-smart-classroom (1).jpg"
       width="100%"
       alt="Use Case Diagram Smart Classroom Digital Twin System">
</div>

---

## 2. Aktor & Hak Akses (Role-Based Access Control)

Tabel berikut menjelaskan pembagian hak akses berdasarkan peran pengguna di dalam sistem.

| **AKTOR** | **HAK AKSES** | **PENJELASAN PERAN & WEWENANG** |
|:---|:---|:---|
| 🛡️ **Administrator (Pengelola Fasilitas)** | **Full Access (CRUD)** | Mengelola data ruang kelas, jadwal kuliah, akun serta *role* pengguna, sekaligus memantau kondisi ruang melalui Digital Twin 2D, menjalankan simulasi okupansi/sensor virtual, dan menganalisis tingkat utilisasi ruang. |
| 👨‍🏫 **Dosen** | **Read-Only Access** | Melihat ketersediaan ruang kelas dan jadwal kuliah, memeriksa kapasitas ruangan, serta memantau status fasilitas virtual sebelum kelas berlangsung. |

> **Catatan:** Peran Pengelola Fasilitas Kampus digabungkan ke dalam Administrator karena seluruh kewenangannya (memantau Digital Twin 2D, menjalankan simulasi, dan melihat analitik utilisasi) sudah dimiliki Administrator. Dengan demikian, sistem hanya memiliki dua aktor manusia.

---

## 📌 3. Penjelasan Setiap Use Case

Berikut merupakan penjelasan fungsi dari setiap use case yang terdapat pada sistem.

| **KODE** | **NAMA USE CASE** | **AKTOR TERKAIT** | **PENJELASAN FUNGSI** |
|:---:|:---|:---|:---|
| **UC-01** | Login & Autentikasi (RBAC) | Administrator, Dosen | Pengguna masuk ke sistem dengan kredensial terdaftar; sistem memverifikasi token JWT dan mengatur hak akses sesuai peran (*role*). |
| **UC-02** | Kelola Data Ruang Kelas | Administrator | Menambah, mengubah, dan menghapus profil ruang, kapasitas kursi, serta fasilitas virtual (lampu, AC, proyektor). |
| **UC-03** | Kelola Jadwal Kuliah | Administrator | Menyusun dan mengatur jadwal perkuliahan (mata kuliah, dosen, waktu, ruang) dengan memanggil **UC-09** secara otomatis. |
| **UC-04** | Kelola Akun & Hak Akses | Administrator | Membuat akun pengguna, mengatur ulang kata sandi, dan menetapkan *role* (Administrator atau Dosen). |
| **UC-05** | Lihat Ketersediaan Ruang & Jadwal | Administrator, Dosen | Mengecek ruang kelas yang kosong atau terjadwal pada waktu tertentu beserta kapasitasnya untuk menyesuaikan kebutuhan kelas. |
| **UC-06** | Pantau Digital Twin 2D & Fasilitas | Administrator, Dosen | Menampilkan representasi denah 2D/kartu status ruang secara *real-time* beserta status kosong/terisi dan kondisi fasilitas virtual. Dosen mengakses secara *read-only*. |
| **UC-07** | Jalankan Simulasi Okupansi & Sensor | Administrator | Mensimulasikan jumlah peserta di dalam kelas, perubahan status ruang, serta respons perangkat/sensor virtual tanpa hardware fisik. |
| **UC-08** | Lihat Dashboard Analitik Utilisasi | Administrator | Menyajikan grafik jam sibuk (*peak hours*), tingkat keterisian ruang, dan efisiensi pemakaian ruang berbasis data jadwal & simulasi. |
| **UC-09** | Validasi Konflik Jadwal Otomatis | Sistem (`<<include>>` dari UC-03) | Memeriksa otomatis apakah ruang atau dosen sudah digunakan pada rentang waktu yang sama agar tidak terjadi jadwal bentrok. |

---

## 🔐 4. Ringkasan Hak Akses

| **FITUR SISTEM** | **ADMINISTRATOR** | **DOSEN** |
|:---|:---:|:---:|
| Login & Autentikasi | ✅ | ✅ |
| Kelola Data Ruang | ✅ | ❌ |
| Kelola Jadwal Kuliah | ✅ | ❌ |
| Kelola Akun & Hak Akses | ✅ | ❌ |
| Lihat Ketersediaan Ruang | ✅ | ✅ |
| Pantau Digital Twin 2D | ✅ | ✅ (read-only) |
| Simulasi Okupansi & Sensor | ✅ | ❌ |
| Dashboard Analitik | ✅ | ❌ |
| Validasi Konflik Jadwal | Otomatis | ❌ |

---

## 🔗 5. Relasi Antar Use Case

| **RELASI** | **DARI** | **KE** | **KETERANGAN** |
|:---:|:---|:---|:---|
| `<<include>>` | UC-03 Kelola Jadwal Kuliah | UC-09 Validasi Konflik Jadwal Otomatis | Setiap kali jadwal ditambah atau diubah, sistem **selalu** menjalankan validasi konflik sebelum data disimpan. |

Selain relasi tersebut, hubungan antara aktor dan use case berupa *association* (garis lurus) sesuai tabel hak akses pada bagian 4.

---

## 📊 6. Ringkasan Jumlah

| **ELEMEN** | **JUMLAH** | **RINCIAN** |
|:---|:---:|:---|
| Aktor manusia | 2 | Administrator, Dosen |
| Use case | 9 | UC-01 sampai UC-09 (UC-09 dijalankan oleh Sistem) |
| Use case Administrator | 8 | UC-01 sampai UC-08 |
| Use case Dosen | 3 | UC-01, UC-05, UC-06 |
| Relasi `<<include>>` | 1 | UC-03 → UC-09 |

---

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Kalam&weight=700&size=28&duration=3500&pause=1000&color=E5399B&center=true&vCenter=true&width=850&height=60&letterSpacing=2px&lines=SMART+CLASSROOM+DIGITAL+TWIN+SYSTEM" alt="SMART CLASSROOM DIGITAL TWIN SYSTEM" />

<img src="https://readme-typing-svg.demolab.com?font=Patrick+Hand&size=18&duration=3000&pause=1200&color=F5A623&center=true&vCenter=true&width=850&height=35&lines=Smart+Campus+%7C+Digital+Twin+Project" alt="Smart Campus | Digital Twin Project" />

<img src="https://readme-typing-svg.demolab.com?font=Kalam&weight=700&size=16&duration=3000&pause=1500&color=2B3A8C&center=true&vCenter=true&width=850&height=35&lines=INFORMATIKA+TEAM+%C2%A9+2026" alt="INFORMATIKA TEAM © 2026" />

</div>
