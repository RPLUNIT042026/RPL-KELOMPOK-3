<div align="center">
  <img src="../assets/UML/5.jpg" width="100%" alt="Smart Classroom Digital Twin System">
</div>

## 1. Diagram Konteks

Diagram konteks merupakan gambaran umum dari Smart Classroom Digital Twin System yang menunjukkan hubungan antara sistem dengan entitas eksternal yang berinteraksi di dalamnya. Sistem ini memiliki dua aktor utama, yaitu **Administrator** dan **Dosen**.

Sistem dikembangkan sebagai aplikasi web yang mengelola informasi ruang kelas, jadwal perkuliahan, data pengguna, serta fasilitas virtual. Selain itu, sistem menyediakan Digital Twin 2D dan simulasi okupansi berbasis perangkat lunak. Seluruh data diproses dan disimpan melalui database tanpa menggunakan perangkat IoT atau sensor fisik.

```mermaid
flowchart TD
    A["🛡️ Administrator"]
    D["👨‍🏫 Dosen"]

    S(("💻 Smart Classroom<br/>Digital Twin System"))

    A -->|"Data ruang kelas, jadwal kuliah,<br/>data pengguna, fasilitas virtual,<br/>dan parameter simulasi"| S

    S -->|"Informasi ruang kelas, jadwal,<br/>status Digital Twin 2D,<br/>hasil simulasi okupansi,<br/>dan analitik penggunaan ruang"| A

    D -->|"Permintaan informasi<br/>ketersediaan ruang dan jadwal"| S

    S -->|"Informasi ruang tersedia,<br/>jadwal kuliah, kapasitas ruang,<br/>dan status fasilitas virtual<br/>(Read-Only)"| D

    style S fill:#102A56,color:#FFFFFF,stroke:#38BDF8,stroke-width:3px
    style A fill:#123B59,color:#FFFFFF,stroke:#5BC0BE,stroke-width:2px
    style D fill:#123B59,color:#FFFFFF,stroke:#5BC0BE,stroke-width:2px

    linkStyle default stroke:#38BDF8,stroke-width:2px
```

### 1.1 Penjelasan Diagram Konteks

**1. Administrator**

Administrator merupakan aktor yang memiliki hak akses penuh untuk mengelola sistem. Interaksi Administrator dengan sistem meliputi:

- Memasukkan dan mengelola data ruang kelas.
- Mengelola jadwal perkuliahan.
- Mengelola akun pengguna dan hak akses.
- Mengatur informasi fasilitas virtual.
- Menjalankan simulasi okupansi dan kondisi ruangan.
- Melihat Digital Twin 2D dan dashboard analitik.

**2. Dosen**

Dosen merupakan aktor yang memiliki hak akses terbatas atau *Read-Only*. Interaksi Dosen dengan sistem meliputi:

- Melihat informasi ruang kelas.
- Mencari ketersediaan ruang.
- Melihat jadwal perkuliahan.
- Melihat kapasitas ruang kelas.
- Melihat Digital Twin 2D dan informasi fasilitas virtual.

### 1.2 Kesimpulan Diagram Konteks

Berdasarkan diagram konteks, Smart Classroom Digital Twin System merupakan aplikasi web yang berfungsi membantu pengelolaan dan pemantauan ruang kelas secara digital. Administrator bertanggung jawab mengelola data dan menjalankan simulasi, sedangkan Dosen dapat mengakses informasi ruang dan jadwal secara Read-Only.

Seluruh informasi diperoleh dari data yang dikelola melalui aplikasi dan database. Simulasi dilakukan secara virtual tanpa menggunakan sensor fisik maupun perangkat IoT.
