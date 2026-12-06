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

Tabel berikut merangkum peran dan pertukaran data setiap entitas eksternal terhadap sistem.

| Entitas | Peran | Data Masuk ke Sistem | Data Keluar dari Sistem | Hak Akses |
|---|---|---|---|---|
| **Administrator** | Mengelola data master, mengonfigurasi sistem, serta memantau dan menganalisis Digital Twin | Data ruang, jadwal, pengguna, konfigurasi, dan permintaan simulasi/analitik | Informasi ruang, jadwal, status Digital Twin, hasil simulasi okupansi, dan analitik pemakaian | Penuh (*create, read, update, delete*) |
| **Dosen** | Pengguna yang memanfaatkan informasi ruang dan jadwal untuk keperluan perkuliahan | Permintaan informasi ruang dan jadwal | Informasi ruang tersedia, jadwal, kapasitas, dan status fasilitas virtual | Hanya baca (*read-only*) |

---

## 3. Penjelasan Aliran Data

### 3.1 Administrator → Sistem

Administrator mengirimkan data dan perintah yang menjadi dasar kerja sistem:

- **Data ruang**: identitas ruang, kapasitas, lokasi, dan daftar fasilitas.
- **Data jadwal**: jadwal pemakaian ruang oleh mata kuliah atau kegiatan lain.
- **Data pengguna**: akun beserta peran (Administrator atau Dosen).
- **Konfigurasi**: pengaturan sistem, seperti parameter tampilan model virtual dan aturan penjadwalan.
- **Permintaan simulasi/analitik**: perintah untuk menjalankan simulasi okupansi atau menampilkan analitik pemakaian ruang.

### 3.2 Sistem → Administrator

Sistem mengembalikan informasi yang mendukung pengelolaan dan pengambilan keputusan:

- **Informasi ruang dan jadwal**: data terkini yang telah tersimpan.
- **Status Digital Twin**: kondisi representasi virtual ruang kelas, yaitu apakah model sinkron dengan data ruang dan jadwal yang berlaku.
- **Hasil simulasi okupansi**: estimasi tingkat keterisian ruang berdasarkan jadwal dan kapasitas, untuk melihat ruang yang kurang atau berlebih digunakan.
- **Analitik pemakaian**: ringkasan pemanfaatan ruang dalam periode tertentu, misalnya frekuensi dan durasi penggunaan.

### 3.3 Dosen → Sistem

Dosen mengirimkan **permintaan informasi ruang dan jadwal**, misalnya pencarian ruang yang tersedia pada hari dan jam tertentu atau pengecekan jadwal ruang tertentu.

### 3.4 Sistem → Dosen

Sistem menyajikan **informasi ruang tersedia, jadwal, kapasitas, dan status fasilitas virtual**. Seluruh informasi bersifat *read-only*, sehingga Dosen dapat melihat, tetapi tidak dapat mengubah data ruang, jadwal, maupun konfigurasi sistem.

---

## 4. Batasan Sistem

Agar cakupan sistem jelas, berikut batasan yang berlaku pada diagram konteks ini:

- **Sumber data bersifat manual.** Seluruh data ruang, jadwal, dan pengguna dimasukkan oleh Administrator. Sistem tidak menerima data otomatis dari sensor IoT maupun dari sistem akademik eksternal, sehingga keduanya tidak muncul sebagai entitas pada diagram.
- **Digital Twin sebagai representasi virtual.** Model virtual merefleksikan data yang tersimpan di sistem, bukan kondisi fisik ruang secara *real-time*.
- **Dosen tidak mengelola data.** Perubahan data hanya dapat dilakukan oleh Administrator.
- **Hanya dua entitas eksternal.** Pihak lain, seperti mahasiswa, tidak berinteraksi langsung dengan sistem.

---

## 5. Keterkaitan dengan Diagram Berikutnya

Proses internal yang pada diagram ini direpresentasikan sebagai satu entitas dirinci lebih lanjut pada **DFD Level 1**, yang memecah sistem menjadi proses-proses utama beserta penyimpanan datanya.
