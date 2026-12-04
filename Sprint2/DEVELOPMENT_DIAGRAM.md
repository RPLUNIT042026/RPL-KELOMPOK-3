<div align="center">
  <img src="../assets/UML/4.jpg" width="100%" alt="Smart Classroom Digital Twin System">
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
    O3(["📄 Activity Diagram,<br/>Sequence Diagram,<br/>Mockup UI/UX"])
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
