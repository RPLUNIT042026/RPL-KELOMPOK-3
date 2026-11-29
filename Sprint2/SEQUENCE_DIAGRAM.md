<div align="center">

# 🔄 SEQUENCE DIAGRAM
## SMART CLASSROOM DIGITAL TWIN SYSTEM

*Gambaran urutan interaksi antara aktor, frontend, backend, dan database*

</div>

---

## 🗺️ 1. Diagram Sequence

Sequence diagram terpadu ini menggambarkan alur kerja Smart Classroom Digital Twin System dari awal sesi sampai akhir sesi. Diagram menggabungkan alur utama sistem dengan detail pengelolaan ruang kelas (UC-02), dan dibuat tanpa perangkat keras IoT fisik.

```mermaid
sequenceDiagram
    autonumber
    actor Admin as 🛡️ Administrator
    actor Dosen as 👨‍🏫 Dosen
    actor Fasilitas as 🏢 Pengelola Fasilitas Kampus
    participant FE as 🖥️ Web Frontend
    participant API as ⚙️ Backend API dan Service
    participant DB as 🗄️ Database

    Note over Admin,DB: 1. Autentikasi dan Hak Akses RBAC (UC-01)
    Admin->>FE: Input email dan password pada halaman login
    FE->>API: Kirim permintaan login dan validasi kredensial
    API->>DB: Verifikasi akun dan hak akses (role) pengguna
    DB-->>API: Kembalikan status akun dan role aktif
    alt Kredensial Valid
        API-->>FE: Terbitkan token JWT dan izin akses (RBAC)
        FE-->>Admin: Buka Dashboard sesuai hak akses
    else Kredensial Tidak Valid
        API-->>FE: Tolak login (autentikasi gagal)
        FE-->>Admin: Tampilkan pesan autentikasi gagal dan kembali ke Login
    end

    Note over Admin,DB: 2. Pengelolaan Ruang Kelas / Classroom Management (UC-02)
    Admin->>FE: Buka menu Manajemen Ruang Kelas dan minta daftar ruang
    FE->>API: Ambil daftar ruang, kapasitas dan status fasilitas virtual
    API->>DB: Query data ruang dan aset virtual
    DB-->>API: Kembalikan daftar ruang kelas
    API-->>FE: Tampilkan daftar ruang kelas

    alt Cari / Filter Ruangan
        Admin->>FE: Input kata kunci / filter gedung, kapasitas dan status
        FE->>API: Kirim parameter pencarian dan filter
        API->>DB: Saring data ruang sesuai kriteria
        DB-->>API: Kembalikan data ruang terfilter
        API-->>FE: Perbarui tampilan daftar ruang kelas
    else Tambah Ruang Kelas Baru
        Admin->>FE: Input kode ruang, nama, gedung, lantai, kapasitas dan fasilitas
        FE->>API: Kirim data ruang kelas baru
        API->>DB: Cek keunikan kode ruang dan validasi input
        DB-->>API: Status keunikan kode ruang
        alt Kode Duplikat / Input Tidak Valid
            API-->>FE: Kembalikan pesan validasi error
            FE-->>Admin: Tampilkan pesan error dan tetap di form input
        else Data Valid dan Kode Unik
            API->>DB: Simpan ruang baru dan buat state awal Digital Twin
            DB-->>API: Konfirmasi ruang tersimpan
            API-->>FE: Kirim notifikasi sukses dan data ruang terbaru
            FE-->>Admin: Tampilkan notifikasi sukses dan perbarui daftar ruang
        end
    else Ubah Data / Atur Kapasitas
        Admin->>FE: Pilih ruang dan ubah atribut / kapasitas ruangan
        FE->>API: Kirim perubahan data dan kapasitas
        API->>API: Validasi kapasitas lebih dari 0 dan format input
        alt Kapasitas / Format Tidak Valid
            API-->>FE: Kembalikan pesan error kapasitas/format
            FE-->>Admin: Tampilkan pesan error validasi
        else Validasi Berhasil
            API->>DB: Perbarui data ruang dan hitung ulang rasio okupansi
            DB-->>API: Konfirmasi pembaruan data
            API-->>FE: Kirim notifikasi sukses dan state ruang baru
            FE-->>Admin: Perbarui informasi ruang dan rasio okupansi
        end
    else Hapus / Nonaktifkan Ruang Kelas
        Admin->>FE: Pilih aksi hapus / nonaktifkan ruang
        FE->>API: Kirim permintaan hapus/nonaktifkan ruang
        API->>DB: Cek apakah ada jadwal aktif pada ruang tersebut
        DB-->>API: Status jadwal aktif ruangan
        alt Masih Ada Jadwal Aktif
            API-->>FE: Tolak hapus permanen dan sarankan status Maintenance
            FE-->>Admin: Tampilkan peringatan jadwal aktif dan saran Maintenance
        else Tidak Ada Jadwal Aktif
            API->>DB: Nonaktifkan / hapus data ruang dari daftar aktif
            DB-->>API: Konfirmasi penghapusan/penonaktifan
            API-->>FE: Kirim notifikasi sukses
            FE-->>Admin: Perbarui daftar ruang kelas aktif
        end
    end

    Note over Admin,DB: 3. Kelola Jadwal dan Validasi Bentrok Otomatis (UC-03 dan UC-09)
    Admin->>FE: Input data jadwal kuliah (mata kuliah, dosen, waktu, ruang)
    FE->>API: Kirim data jadwal kuliah (sertakan token JWT)
    API->>API: Cek otorisasi RBAC dan jalankan UC-09 (validasi konflik jadwal)
    API->>DB: Cek bentrok jadwal ruang, dosen, hari dan jam
    DB-->>API: Kembalikan hasil pengecekan konflik
    alt Jadwal Bentrok
        API-->>FE: Tolak simpan dan kirim pesan bentrok jadwal
        FE-->>Admin: Tampilkan peringatan jadwal bentrok
    else Tidak Ada Bentrok
        API->>DB: Simpan jadwal kuliah dan perbarui status jadwal ruang
        DB-->>API: Konfirmasi penyimpanan jadwal berhasil
        API-->>FE: Kirim status sukses, informasi jadwal dan status sistem
        FE-->>Admin: Tampilkan konfirmasi dan informasi jadwal di layar
    end

    Note over Dosen,DB: 4. Cek Ruang Tersedia, Jadwal dan Fasilitas Virtual (UC-05 dan UC-06)
    Dosen->>FE: Minta info ruang tersedia, jadwal, kapasitas dan fasilitas virtual
    FE->>API: Kirim permintaan data ruang dan jadwal (sertakan token JWT)
    API->>DB: Ambil data ruang, jadwal aktif, kapasitas dan aset virtual
    DB-->>API: Kembalikan data ruang, jadwal dan fasilitas virtual
    API-->>FE: Kirim daftar ruang tersedia, jadwal, kapasitas dan fasilitas virtual
    FE-->>Dosen: Tampilkan informasi ruang dan jadwal pada antarmuka Dosen

    Note over Fasilitas,DB: 5. Simulasi Okupansi, Digital Twin 2D dan Analitik (UC-06, UC-07, UC-08)
    Fasilitas->>FE: Jalankan simulasi okupansi dan sensor virtual (UC-07)
    FE->>API: Kirim parameter simulasi jumlah peserta dan kondisi ruang
    API->>API: Hitung status kosong/terisi, respons sensor virtual dan utilisasi
    API->>DB: Simpan hasil simulasi dan perbarui metrik jam sibuk/okupansi
    DB-->>API: Kembalikan state Digital Twin dan data analitik terbaru
    API-->>FE: Kirim status ruang, simulasi okupansi dan analitik pemakaian
    FE-->>Fasilitas: Tampilkan Digital Twin 2D, okupansi dan grafik analitik (UC-06 dan UC-08)

    Note over Admin,DB: 6. Logout dan Pengakhiran Sesi
    Admin->>FE: Pilih menu Logout
    FE->>API: Kirim permintaan akhiri sesi
    API-->>FE: Konfirmasi sesi diakhiri
    FE->>FE: Hapus token dan bersihkan state aplikasi
    FE-->>Admin: Arahkan kembali ke halaman Login
```

---

## 📖 2. Penjelasan Sequence Diagram

Smart Classroom Digital Twin System merupakan aplikasi berbasis web untuk membantu pengelolaan dan pemantauan ruang kuliah secara digital. Sequence diagram di atas memperlihatkan urutan pesan antara tiga aktor dan tiga komponen sistem sepanjang satu sesi penggunaan.

### 👥 Aktor yang Terlibat

| Aktor | Penjelasan |
|---|---|
| 🛡️ **Administrator** | Mengelola ruang kelas, jadwal kuliah, pengguna, dan konfigurasi sistem. |
| 👨‍🏫 **Dosen** | Melihat ruang tersedia, jadwal, kapasitas, dan fasilitas virtual. |
| 🏢 **Pengelola Fasilitas Kampus** | Memantau Digital Twin 2D, menjalankan simulasi okupansi, dan melihat analitik. |

### 🧩 Komponen Sistem

| Komponen | Penjelasan |
|---|---|
| 🖥️ **Web Frontend** | Antarmuka web tempat pengguna mengisi data dan melihat hasil. |
| ⚙️ **Backend API dan Service** | Memproses permintaan, memvalidasi data, memeriksa hak akses, dan menghitung simulasi. |
| 🗄️ **Database** | Menyimpan data akun, ruang, jadwal, aset virtual, dan hasil analitik. |

### 🔐 Hak Akses (RBAC)

| Aktor | Hak Akses |
|---|---|
| 🛡️ Administrator | Full CRUD ruang, jadwal, akun/role, simulasi, dan analitik. |
| 👨‍🏫 Dosen | Read-only: ruang tersedia, jadwal, kapasitas, dan fasilitas virtual. |
| 🏢 Pengelola Fasilitas Kampus | Monitoring Digital Twin 2D, simulasi okupansi/sensor, dan analitik. |

### 🔗 Keterkaitan dengan Use Case

| Use Case | Nama | Tahap |
|---|---|---|
| UC-01 | Login dan RBAC | 1 |
| UC-02 | Kelola Ruang | 2 |
| UC-03 | Kelola Jadwal | 3 |
| UC-09 | Validasi Bentrok Otomatis (include) | 3 |
| UC-05 | Cek Ruang dan Jadwal | 4 |
| UC-06 | Digital Twin 2D | 4 dan 5 |
| UC-07 | Simulasi Okupansi | 5 |
| UC-08 | Analitik Utilisasi | 5 |

---

## 🔍 3. Penjelasan Alur Sequence Diagram

### 1️⃣ Login, Validasi Kredensial, dan Penerbitan JWT (UC-01)

Pengguna memasukkan email dan password pada halaman login. Sistem memverifikasi akun dan role di database.

**Data yang dikirim ke sistem:**
- Email
- Password

**Hasil yang diterima:**
- Jika valid: token JWT dan hak akses (RBAC), lalu Dashboard dibuka sesuai role
- Jika tidak valid: pesan autentikasi gagal dan pengguna kembali ke halaman Login

---

### 2️⃣ Pengelolaan Ruang Kelas (UC-02)

Administrator membuka menu Manajemen Ruang Kelas, lalu sistem menampilkan daftar ruang, kapasitas, dan fasilitas virtual. Setelah itu tersedia empat aksi:

| Aksi | Proses di Sistem | Hasil |
|---|---|---|
| 🔎 **Cari / Filter** | Menyaring data ruang berdasarkan gedung, kapasitas, dan status. | Daftar ruang terfilter. |
| ➕ **Tambah Ruang** | Mengecek kode unik dan validasi input, lalu menyimpan ruang dan membuat state awal Digital Twin. | Notifikasi sukses, atau pesan error jika kode duplikat atau input tidak valid. |
| ✏️ **Ubah Data / Kapasitas** | Memvalidasi kapasitas lebih dari 0 dan format input, lalu menghitung ulang rasio okupansi. | Informasi ruang diperbarui, atau pesan error validasi. |
| 🗑️ **Hapus / Nonaktifkan** | Mengecek apakah ruang masih punya jadwal aktif. | Jika masih ada jadwal aktif, penghapusan ditolak dan disarankan status Maintenance. Jika tidak ada, ruang dinonaktifkan. |

---

### 3️⃣ Kelola Jadwal dan Validasi Bentrok Otomatis (UC-03 dan UC-09)

Administrator menyusun jadwal kuliah. Sebelum disimpan, sistem memeriksa otorisasi RBAC dan menjalankan UC-09 untuk mencegah bentrok pada rentang waktu yang sama.

**Data yang dikirim ke sistem:**
- Mata kuliah
- Dosen
- Waktu
- Ruang

**Hasil yang diterima:**
- Jika bentrok: simpan ditolak dan sistem menampilkan peringatan jadwal bentrok
- Jika aman: jadwal tersimpan, status jadwal ruang diperbarui, dan konfirmasi ditampilkan

---

### 4️⃣ Cek Ruang Tersedia, Jadwal, dan Fasilitas Virtual (UC-05 dan UC-06)

Dosen meminta informasi ruang dan jadwal. Aksesnya bersifat read-only sehingga tidak ada data yang berubah.

**Informasi yang diterima:**
- Ruang kelas yang tersedia
- Jadwal kuliah
- Kapasitas ruangan
- Status fasilitas virtual

---

### 5️⃣ Simulasi Okupansi, Digital Twin 2D, dan Analitik (UC-06, UC-07, UC-08)

Pengelola Fasilitas Kampus menjalankan simulasi okupansi dan sensor virtual berbasis perangkat lunak, tanpa IoT fisik.

**Data yang dikirim ke sistem:**
- Jumlah peserta
- Kondisi ruang

**Informasi yang diterima:**
- Status ruang kosong atau terisi
- Simulasi okupansi
- Analitik pemakaian (jam sibuk dan
