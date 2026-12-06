
<div align="center">
  <img src="../assets/UML/4.jpg" width="100%" alt="Smart Classroom Digital Twin System">
</div>

---

## 📊 1. Diagram Development

Development Diagram menunjukkan tahapan pengembangan Smart Classroom Digital Twin System beserta keluaran (artefak) yang dihasilkan pada setiap tahap.

Sistem dikembangkan sebagai **aplikasi web berbasis Digital Twin 2D tanpa menggunakan perangkat IoT**. Informasi ruang kelas, jadwal kuliah, kapasitas, dan fasilitas virtual dikelola melalui aplikasi dan database. Sistem juga menyediakan simulasi okupansi serta kondisi ruangan secara virtual untuk membantu Administrator memantau penggunaan ruang kelas.

### 1.1 Tahapan Pengembangan Sistem

```mermaid
flowchart TD
    T1["① PERENCANAAN<br/>Tujuan, ruang lingkup,<br/>tim, dan jadwal proyek"]
    T2["② ANALISIS KEBUTUHAN<br/>Aktor, kebutuhan fungsional,<br/>hak akses, dan kebutuhan data"]
    T3["③ PERANCANGAN<br/>Rancangan sistem, alur,<br/>antarmuka, dan arsitektur web"]
    T4["④ IMPLEMENTASI<br/>Frontend, backend,<br/>dan database"]
    T5["⑤ INTEGRASI SISTEM<br/>Integrasi frontend, backend,<br/>database, dan modul simulasi"]
    T6["⑥ PENGUJIAN<br/>Uji fungsi, hak akses,<br/>validasi jadwal, dan simulasi"]
    T7["⑦ DEPLOYMENT<br/>Peluncuran aplikasi web<br/>ke server"]
    T8["⑧ PEMELIHARAAN<br/>Perbaikan, pembaruan,<br/>dan pengembangan fitur"]

    T1 --> T2 --> T3 --> T4 --> T5 --> T6 --> T7 --> T8

    O1(["📄 Proposal, Jadwal Proyek,<br/>dan Ruang Lingkup Sistem"])
    O2(["📄 Context Diagram dan<br/>Use Case Diagram"])
    O3(["📄 Activity Diagram, Sequence Diagram,<br/>Mockup UI/UX, Arsitektur Sistem"])
    O4(["📄 Kode Aplikasi Web<br/>dan Database"])
    O5(["📄 Sistem Terintegrasi<br/>dan Modul Simulasi"])
    O6(["📄 Hasil Pengujian<br/>dan Laporan Perbaikan"])
    O7(["📄 Sistem Web Aktif<br/>dan Panduan Pengguna"])
    O8(["📄 Catatan Perbaikan<br/>dan Versi Baru"])

    T1 -.-> O1
    T2 -.-> O2
    T3 -.-> O3
    T4 -.-> O4
    T5 -.-> O5
    T6 -.-> O6
    T7 -.-> O7
    T8 -.-> O8

    T6 -->|"Integrasi sistem bermasalah"| T5
    T6 -->|"Aplikasi perlu perbaikan"| T4
    T8 -->|"Kebutuhan baru"| T2

    classDef planning fill:#102A56,color:#FFFFFF,stroke:#38BDF8,stroke-width:2px
    classDef analysis fill:#123B59,color:#FFFFFF,stroke:#22D3EE,stroke-width:2px
    classDef design fill:#164E63,color:#FFFFFF,stroke:#2DD4BF,stroke-width:2px
    classDef implementation fill:#115E59,color:#FFFFFF,stroke:#5EEAD4,stroke-width:2px
    classDef integration fill:#7C2D12,color:#FFFFFF,stroke:#FDBA74,stroke-width:2.5px
    classDef testing fill:#164E63,color:#FFFFFF,stroke:#38BDF8,stroke-width:2px
    classDef deployment fill:#123B59,color:#FFFFFF,stroke:#22D3EE,stroke-width:2px
    classDef maintenance fill:#102A56,color:#FFFFFF,stroke:#38BDF8,stroke-width:2px
    classDef output fill:#071A33,color:#BAE6FD,stroke:#38BDF8,stroke-width:1.5px

    class T1 planning
    class T2 analysis
    class T3 design
    class T4 implementation
    class T5 integration
    class T6 testing
    class T7 deployment
    class T8 maintenance
    class O1,O2,O3,O4,O5,O6,O7,O8 output

    linkStyle default stroke:#38BDF8,stroke-width:2px
```

### 1.2 Hubungan Komponen Sistem

```mermaid
flowchart LR
    subgraph US["👥 PENGGUNA"]
        direction TB
        AD["🛡️ Administrator"]
        DS["👨‍🏫 Dosen"]
    end

    subgraph WEB["🖥️ APLIKASI SMART CLASSROOM"]
        direction TB
        UI["Web Frontend<br/>Digital Twin 2D dan Dashboard"]
        API["Backend API dan RBAC"]
    end

    subgraph PROCESS["⚙️ PENGELOLAAN DAN PENGOLAHAN DATA"]
        direction TB
        ENG["Simulation Engine<br/>Simulasi Okupansi dan Kondisi Ruangan"]
        VAL["Validation Engine<br/>Validasi Konflik Jadwal"]
        ANA["Analytics Engine<br/>Analitik Utilisasi Ruangan"]
    end

    DB[("🗄️ DATABASE<br/>Data Ruang, Jadwal,<br/>Pengguna, dan Simulasi")]

    AD -->|"Mengelola data dan menjalankan simulasi"| UI
    DS -->|"Melihat ruang dan jadwal"| UI

    UI <-->|"Permintaan dan tampilan data"| API

    API <-->|"Data simulasi"| ENG
    API <-->|"Validasi jadwal"| VAL
    API <-->|"Pengolahan analitik"| ANA

    API <-->|"Menyimpan dan mengambil data"| DB
    ENG <-->|"Data simulasi"| DB
    VAL <-->|"Data jadwal"| DB
    ANA <-->|"Data penggunaan ruang"| DB

    classDef user fill:#164E63,color:#FFFFFF,stroke:#2DD4BF,stroke-width:2px
    classDef web fill:#102A56,color:#FFFFFF,stroke:#38BDF8,stroke-width:2px
    classDef process fill:#115E59,color:#FFFFFF,stroke:#5EEAD4,stroke-width:2px
    classDef database fill:#071A33,color:#BAE6FD,stroke:#38BDF8,stroke-width:2px

    class AD,DS user
    class UI,API web
    class ENG,VAL,ANA process
    class DB database

    style US fill:#062B33,stroke:#2DD4BF,stroke-width:2px,color:#FFFFFF
    style WEB fill:#071A33,stroke:#38BDF8,stroke-width:2px,color:#FFFFFF
    style PROCESS fill:#102A36,stroke:#5EEAD4,stroke-width:2px,color:#FFFFFF

    linkStyle default stroke:#38BDF8,stroke-width:2px
```

---

## 🧭 2. Penjelasan Tahapan Pengembangan

| **NO.** | **TAHAP** | **KEGIATAN** | **KELUARAN (ARTEFAK)** | **PERAN SISTEM** |
|:---:|:---|:---|:---|:---|
| ① | **Perencanaan** | Menentukan tujuan, ruang lingkup, anggota tim, dan jadwal proyek. | Proposal, jadwal proyek, ruang lingkup sistem | Menentukan fitur dan kebutuhan aplikasi Smart Classroom. |
| ② | **Analisis Kebutuhan** | Menentukan aktor (Administrator dan Dosen), kebutuhan fungsional, dan hak akses. | Context Diagram, Use Case Diagram | Menentukan kebutuhan data ruang, jadwal, pengguna, dan fasilitas virtual. |
| ③ | **Perancangan** | Merancang alur sistem, interaksi antar komponen, dan tampilan antarmuka. | Activity Diagram, Sequence Diagram, Mockup UI/UX, rancangan arsitektur sistem | Merancang hubungan frontend, backend, database, dan modul pengolahan data. |
| ④ | **Implementasi** | Membangun frontend, backend (API dan RBAC), serta database. | Kode aplikasi web dan database | Mengembangkan fitur pengelolaan ruang, jadwal, pengguna, dan Digital Twin 2D. |
| ⑤ | **Integrasi Sistem** | Menghubungkan frontend, backend, database, dan modul simulasi. | Sistem terintegrasi dan modul simulasi | Memastikan seluruh komponen aplikasi dapat saling berkomunikasi dan bertukar data. |
| ⑥ | **Pengujian** | Menguji fungsi sistem, hak akses, validasi jadwal, dan hasil simulasi. | Hasil pengujian dan laporan perbaikan | Memastikan fitur berjalan sesuai kebutuhan dan hasil pengolahan data sesuai. |
| ⑦ | **Deployment** | Meluncurkan aplikasi web ke server agar dapat digunakan pengguna. | Sistem web aktif dan panduan pengguna | Menyediakan aplikasi yang dapat diakses Administrator dan Dosen. |
| ⑧ | **Pemeliharaan** | Memperbaiki masalah, memperbarui sistem, dan mengembangkan fitur lanjutan. | Catatan perbaikan dan versi baru | Menjaga kestabilan aplikasi dan menyesuaikan sistem dengan kebutuhan baru. |

### Alur Perulangan

- **Integrasi sistem bermasalah:** jika pengujian menemukan masalah pada hubungan frontend, backend, database, atau modul simulasi, alur kembali ke tahap **⑤ Integrasi Sistem**.
- **Aplikasi perlu perbaikan:** jika ditemukan kesalahan pada kode atau fitur aplikasi, alur kembali ke tahap **④ Implementasi**.
- **Kebutuhan baru:** jika selama pemeliharaan ditemukan kebutuhan tambahan, alur kembali ke tahap **② Analisis Kebutuhan**.

---

## ⚙️ 3. Komponen Utama Sistem

| **KOMPONEN** | **FUNGSI** |
|:---|:---|
| 🛡️ **Administrator** | Mengelola data ruang kelas, jadwal kuliah, akun pengguna, menjalankan simulasi, dan melihat analitik penggunaan ruang. |
| 👨‍🏫 **Dosen** | Melihat ketersediaan ruang, jadwal kuliah, dan tampilan Digital Twin 2D secara *read-only*. |
| 🖥️ **Web Frontend** | Menampilkan antarmuka aplikasi, Digital Twin 2D, informasi ruang, dan dashboard. |
| ⚙️ **Backend API dan RBAC** | Memproses permintaan pengguna, mengatur autentikasi, dan membatasi akses berdasarkan role. |
| 🧪 **Simulation Engine** | Menjalankan simulasi okupansi dan kondisi ruangan berdasarkan data serta parameter yang dimasukkan ke sistem. |
| 🔍 **Validation Engine** | Memeriksa bentrok jadwal berdasarkan ruang, dosen, hari, dan waktu. |
| 📊 **Analytics Engine** | Mengolah data jadwal dan simulasi untuk menghasilkan informasi utilisasi ruang kelas. |
| 🗄️ **Database** | Menyimpan data pengguna, ruang kelas, jadwal, fasilitas virtual, dan hasil simulasi. |

---

## 🔄 4. Alur Pengolahan Data Sistem

### A. Pemantauan Kondisi Ruang (Database → Digital Twin)

1. Administrator mengelola data ruang kelas dan fasilitas virtual melalui aplikasi web.
2. Sistem menyimpan informasi ruang dan fasilitas ke dalam database.
3. Simulation Engine dapat mengolah parameter simulasi yang dimasukkan Administrator.
4. Backend mengambil data ruang dan hasil simulasi dari database.
5. Backend mengirimkan informasi terbaru ke Web Frontend.
6. Digital Twin 2D menampilkan denah, status ruangan, dan kondisi fasilitas virtual.
7. Administrator dapat mengelola informasi tersebut, sedangkan Dosen hanya dapat melihatnya secara *read-only*.

### B. Simulasi Okupansi Ruangan

1. Administrator membuka fitur simulasi okupansi.
2. Administrator memilih ruang kelas dan memasukkan jumlah mahasiswa atau parameter simulasi.
3. Frontend mengirimkan data simulasi ke Backend API.
4. Backend meneruskan data ke Simulation Engine.
5. Simulation Engine menghitung persentase okupansi dan membandingkannya dengan kapasitas ruangan.
6. Hasil simulasi disimpan ke dalam database.
7. Sistem menampilkan hasil simulasi pada halaman aplikasi dan Digital Twin 2D.

### C. Pengolahan Analitik Penggunaan Ruang

1. Administrator membuka dashboard analitik.
2. Backend mengambil data jadwal kuliah dan hasil simulasi dari database.
3. Analytics Engine mengolah data penggunaan ruang kelas.
4. Sistem menghitung tingkat penggunaan ruang, okupansi, dan jam tersibuk.
5. Hasil pengolahan dikirimkan ke Web Frontend.
6. Dashboard menampilkan hasil analitik dalam bentuk grafik dan statistik.

---

<div align="center">

### SMART CLASSROOM DIGITAL TWIN SYSTEM

*Smart Campus | Digital Twin Project*

**INFORMATIKA TEAM © 2026**

</div>
