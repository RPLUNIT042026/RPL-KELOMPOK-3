<div align="center">
  <img src="../assets/UML/5.jpg" width="100%" alt="Smart Classroom Digital Twin System">
</div>

# Diagram Konteks — Smart Classroom Digital Twin System

---

## 1. Diagram Konteks

Diagram konteks merupakan gambaran umum dari Smart Classroom Digital Twin System yang menunjukkan hubungan antara sistem dengan entitas eksternal yang berinteraksi di dalamnya. Sistem ini memiliki dua aktor utama, yaitu **Administrator** dan **Dosen**.

Pada tingkat abstraksi ini, keseluruhan proses internal sistem direpresentasikan sebagai satu entitas tunggal yang mengelola pertukaran data operasional maupun visualisasi virtual secara terpusat.

```mermaid
flowchart TD
    A["🛡️ Administrator"]
    D["👨‍🏫 Dosen"]

    S(("💻 Smart Classroom<br/>Digital Twin System"))

    A -->|"Data ruang, jadwal, pengguna,<br/>konfigurasi, & permintaan simulasi/analitik"| S
    S -->|"Informasi ruang, jadwal, status Digital Twin,<br/>hasil simulasi okupansi, & analitik pemakaian"| A

    D -->|"Permintaan informasi<br/>ruang dan jadwal"| S
    S -->|"Informasi ruang tersedia,<br/>jadwal, kapasitas,<br/>dan status fasilitas virtual (Read-Only)"| D

    style S fill:#164E83,color:#FFFFFF,stroke:#38BDF8,stroke-width:3px
    style A fill:#10172A,color:#FFFFFF,stroke:#5BC0BE
    style D fill:#10172A,color:#FFFFFF,stroke:#5BC0BE
```

---

## 2. Deskripsi Entitas Eksternal

| No. | Entitas Eksternal | Hak Akses | Deskripsi Peran |
|:---:|:---|:---:|:---|
| 1 | 🛡️ **Administrator** | Full Access | Bertanggung jawab dalam pengelolaan master data ruang, jadwal perkuliahan, akun pengguna, konfigurasi sistem, serta menjalankan simulasi okupansi dan analitik pemakaian. |
| 2 | 👨‍🏫 **Dosen** | Read-Only | Pengguna yang mengakses informasi ketersediaan ruang, jadwal kuliah, kapasitas kelas, serta memantau kondisi fasilitas secara virtual tanpa hak ubah data. |