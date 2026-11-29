<div align="center">
  <img src="../assets/UML/4.jpg" width="100%" alt="Smart Classroom Digital Twin System">
</div>

*Gambaran tahapan pengembangan sistem dari perencanaan sampai pemeliharaan.*

</div>

---

## 📊 1. Diagram Development

Development Diagram menunjukkan tahapan pengembangan Smart Classroom Digital Twin System beserta keluaran (artefak) yang dihasilkan pada setiap tahap.

Sistem dikembangkan sebagai aplikasi web tanpa perangkat keras IoT fisik, sehingga sensor dan okupansi dibuat melalui simulasi perangkat lunak.

```mermaid
flowchart TD
    T1["① PERENCANAAN<br/>Tujuan, ruang lingkup,<br/>dan tim proyek"]
    T2["② ANALISIS KEBUTUHAN<br/>Aktor, kebutuhan fungsional,<br/>dan hak akses"]
    T3["③ PERANCANGAN<br/>Rancangan sistem,<br/>alur, dan antarmuka"]
    T4["④ IMPLEMENTASI<br/>Frontend, backend,<br/>dan database"]
    T5["⑤ PENGUJIAN<br/>Uji fungsi, validasi,<br/>dan hak akses"]
    T6["⑥ DEPLOYMENT<br/>Peluncuran ke server<br/>dan akses pengguna"]
    T7["⑦ PEMELIHARAAN<br/>Perbaikan dan<br/>pengembangan lanjutan"]

    T1 --> T2 --> T3 --> T4 --> T5 --> T6 --> T7

    O1(["📄 Proposal dan<br/>Jadwal Proyek"])
    O2(["📄 Context Diagram dan<br/>Use Case Diagram"])
    O3(["📄 System Flowchart,<br/>Sequence Diagram,<br/>Deployment Diagram"])
    O4(["📄 Kode Aplikasi Web<br/>dan Database"])
    O5(["📄 Hasil Pengujian<br/>dan Laporan Perbaikan"])
    O6(["📄 Sistem Aktif<br/>dan Panduan Pengguna"])
    O7(["📄 Catatan Perbaikan<br/>dan Versi Baru"])

    T1 -.-> O1
    T2 -.-> O2
    T3 -.-> O3
    T4 -.-> O4
    T5 -.-> O5
    T6 -.-> O6
    T7 -.-> O7

    T5 -->|"Perlu perbaikan"| T4
    T7 -->|"Kebutuhan baru"| T2

    classDef planning fill:#102A56,color:#FFFFFF,stroke:#38BDF8,stroke-width:2px
    classDef analysis fill:#123B59,color:#FFFFFF,stroke:#22D3EE,stroke-width:2px
    classDef design fill:#164E63,color:#FFFFFF,stroke:#2DD4BF,stroke-width:2px
    classDef implementation fill:#115E59,color:#FFFFFF,stroke:#5EEAD4,stroke-width:2px
    classDef testing fill:#164E63,color:#FFFFFF,stroke:#38BDF8,stroke-width:2px
    classDef deployment fill:#123B59,color:#FFFFFF,stroke:#22D3EE,stroke-width:2px
    classDef maintenance fill:#102A56,color:#FFFFFF,stroke:#38BDF8,stroke-width:2px
    classDef output fill:#071A33,color:#BAE6FD,stroke:#38BDF8,stroke-width:1.5px

    class T1 planning
    class T2 analysis
    class T3 design
    class T4 implementation
    class T5 testing
    class T6 deployment
    class T7 maintenance
    class O1,O2,O3,O4,O5,O6,O7 output

    linkStyle default stroke:#38BDF8,stroke-width:2px
```

---

##  2. Penjelasan Development Diagram

Pengembangan Smart Classroom Digital Twin System dilakukan secara bertahap. Setiap tahap menghasilkan artefak yang menjadi masukan bagi tahap berikutnya, dan ada jalur umpan balik bila ditemukan kesalahan atau kebutuhan baru.

###  Tahapan Pengembangan

| Tahap | Kegiatan | Keluaran |
|---|---|---|
|  **1. Perencanaan** | Menentukan tujuan sistem, ruang lingkup, anggota tim, dan jadwal proyek. | Proposal dan jadwal proyek |
|  **2. Analisis Kebutuhan** | Mengidentifikasi aktor (Administrator, Dosen, Pengelola Fasilitas Kampus), kebutuhan fungsional, dan hak akses (RBAC). | Context Diagram dan Use Case Diagram |
|  **3. Perancangan** | Merancang alur sistem, urutan interaksi antar komponen, penempatan komponen, dan tampilan antarmuka. | System Flowchart, Sequence Diagram, Deployment Diagram |
|  **4. Implementasi** | Membuat frontend, backend API, dan database sesuai rancangan. | Kode aplikasi web dan database |
|  **5. Pengujian** | Menguji fitur, validasi input, pengecekan bentrok jadwal, dan pembatasan hak akses. | Hasil uji dan laporan perbaikan |
|  **6. Deployment** | Meluncurkan sistem ke server agar bisa diakses lewat browser. | Sistem aktif dan panduan pengguna |
|  **7. Pemeliharaan** | Memperbaiki masalah setelah sistem dipakai dan menambah fitur baru. | Catatan perbaikan dan versi baru |

###  Jalur Umpan Balik

| Dari | Ke | Penjelasan |
|---|---|---|
| Pengujian | Implementasi | Bila ada kesalahan, kode diperbaiki lalu diuji ulang. |
| Pemeliharaan | Analisis Kebutuhan | Kebutuhan baru dianalisis kembali sebelum dikembangkan. |

###  Keterkaitan dengan Fitur Sistem

| Fitur | Use Case | Dibangun pada Tahap |
|---|---|---|
| Login dan RBAC | UC-01 | Implementasi, diuji pada Pengujian |
| Kelola Ruang | UC-02 | Implementasi |
| Kelola Jadwal | UC-03 | Implementasi |
| Cek Ruang dan Jadwal | UC-05 | Implementasi |
| Digital Twin 2D | UC-06 | Implementasi |
| Simulasi Okupansi | UC-07 | Implementasi |
| Analitik Utilisasi | UC-08 | Implementasi |
| Validasi Bentrok Otomatis | UC-09 | Implementasi, diuji pada Pengujian |

---

##   3. Penjelasan Alur Development Diagram

### 1️ Perencanaan dan Analisis Kebutuhan

Tim menentukan tujuan dan ruang lingkup sistem, lalu mengidentifikasi siapa saja yang memakai sistem dan apa yang dibutuhkan masing-masing.

**Yang dihasilkan:**
- Proposal dan jadwal proyek
- Context Diagram
- Use Case Diagram

---

### 2️ Perancangan

Kebutuhan yang sudah dianalisis diubah menjadi rancangan sistem.

**Yang dihasilkan:**
- System Flowchart (alur sesi: login, fitur, logout)
- Sequence Diagram (urutan interaksi aktor, frontend, backend, database)
- Deployment Diagram (penempatan komponen di perangkat dan server)

---

### 3️ Implementasi dan Pengujian

Rancangan diwujudkan menjadi aplikasi web, lalu diuji sebelum diluncurkan.

**Yang diuji:**
- Fitur utama (kelola ruang, kelola jadwal, simulasi, analitik)
- Validasi input (kode ruang unik, kapasitas lebih dari 0)
- Deteksi bentrok jadwal
- Pembatasan hak akses tiap role

Bila ada kesalahan, pengembangan kembali ke tahap Implementasi untuk perbaikan.

---

### 4️ Deployment dan Pemeliharaan

Sistem diluncurkan ke server sehingga bisa diakses pengguna lewat browser. Setelah itu tim memperbaiki masalah yang muncul dan menganalisis kebutuhan baru bila ada.

---

##  4. Alur Kerja Pengembangan Secara Keseluruhan

1. **Tim merencanakan proyek** dan menentukan ruang lingkup sistem.
2. **Tim menganalisis kebutuhan** tiga aktor dan hak akses masing-masing.
3. **Tim merancang sistem** dalam bentuk flowchart, sequence diagram, dan deployment diagram.
4. **Tim membangun aplikasi** meliputi frontend, backend, dan database.
5. **Tim menguji sistem** dan memperbaiki kesalahan yang ditemukan.
6. **Tim meluncurkan sistem** ke server dan menyiapkan panduan pengguna.
7. **Tim memelihara sistem** dan mengembangkan fitur baru bila diperlukan.

---

##  5. Tujuan Development Diagram

Development diagram ini dibuat untuk:

- Menunjukkan tahapan pengembangan Smart Classroom Digital Twin System secara berurutan.
- Menjelaskan keluaran yang dihasilkan di setiap tahap.
- Memperlihatkan hubungan antara diagram analisis dan perancangan dengan tahap implementasi.
- Menggambarkan jalur perbaikan dan pengembangan lanjutan.
- Menjadi pedoman kerja tim selama proses pengembangan.

---

<div align="center">

###  SMART CLASSROOM DIGITAL TWIN SYSTEM

*Smart Campus | Digital Twin Project*

**INFORMATIKA TEAM © 2026**

</div>
