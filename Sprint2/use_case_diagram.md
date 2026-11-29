
<div align="center">

# 🎭 DIAGRAM ALUR SISTEM
## SMART CLASSROOM DIGITAL TWIN SYSTEM

</div>

```mermaid
flowchart TD

    Admin["Administrator"]
    Dosen["Dosen"]
    Pengelola["Pengelola Fasilitas Kampus"]

    subgraph SYS["SMART CLASSROOM DIGITAL TWIN SYSTEM"]

        A["Mengelola Data Ruang Kelas"]
        B["Mengelola Jadwal Kuliah"]
        C["Validasi Bentrok Jadwal"]
        D["Mengelola Data Pengguna"]
        E["Mengatur Konfigurasi Sistem"]

        F["Melihat Digital Twin Ruang"]
        G["Simulasi Okupansi"]
        H["Melihat Fasilitas Virtual"]

        I["Melihat Ruang dan Jadwal Tersedia"]
        J["Memantau Kondisi Ruang"]
        K["Melihat Analitik Pemakaian Ruang"]

        B --> C
        J --> G
        K --> G
    end

    Admin --> A
    Admin --> B
    Admin --> D
    Admin --> E
    Admin --> F
    Admin --> G
    Admin --> H

    Dosen --> I
    Dosen --> F
    Dosen --> H

    Pengelola --> F
    Pengelola --> G
    Pengelola --> J
    Pengelola --> K

    classDef actor fill:#dbeafe,stroke:#2563eb,color:#172554,stroke-width:2px;
    classDef feature fill:#ecfeff,stroke:#0891b2,color:#164e63,stroke-width:1.5px;
    class Admin,Dosen,Pengelola actor;
    class A,B,C,D,E,F,G,H,I,J,K feature;
    style SYS fill:#f0f9ff,stroke:#0284c7,stroke-width:3px,color:#075985
```

---

## 2. Penjelasan Diagram

Diagram alur di atas menggambarkan fungsi-fungsi yang terdapat pada Smart Classroom Digital Twin System serta hubungan antara tiga aktor dengan fitur yang dapat digunakan di dalam sistem.

### 👥 Aktor dan aktivitasnya

| Aktor | Aktivitas |
|---|---|
| 🛡️ Administrator | Mengelola data ruang kelas, jadwal kuliah, data pengguna, konfigurasi sistem, digital twin, simulasi okupansi, dan fasilitas virtual. |
| 👨‍🏫 Dosen | Melihat ruang dan jadwal tersedia, digital twin ruang, serta fasilitas virtual. |
| 🏢 Pengelola Fasilitas Kampus | Melihat digital twin, melakukan simulasi okupansi, memantau kondisi ruang, dan melihat analitik pemakaian ruang. |

## 3. Penjelasan Alur Diagram

### 1. Administrator

Administrator memiliki akses untuk mengelola data utama sistem, meliputi data ruang kelas, jadwal kuliah, pengguna, dan konfigurasi. Administrator juga dapat melihat digital twin ruang, simulasi okupansi, serta fasilitas virtual.

### 2. Dosen

Dosen dapat menggunakan sistem untuk melihat ruang dan jadwal kuliah yang tersedia. Dosen juga dapat melihat digital twin ruang serta informasi fasilitas virtual seperti lampu, AC, dan proyektor.

### 3. Pengelola Fasilitas Kampus

Pengelola fasilitas kampus dapat melihat digital twin ruang, melakukan simulasi okupansi, memantau kondisi ruang, dan melihat analitik pemakaian ruang. Informasi tersebut dapat digunakan untuk mengetahui tingkat pemanfaatan ruang kelas.

### 4. Validasi Bentrok Jadwal

Pada proses pengelolaan jadwal kuliah, sistem melakukan validasi bentrok jadwal untuk memastikan tidak ada jadwal perkuliahan yang menggunakan ruangan yang sama pada waktu yang bersamaan.

### 5. Simulasi Okupansi

Simulasi okupansi digunakan untuk memperkirakan jumlah pengguna ruangan dan menentukan status ruang, seperti kosong atau terisi. Data simulasi ini juga dapat mendukung proses pemantauan kondisi ruang dan analitik pemakaian.

---

## 4. Fungsi yang Terdapat di dalam Sistem

| No. | Fungsi | Keterangan |
|---:|---|---|
| 1 | Mengelola Data Ruang Kelas | Mengelola profil ruang, kapasitas, dan fasilitas |
| 2 | Mengelola Jadwal Kuliah | Mengatur jadwal penggunaan ruang |
| 3 | Validasi Bentrok Jadwal | Memeriksa jadwal yang bertabrakan |
| 4 | Mengelola Data Pengguna | Mengelola akun dan pengguna |
| 5 | Mengatur Konfigurasi Sistem | Mengatur konfigurasi aplikasi |
| 6 | Melihat Digital Twin Ruang | Melihat representasi digital ruang kelas |
| 7 | Simulasi Okupansi | Simulasi jumlah peserta dan status ruang |
| 8 | Melihat Fasilitas Virtual | Melihat status lampu, AC, dan proyektor virtual |
| 9 | Melihat Ruang dan Jadwal Tersedia | Mengetahui ketersediaan ruang dan jadwal |
| 10 | Memantau Kondisi Ruang | Melihat kondisi ruang melalui sistem digital |
| 11 | Melihat Analitik Pemakaian Ruang | Menampilkan analisis tingkat penggunaan ruang |

**Catatan:** Diagram ini merupakan diagram alur pemodelan fungsi sistem, bukan notasi UML Use Case murni. Format ini digunakan agar diagram dapat dirender dengan baik oleh GitHub Mermaid, tetapi isi dan fungsi yang dijelaskan tetap berdasarkan use case proyek kalian.
