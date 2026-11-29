
<div align="center">

# 🎭 USE CASE DIAGRAM
### SMART CLASSROOM DIGITAL TWIN SYSTEM

*Gambaran fungsi sistem berdasarkan hak akses pengguna*

</div>

---

## 📌 Diagram Use Case

```mermaid
usecaseDiagram
    direction LR

    actor Admin as Administrator
    actor Dosen
    actor Pengelola as "Pengelola Fasilitas Kampus"

    rectangle "Smart Classroom Digital Twin System" {

        (Mengelola Data Ruang Kelas) as UC1
        (Mengelola Jadwal Kuliah) as UC2
        (Validasi Bentrok Jadwal) as UC3
        (Mengelola Data Pengguna) as UC4
        (Mengatur Konfigurasi Sistem) as UC5

        (Melihat Digital Twin Ruang) as UC6
        (Simulasi Okupansi) as UC7
        (Melihat Fasilitas Virtual) as UC8

        (Melihat Ruang dan Jadwal Tersedia) as UC9
        (Memantau Kondisi Ruang) as UC10
        (Melihat Analitik Pemakaian Ruang) as UC11

        UC2 ..> UC3 : <<include>>
        UC10 ..> UC7 : <<include>>
        UC11 ..> UC7 : <<include>>
    }

    Admin --> UC1
    Admin --> UC2
    Admin --> UC4
    Admin --> UC5
    Admin --> UC6
    Admin --> UC7
    Admin --> UC8

    Dosen --> UC9
    Dosen --> UC6
    Dosen --> UC8

    Pengelola --> UC6
    Pengelola --> UC7
    Pengelola --> UC10
    Pengelola --> UC11
```

---

## 📖 Penjelasan Diagram Use Case

Diagram use case Smart Classroom Digital Twin System menggambarkan fungsi-fungsi yang dapat digunakan oleh setiap aktor dalam sistem. Setiap aktor memiliki hak akses yang berbeda sesuai dengan tugas dan kebutuhannya.

### 👥 Aktor dan Fungsinya

| Aktor | Fungsi |
|---|---|
| 🛡️ Administrator | Mengelola data ruang kelas, jadwal kuliah, pengguna, konfigurasi sistem, serta fitur simulasi dan digital twin. |
| 👨‍🏫 Dosen | Melihat ruang dan jadwal tersedia, digital twin ruang, serta fasilitas virtual. |
| 🏢 Pengelola Fasilitas Kampus | Memantau kondisi ruang, melakukan simulasi okupansi, serta melihat analitik pemakaian ruang. |

---

## ⚙️ Penjelasan Use Case

| Use Case | Penjelasan |
|---|---|
| Mengelola Data Ruang Kelas | Menambahkan, mengubah, dan mengelola informasi ruang, kapasitas, dan fasilitas. |
| Mengelola Jadwal Kuliah | Mengatur jadwal penggunaan ruang kelas untuk kegiatan perkuliahan. |
| Validasi Bentrok Jadwal | Memeriksa apakah terdapat jadwal yang bertabrakan pada ruangan dan waktu yang sama. |
| Mengelola Data Pengguna | Mengelola akun pengguna dan hak akses sistem. |
| Mengatur Konfigurasi Sistem | Mengatur konfigurasi aplikasi sesuai kebutuhan sistem. |
| Melihat Digital Twin Ruang | Melihat representasi digital ruang kelas dan status ruang. |
| Simulasi Okupansi | Menyimulasikan jumlah pengguna dan status kosong atau terisi pada ruangan. |
| Melihat Fasilitas Virtual | Melihat status fasilitas simulasi seperti lampu, AC, dan proyektor. |
| Melihat Ruang dan Jadwal Tersedia | Melihat informasi ketersediaan ruangan dan jadwal kuliah. |
| Memantau Kondisi Ruang | Memantau status dan kondisi ruang kelas melalui sistem digital. |
| Melihat Analitik Pemakaian Ruang | Melihat statistik pemanfaatan ruang dan informasi jam sibuk. |

---

## 🔗 Penjelasan Relasi Use Case

### `<<include>>` Mengelola Jadwal Kuliah → Validasi Bentrok Jadwal

Ketika administrator mengelola jadwal kuliah, sistem melakukan validasi bentrok jadwal untuk memastikan tidak terjadi penggunaan ruang pada waktu yang bersamaan.

### `<<include>>` Memantau Kondisi Ruang → Simulasi Okupansi

Pemantauan kondisi ruang melibatkan data simulasi okupansi untuk mengetahui status ruang, seperti kosong atau terisi, serta jumlah pengguna yang disimulasikan.

### `<<include>>` Melihat Analitik Pemakaian Ruang → Simulasi Okupansi

Analitik penggunaan ruang memanfaatkan data okupansi simulasi untuk membantu mengetahui tingkat pemanfaatan ruangan dan pola penggunaan ruang kelas.

---

## 🎯 Tujuan Diagram Use Case

- Mengidentifikasi fungsi utama sistem.
- Menjelaskan hak akses masing-masing aktor.
- Menampilkan interaksi antara aktor dengan sistem.
- Menjadi dasar dalam pengembangan fitur aplikasi.
- Membantu proses analisis kebutuhan fungsional.

---

<div align="center">

### 🌐 SMART CLASSROOM DIGITAL TWIN SYSTEM

*SMART CAMPUS | DIGITAL TWIN PROJECT*

**INFORMATIKA TEAM © 2026**

</div>
