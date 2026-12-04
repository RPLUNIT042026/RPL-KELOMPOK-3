<div align="center">
  <img src="../assets/UML/4.jpg" width="100%" alt="Smart Classroom Digital Twin System">
</div>

# Development Diagram — Smart Classroom Digital Twin System

Development Diagram menggambarkan alur tahapan pengembangan (*Software Development Life Cycle*) beserta artefak yang dihasilkan. Sistem dibangun sebagai aplikasi web **Digital Twin 2D** berbasis simulasi perangkat lunak tanpa perangkat keras IoT fisik.

---

## 1. Diagram Development

```mermaid
flowchart TD
    T1["① PERENCANAAN<br/>Ruang lingkup Smart Classroom<br/>Digital Twin (tanpa IoT fisik)"]
    T2["② ANALISIS KEBUTUHAN<br/>Aktor (Admin & Dosen), RBAC,<br/>serta 9 Use Case (UC-01 s.d. UC-09)"]
    T3["③ PERANCANGAN<br/>Alur 4 fase, validasi UC-09,<br/>skema DB & UI Digital Twin 2D"]
    T4["④ IMPLEMENTASI<br/>Web Frontend, Backend & Engine<br/>(RBAC, Simulasi, Analitik) & DB"]
    T5["⑤ PENGUJIAN<br/>Uji RBAC (Admin vs Read-Only),<br/>konflik jadwal, simulasi & analitik"]
    T6["⑥ DEPLOYMENT<br/>Peluncuran aplikasi web ke server<br/>untuk Administrator & Dosen"]
    T7["⑦ PEMELIHARAAN<br/>Perbaikan berkala & pengembangan<br/>fitur ruang/jadwal lanjutan"]

    T1 --> T2 --> T3 --> T4 --> T5 --> T6 --> T7

    O1(["📄 Proposal & Jadwal Proyek"])
    O2(["📄 Context Diagram &<br/>Use Case Diagram"])
    O3(["📄 Activity Diagram, Sequence<br/>Diagram & Mockup UI 2D"])
    O4(["📄 Aplikasi Web Digital Twin 2D,<br/>Backend API & Database"])
    O5(["📄 Laporan Pengujian RBAC,<br/>Validasi & Simulasi"])
    O6(["📄 Sistem Aktif &<br/>Panduan Pengguna"])
    O7(["📄 Catatan Perbaikan &<br/>Pembaruan Sistem"])

    T1 -.-> O1
    T2 -.-> O2
    T3 -.-> O3
    T4 -.-> O4
    T5 -.-> O5
    T6 -.-> O6
    T7 -.-> O7

    T5 -->|"Perlu perbaikan"| T4
    T7 -->|"Kebutuhan baru"| T2

    classDef stagePrimary fill:#0F172A,color:#FFFFFF,stroke:#38BDF8,stroke-width:2px
    classDef stageSecondary fill:#1E3A8A,color:#FFFFFF,stroke:#60A5FA,stroke-width:2px
    classDef artifact fill:#EFF6FF,color:#1E3A8A,stroke:#3B82F6,stroke-width:1.5px

    class T1,T3,T5,T7 stagePrimary
    class T2,T4,T6 stageSecondary
    class O1,O2,O3,O4,O5,O6,O7 artifact

    linkStyle default stroke:#2563EB,stroke-width:2px
```

---

## 2. Rincian Tahapan & Keterkaitan Dokumen Sistem

| Tahap | Fokus Pengembangan | Keterkaitan dengan Dokumen Sistem | Artefak Output |
|:---|:---|:---|:---|
| **① Perencanaan** | Penentuan tujuan, batasan tanpa IoT fisik, dan jadwal pengerjaan tim. | Menetapkan konsep *Smart Classroom Digital Twin 2D* berbasis web. | Proposal & Jadwal Proyek |
| **② Analisis Kebutuhan** | Identifikasi aktor (**Administrator** & **Dosen**), hak akses (*Full Access* vs *Read-Only*), dan kebutuhan fitur. | Menghasilkan **Diagram Konteks** dan **9 Use Case (`UC-01` s.d. `UC-09`)**. | Context Diagram & Use Case Diagram |
| **③ Perancangan** | Desain alur proses, interaksi komponen, struktur tabel database, dan tata letak denah 2D. | Menghasilkan **Sequence Diagram Terpadu (4 Fase)** termasuk mekanisme `<<include>> UC-09`. | Activity Diagram, Sequence Diagram & Mockup UI 2D |
| **④ Implementasi** | Pembangunan **Web Frontend**, **Backend & Engine** (JWT RBAC, validasi jadwal, simulasi okupansi/sensor, analitik), dan **Database**. | Merealisasikan seluruh komponen dan *lifeline* pada Sequence Diagram. | Aplikasi Web, Backend API & Database |
| **⑤ Pengujian** | Pengujian autentikasi JWT, pembatasan *Read-Only* Dosen, deteksi bentrok (`UC-09`), simulasi (`UC-07`), dan analitik (`UC-08`). | Memastikan seluruh skenario pada `UC-01` s.d. `UC-09` berjalan sesuai spesifikasi. | Laporan Pengujian & Perbaikan |
| **⑥ Deployment** | Publikasi aplikasi web ke server agar siap diakses oleh Administrator dan Dosen. | Menyediakan layanan operasional sesuai alur pada Diagram Konteks. | Sistem Aktif & Panduan Pengguna |
| **⑦ Pemeliharaan** | Pemantauan performa, perbaikan *bug*, serta penyesuaian data ruang, jadwal, atau fitur baru. | Menjadi dasar iterasi kembali ke tahap analisis jika ada kebutuhan baru. | Catatan Perbaikan & Versi Baru |

---

<div align="center">

**SMART CLASSROOM DIGITAL TWIN SYSTEM** · *INFORMATIKA TEAM © 2026*

</div>
