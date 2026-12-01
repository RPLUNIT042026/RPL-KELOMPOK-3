<div align="center">
  <img src="../assets/UML/2.jpg" width="100%" alt="Smart Classroom Digital Twin System">
</div>


## 1. Diagram Use Case

Diagram berikut menggambarkan hubungan antara aktor dan fungsionalitas yang tersedia pada sistem Smart Classroom Digital Twin.

<div align="center">
  <img src="../assets/UML/gambar.use.case.jpeg"
       width="100%"
       alt="Use Case Diagram Smart Classroom Digital Twin System">
</div>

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

<img src="https://readme-typing-svg.demolab.com?font=Kalam&weight=700&size=28&duration=3500&pause=1000&color=1C3D7A&center=true&vCenter=true&width=800&height=60&letterSpacing=2px&lines=SMART+CLASSROOM+DIGITAL+TWIN+SYSTEM" alt="SMART CLASSROOM DIGITAL TWIN SYSTEM" />

<img src="https://readme-typing-svg.demolab.com?font=Patrick+Hand&weight=400&size=18&duration=3000&pause=1200&color=E09F00&center=true&vCenter=true&width=800&height=35&lines=Smart+Campus+%7C+Digital+Twin+Project;Monitoring+%E2%80%A2+Simulasi+%E2%80%A2+Analitik+Ruang+Kelas" alt="Smart Campus | Digital Twin Project" />

<img src="https://capsule-render.vercel.app/api?type=waving&height=110&section=footer&color=gradient&customColorList=0B132B,1C2541,3A506B&text=INFORMATIKA%20TEAM%20%C2%A9%202026&fontColor=FFFFFF&fontSize=20&fontAlignY=62&animation=fadeIn" width="100%" alt="INFORMATIKA TEAM © 2026" />

</div>

