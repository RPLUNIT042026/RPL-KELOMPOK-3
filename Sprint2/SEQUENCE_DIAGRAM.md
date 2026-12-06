
<div align="center">
  <img src="../assets/UML/3.jpg" width="100%" alt="Smart Classroom Digital Twin System">
</div>

## 1. Sequence Diagram Login & Autentikasi (UC-01)

Diagram ini menggambarkan proses Administrator dan Dosen melakukan login ke dalam sistem. Sistem memverifikasi akun dan memberikan hak akses sesuai role pengguna.

```mermaid
sequenceDiagram
    autonumber
    actor Admin as Administrator
    actor Dosen
    participant UI as Web Frontend
    participant Auth as Auth & RBAC Service
    participant DB as Database

    Admin->>UI: Membuka halaman login
    Dosen->>UI: Membuka halaman login

    Admin->>UI: Memasukkan username dan password
    Dosen->>UI: Memasukkan username dan password

    UI->>Auth: Mengirim data login
    Auth->>DB: Memeriksa data akun
    DB-->>Auth: Mengirim data pengguna
    Auth->>Auth: Memverifikasi password dan role

    alt Login berhasil
        Auth-->>UI: Mengirim token JWT dan role
        alt Role Administrator
            UI-->>Admin: Menampilkan dashboard Administrator
        else Role Dosen
            UI-->>Dosen: Menampilkan dashboard Dosen
        end
    else Login gagal
        Auth-->>UI: Mengirim pesan kesalahan
        UI-->>Admin: Menampilkan notifikasi login gagal
        UI-->>Dosen: Menampilkan notifikasi login gagal
    end
```

## 2. Sequence Diagram Kelola Data Ruang Kelas (UC-02)

Diagram ini menggambarkan proses Administrator mengelola data ruang kelas, mulai dari menambah, melihat, mengubah, hingga menghapus data ruang dan fasilitas virtual.

```mermaid
sequenceDiagram
    autonumber
    actor Admin as Administrator
    participant UI as Web Frontend
    participant API as Backend API
    participant DB as Database

    Admin->>UI: Membuka menu data ruang kelas
    UI->>API: Meminta daftar ruang kelas
    API->>DB: Mengambil data ruang
    DB-->>API: Mengirim daftar ruang
    API-->>UI: Mengirim data ruang
    UI-->>Admin: Menampilkan daftar ruang

    Admin->>UI: Memilih tambah atau edit data
    UI-->>Admin: Menampilkan formulir ruang
    Admin->>UI: Mengisi data ruang kelas
    UI->>API: Mengirim data ruang
    API->>API: Memvalidasi data

    alt Data valid
        API->>DB: Menyimpan atau memperbarui data
        DB-->>API: Konfirmasi berhasil
        API-->>UI: Mengirim status berhasil
        UI-->>Admin: Menampilkan data ruang terbaru
    else Data tidak valid
        API-->>UI: Mengirim pesan kesalahan
        UI-->>Admin: Menampilkan kesalahan input
    end

    opt Menghapus data ruang
        Admin->>UI: Memilih hapus ruang
        UI->>API: Meminta penghapusan data
        API->>DB: Menghapus data ruang
        DB-->>API: Konfirmasi penghapusan
        API-->>UI: Status berhasil
        UI-->>Admin: Menampilkan notifikasi
    end
```

## 3. Sequence Diagram Kelola Jadwal Kuliah (UC-03)

Diagram ini menggambarkan proses Administrator mengatur jadwal kuliah. Setiap penambahan atau perubahan jadwal akan menjalankan validasi konflik jadwal secara otomatis (UC-09).

```mermaid
sequenceDiagram
    autonumber
    actor Admin as Administrator
    participant UI as Web Frontend
    participant API as Backend API
    participant DB as Database
    participant Val as Validation Engine

    Admin->>UI: Membuka menu jadwal kuliah
    UI->>API: Meminta daftar jadwal
    API->>DB: Mengambil data jadwal
    DB-->>API: Mengirim daftar jadwal
    API-->>UI: Menampilkan data jadwal

    Admin->>UI: Memilih tambah atau ubah jadwal
    UI-->>Admin: Menampilkan formulir jadwal
    Admin->>UI: Mengisi data perkuliahan
    UI->>API: Mengirim data jadwal

    API->>Val: Meminta validasi konflik jadwal
    Val->>DB: Memeriksa jadwal tersimpan
    DB-->>Val: Mengirim data jadwal
    Val->>Val: Memeriksa bentrok ruang dan waktu
    Val->>Val: Memeriksa bentrok dosen

    alt Tidak terjadi bentrok
        Val-->>API: Jadwal valid
        API->>DB: Menyimpan jadwal
        DB-->>API: Konfirmasi berhasil
        API-->>UI: Jadwal berhasil disimpan
        UI-->>Admin: Menampilkan jadwal terbaru
    else Terjadi bentrok
        Val-->>API: Jadwal tidak valid
        API-->>UI: Mengirim informasi konflik
        UI-->>Admin: Menampilkan peringatan bentrok
    end
```

## 4. Sequence Diagram Kelola Akun & Hak Akses (UC-04)

Diagram ini menggambarkan proses Administrator mengelola akun pengguna, mengatur ulang kata sandi, dan menetapkan role Administrator atau Dosen.

```mermaid
sequenceDiagram
    autonumber
    actor Admin as Administrator
    participant UI as Web Frontend
    participant API as Backend API & RBAC
    participant DB as Database

    Admin->>UI: Membuka menu pengguna
    UI->>API: Meminta daftar pengguna
    API->>DB: Mengambil data pengguna
    DB-->>API: Mengirim data pengguna
    API-->>UI: Menampilkan daftar pengguna

    Admin->>UI: Memilih tambah atau edit pengguna
    UI-->>Admin: Menampilkan formulir pengguna
    Admin->>UI: Mengisi data akun dan menentukan role
    UI->>API: Mengirim data pengguna
    API->>API: Memvalidasi data dan role

    alt Data valid
        API->>DB: Menyimpan atau memperbarui akun
        DB-->>API: Konfirmasi berhasil
        API-->>UI: Status berhasil
        UI-->>Admin: Menampilkan data pengguna terbaru
    else Data tidak valid
        API-->>UI: Mengirim pesan kesalahan
        UI-->>Admin: Menampilkan kesalahan input
    end

    opt Menghapus akun
        Admin->>UI: Memilih hapus pengguna
        UI->>API: Meminta penghapusan akun
        API->>DB: Menghapus data pengguna
        DB-->>API: Konfirmasi penghapusan
        API-->>UI: Status berhasil
        UI-->>Admin: Menampilkan notifikasi
    end
```

## 5. Sequence Diagram Lihat Ketersediaan Ruang & Jadwal (UC-05)

Diagram ini menggambarkan proses Administrator dan Dosen mencari ruang kelas yang tersedia berdasarkan jadwal, waktu, dan kapasitas ruangan.

```mermaid
sequenceDiagram
    autonumber
    actor Admin as Administrator
    actor Dosen
    participant UI as Web Frontend
    participant API as Backend API & RBAC
    participant DB as Database

    Admin->>UI: Membuka menu ketersediaan ruang
    Dosen->>UI: Membuka menu ketersediaan ruang

    Admin->>UI: Memasukkan filter pencarian
    Dosen->>UI: Memasukkan filter pencarian

    UI->>API: Mengirim permintaan pencarian
    API->>API: Memeriksa token dan role

    alt Hak akses valid
        API->>DB: Mengambil data ruang dan jadwal
        DB-->>API: Mengirim data ruang dan jadwal
        API->>API: Memeriksa ketersediaan ruang
        API-->>UI: Mengirim hasil pencarian

        par Administrator
            UI-->>Admin: Menampilkan ruang tersedia dan kapasitas
        and Dosen
            UI-->>Dosen: Menampilkan ruang tersedia secara Read-Only
        end
    else Hak akses tidak valid
        API-->>UI: Mengirim pesan akses ditolak
        UI-->>Admin: Menampilkan pesan kesalahan
        UI-->>Dosen: Menampilkan pesan kesalahan
    end
```

## 6. Sequence Diagram Pantau Digital Twin 2D & Fasilitas (UC-06)

Diagram ini menggambarkan proses Administrator dan Dosen melihat representasi digital ruang kelas dalam bentuk denah 2D beserta status fasilitas virtual yang tersimpan di database.

```mermaid
sequenceDiagram
    autonumber
    actor Admin as Administrator
    actor Dosen
    participant UI as Digital Twin 2D
    participant API as Backend API & RBAC
    participant DB as Database

    Admin->>UI: Membuka halaman Digital Twin
    Dosen->>UI: Membuka halaman Digital Twin

    Admin->>UI: Memilih ruang kelas
    Dosen->>UI: Memilih ruang kelas

    UI->>API: Meminta data Digital Twin
    API->>API: Memeriksa token dan role

    alt Hak akses valid
        API->>DB: Mengambil data ruang dan fasilitas virtual
        DB-->>API: Mengirim informasi ruangan
        API-->>UI: Mengirim data Digital Twin

        par Administrator
            UI-->>Admin: Menampilkan denah 2D dan status fasilitas
        and Dosen
            UI-->>Dosen: Menampilkan denah 2D secara Read-Only
        end
    else Hak akses tidak valid
        API-->>UI: Mengirim pesan akses ditolak
        UI-->>Admin: Menampilkan pesan kesalahan
        UI-->>Dosen: Menampilkan pesan kesalahan
    end

    Note over UI,DB: Tampilan menggunakan data terbaru yang tersimpan di database
```

## 7. Sequence Diagram Jalankan Simulasi Okupansi & Sensor (UC-07)

Diagram ini menggambarkan proses Administrator menjalankan simulasi okupansi ruangan melalui aplikasi web. Perhitungan dilakukan oleh perangkat lunak berdasarkan jumlah mahasiswa dan kapasitas ruangan, tanpa menggunakan sensor fisik atau perangkat IoT.

```mermaid
sequenceDiagram
    autonumber
    actor Admin as Administrator
    participant UI as Web Frontend
    participant API as Backend API & RBAC
    participant Sim as Simulation Engine
    participant DB as Database

    Admin->>UI: Membuka menu simulasi ruangan
    UI->>API: Meminta data ruang kelas
    API->>DB: Mengambil data kapasitas ruang
    DB-->>API: Mengirim data kapasitas
    API-->>UI: Menampilkan data ruangan

    Admin->>UI: Memilih ruang kelas
    Admin->>UI: Memasukkan jumlah mahasiswa dan parameter simulasi
    UI->>API: Mengirim data simulasi
    API->>API: Memeriksa hak akses Administrator

    alt Hak akses valid
        API->>Sim: Menjalankan simulasi
        Sim->>Sim: Menghitung persentase okupansi
        Sim->>Sim: Membandingkan jumlah mahasiswa dengan kapasitas

        alt Kapasitas terlampaui
            Sim-->>API: Status melebihi kapasitas
            API-->>UI: Mengirim peringatan
            UI-->>Admin: Menampilkan status ruangan penuh
        else Kapasitas mencukupi
            Sim-->>API: Status normal
            API-->>UI: Mengirim hasil simulasi
            UI-->>Admin: Menampilkan hasil simulasi
        end

        API->>DB: Menyimpan hasil simulasi
        DB-->>API: Konfirmasi penyimpanan
    else Hak akses ditolak
        API-->>UI: Mengirim pesan akses ditolak
        UI-->>Admin: Menampilkan pesan kesalahan
    end
```

## 8. Sequence Diagram Lihat Dashboard Analitik Utilisasi (UC-08)

Diagram ini menggambarkan proses Administrator melihat hasil analisis penggunaan ruang kelas berdasarkan data jadwal kuliah dan hasil simulasi okupansi.

```mermaid
sequenceDiagram
    autonumber
    actor Admin as Administrator
    participant UI as Web Frontend
    participant API as Backend API & RBAC
    participant Analytics as Analytics Service
    participant DB as Database

    Admin->>UI: Membuka dashboard analitik
    UI->>API: Meminta data analitik
    API->>API: Memeriksa token dan role

    alt Hak akses valid
        API->>Analytics: Meminta pengolahan data

        Analytics->>DB: Mengambil data jadwal kuliah
        DB-->>Analytics: Mengirim data jadwal

        Analytics->>DB: Mengambil hasil simulasi okupansi
        DB-->>Analytics: Mengirim data simulasi

        Analytics->>Analytics: Menghitung persentase penggunaan ruang
        Analytics->>Analytics: Menghitung tingkat keterisian
        Analytics->>Analytics: Mengidentifikasi jam tersibuk

        Analytics-->>API: Mengirim hasil analitik
        API-->>UI: Mengirim data dashboard
        UI-->>Admin: Menampilkan grafik dan statistik
    else Hak akses ditolak
        API-->>UI: Mengirim pesan akses ditolak
        UI-->>Admin: Menampilkan pesan kesalahan
    end
```

## 9. Sequence Diagram Validasi Konflik Jadwal Otomatis (UC-09)

Diagram ini menggambarkan proses sistem memeriksa kemungkinan bentrok ruang kelas, dosen, hari, dan waktu ketika Administrator menambahkan atau mengubah jadwal kuliah. Proses ini merupakan bagian dari UC-03 melalui relasi `<<include>>`.

```mermaid
sequenceDiagram
    autonumber
    actor Admin as Administrator
    participant UI as Web Frontend
    participant API as Backend API
    participant Val as Validation Engine
    participant DB as Database

    Admin->>UI: Mengisi jadwal kuliah baru
    UI->>API: Mengirim data jadwal

    API->>Val: Meminta validasi konflik jadwal
    Val->>DB: Mengambil jadwal yang sudah tersimpan
    DB-->>Val: Mengirim data jadwal

    Val->>Val: Memeriksa kesamaan ruang dan waktu
    Val->>Val: Memeriksa bentrok jadwal dosen

    alt Tidak terjadi bentrok
        Val-->>API: Jadwal dinyatakan valid
        API->>DB: Menyimpan jadwal baru
        DB-->>API: Konfirmasi berhasil
        API-->>UI: Mengirim status berhasil
        UI-->>Admin: Menampilkan jadwal berhasil disimpan
    else Terjadi bentrok
        Val-->>API: Jadwal tidak valid
        API-->>UI: Mengirim informasi konflik
        UI-->>Admin: Menampilkan peringatan bentrok jadwal
    end
```

---

## Kesimpulan

Kesembilan Sequence Diagram tersebut menggambarkan interaksi antara Administrator, Dosen, dan komponen sistem Smart Classroom Digital Twin System. Sistem dikembangkan berbasis web dengan database sebagai penyimpanan informasi serta layanan perangkat lunak untuk validasi jadwal, simulasi okupansi, dan analitik penggunaan ruang.

Seluruh proses simulasi dilakukan secara virtual melalui aplikasi tanpa menggunakan perangkat IoT atau sensor fisik.

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Kalam&weight=700&size=28&duration=3500&pause=1000&color=E5399B&center=true&vCenter=true&width=850&height=60&letterSpacing=2px&lines=SMART+CLASSROOM+DIGITAL+TWIN+SYSTEM" alt="SMART CLASSROOM DIGITAL TWIN SYSTEM" />

<img src="https://readme-typing-svg.demolab.com?font=Patrick+Hand&size=18&duration=3000&pause=1200&color=F5A623&center=true&vCenter=true&width=850&height=35&lines=Smart+Campus+%7C+Digital+Twin+Project" alt="Smart Campus | Digital Twin Project" />

<img src="https://readme-typing-svg.demolab.com?font=Kalam&weight=700&size=16&duration=3000&pause=1500&color=2B3A8C&center=true&vCenter=true&width=850&height=35&lines=INFORMATIKA+TEAM+%C2%A9+2026" alt="INFORMATIKA TEAM © 2026" />

</div>
