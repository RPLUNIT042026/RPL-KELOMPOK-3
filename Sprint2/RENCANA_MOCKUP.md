
# ✦ RENCANA MOCKUP ✦

*Rancangan Awal Tampilan Halaman, Fitur Utama, dan Teknologi Smart Classroom Digital Twin System*

---

## 🟣 01. PENGERTIAN & TUJUAN MOCKUP

Mockup merupakan gambaran awal tampilan aplikasi yang dibuat sebelum proses pengembangan sistem. Rancangan ini membantu tim melihat bagaimana halaman aplikasi akan disusun, fitur apa saja yang tersedia, serta bagaimana pengguna berinteraksi dengan sistem.

### 🔹 Tujuan Pembuatan Mockup

- Memberikan gambaran awal tampilan aplikasi.
- Mempermudah tim dalam menentukan susunan halaman dan fitur.
- Menyesuaikan tampilan dengan kebutuhan Admin, Dosen, dan Pengelola Fasilitas.
- Menjadi pedoman dalam pembuatan antarmuka aplikasi.
- Membantu proses pengembangan agar lebih terarah.

### 🔸 Elemen Pendukung Mockup

- **Tata Letak Halaman:** Mengatur posisi sidebar, header, menu navigasi, tabel, dan informasi.
- **Konsistensi Tampilan:** Menjaga keseragaman warna, ikon, dan jenis huruf.
- **Hak Akses Pengguna:** Menyesuaikan menu dan fitur berdasarkan role pengguna.
- **Kemudahan Penggunaan:** Membuat tampilan sederhana agar mudah dipahami.

---

## 🟣 02. RANCANGAN HALAMAN APLIKASI

Smart Classroom Digital Twin System direncanakan memiliki tujuh halaman utama. Setiap halaman memiliki fungsi yang berbeda sesuai kebutuhan sistem dan hak akses pengguna.

### 🔸 A. Halaman Login

Halaman login digunakan oleh pengguna untuk masuk ke dalam sistem menggunakan akun yang telah terdaftar.

- **Fitur:**
  - Input username atau email.
  - Input password.
  - Tombol masuk.
  - Pesan kesalahan jika login gagal.
  - Pengarahan ke halaman utama sesuai role pengguna.

### 🔸 B. Dashboard Utama

Dashboard merupakan halaman utama yang ditampilkan setelah pengguna berhasil login.

- **Fitur:**
  - Jumlah seluruh ruang.
  - Jumlah ruang kosong dan terisi.
  - Jadwal yang sedang berlangsung.
  - Informasi peringatan dari sistem.
  - Ringkasan kondisi ruang.

### 🔸 C. Halaman Digital Twin 2D dan Simulasi Virtual

Halaman ini menampilkan gambaran ruang kelas dalam bentuk denah 2D. Pengguna dapat melihat kondisi ruang dan perangkat virtual yang tersedia.

- **Fitur:**
  - Tampilan denah ruang kelas 2D.
  - Informasi status ruang.
  - Jumlah kursi terisi dan kapasitas ruang.
  - Status perangkat virtual seperti lampu, AC, dan proyektor.
  - Pengaturan jumlah peserta simulasi.
  - Informasi suhu dan pencahayaan virtual.
  - Peringatan jika kapasitas ruang terlampaui.

### 🔸 D. Halaman Ketersediaan Ruang dan Jadwal

Halaman ini digunakan untuk melihat informasi jadwal kuliah dan mencari ruang yang tersedia berdasarkan waktu dan kapasitas tertentu.

- **Fitur:**
  - Filter berdasarkan tanggal.
  - Filter berdasarkan jam.
  - Filter berdasarkan kapasitas ruang.
  - Informasi jadwal penggunaan ruang.
  - Informasi ruang kosong.
  - Penambahan dan pengelolaan jadwal oleh Admin.
  - Peringatan jika terdapat jadwal yang bentrok.

### 🔸 E. Halaman Manajemen Data Ruang

Halaman ini digunakan Admin untuk mengelola informasi ruang kelas yang terdaftar di dalam sistem.

- **Fitur:**
  - Menambahkan data ruang.
  - Mengubah informasi ruang.
  - Menghapus data ruang.
  - Melihat kapasitas ruang.
  - Mengelola informasi fasilitas ruang.

### 🔸 F. Halaman Manajemen Akun dan Hak Akses

Halaman ini digunakan Admin untuk mengelola akun pengguna serta menentukan hak akses berdasarkan role masing-masing.

- **Fitur:**
  - Membuat akun pengguna.
  - Melihat daftar akun.
  - Mengubah informasi akun.
  - Mengatur role pengguna.
  - Reset akun atau password.

### 🔸 G. Halaman Analitik Penggunaan Ruang

Halaman ini menampilkan informasi penggunaan ruang berdasarkan data jadwal dan hasil simulasi yang tersimpan di dalam sistem.

- **Fitur:**
  - Rata-rata penggunaan ruang.
  - Informasi jam sibuk (*peak hours*).
  - Grafik penggunaan ruang.
  - Perbandingan tingkat keterisian setiap ruang.
  - Unduh laporan penggunaan ruang.

### 🔹 Peta Navigasi Antarhalaman

```mermaid
flowchart TD
    A([Mulai]) --> B[Halaman Login]
    B --> C{Login Berhasil?}
    C -->|Tidak| B
    C -->|Ya| D[Dashboard Utama]

    D --> E[Digital Twin 2D]
    D --> F[Ketersediaan Ruang dan Jadwal]
    D --> G[Manajemen Data Ruang]
    D --> H[Manajemen Akun]
    D --> I[Analitik Penggunaan Ruang]

    E --> J[Simulasi Virtual]
    F --> K[Kelola Jadwal]
    G --> L[Tambah / Ubah / Hapus Data]
    H --> M[Atur Hak Akses]

    J --> D
    K --> D
    L --> D
    M --> D
    I --> D
