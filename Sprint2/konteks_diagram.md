<div align="center">

# 🧩 CONTEXT DIAGRAM
## SMART CLASSROOM DIGITAL TWIN SYSTEM

*Gambaran hubungan sistem dengan aktor eksternal*

</div>

---

## 📌 1. Diagram Konteks

Diagram konteks merupakan gambaran umum dari Smart Classroom Digital Twin System yang menunjukkan hubungan antara sistem dengan entitas eksternal yang berinteraksi di dalamnya. Sistem ini memiliki tiga aktor utama, yaitu Administrator, Dosen, dan Pengelola Fasilitas Kampus.

```mermaid
%%{init: {
  "theme": "base",
  "themeVariables": {
    "background": "#0B1B33",
    "primaryColor": "#F5E8C8",
    "primaryTextColor": "#243047",
    "primaryBorderColor": "#D9B77A",
    "lineColor": "#B7D4ED",
    "secondaryColor": "#DCEAF7",
    "tertiaryColor": "#E8EEF5",
    "fontFamily": "Arial",
    "edgeLabelBackground": "#F5E8C8"
  },
  "flowchart": {
    "htmlLabels": true,
    "curve": "step",
    "nodeSpacing": 65,
    "rankSpacing": 75
  }
}}%%

flowchart TD

    A["🛡️ Administrator"]
    D["👨‍🏫 Dosen"]
    P["🏢 Pengelola Fasilitas Kampus"]

    S(("💻 SMART CLASSROOM<br/>DIGITAL TWIN SYSTEM"))

    A -->|"Data ruang, jadwal, pengguna,<br/>dan konfigurasi sistem"| S
    S -->|"Informasi ruang, jadwal,<br/>dan status sistem"| A

    D -->|"Permintaan informasi<br/>ruang dan jadwal"| S
    S -->|"Informasi ruang tersedia,<br/>jadwal, kapasitas,<br/>dan fasilitas virtual"| D

    P -->|"Permintaan monitoring<br/>dan analisis ruang"| S
    S -->|"Status ruang, simulasi okupansi,<br/>dan analitik pemakaian"| P

    classDef actor fill:#F5E8C8,stroke:#D9B77A,color:#243047,stroke-width:2px;
    classDef system fill:#DCEAF7,stroke:#78A9D4,color:#142A45,stroke-width:4px;

    class A,D,P actor;
    class S system;

    linkStyle default stroke:#B7D4ED,stroke-width:2px,color:#FFFFFF;
```

---

## 📖 2. Penjelasan Diagram Konteks

Smart Classroom Digital Twin System merupakan aplikasi berbasis web yang dirancang untuk membantu pengelolaan dan pemantauan ruang kuliah secara digital. Sistem ini menyediakan informasi mengenai ruang kelas, jadwal kuliah, kapasitas ruangan, fasilitas virtual, simulasi okupansi, serta analitik penggunaan ruang.

Diagram konteks di atas memperlihatkan hubungan antara sistem dengan tiga aktor eksternal yang memiliki kebutuhan dan hak akses berbeda.

### 👥 Aktor yang Terlibat

| Aktor | Penjelasan |
|---|---|
| 🛡️ **Administrator** | Bertanggung jawab mengelola data ruang kelas, jadwal kuliah, pengguna, serta konfigurasi sistem. |
| 👨‍🏫 **Dosen** | Mengakses informasi ruang kelas, jadwal kuliah, kapasitas ruangan, dan fasilitas virtual yang tersedia. |
| 🏢 **Pengelola Fasilitas Kampus** | Melakukan pemantauan kondisi ruang, simulasi okupansi, serta melihat analitik pemanfaatan ruang kelas. |

---

## 🔄 3. Penjelasan Alur Diagram Konteks

### 1️⃣ Administrator ↔ Sistem

Administrator berinteraksi langsung dengan sistem untuk melakukan pengelolaan data utama aplikasi.

**Data yang dikirim ke sistem:**
- Data ruang kelas
- Data jadwal kuliah
- Data pengguna
- Konfigurasi sistem

**Informasi yang diterima:**
- Informasi ruang kelas
- Informasi jadwal
- Status pengelolaan sistem
- Hasil pengelolaan data

Administrator dapat menambahkan, mengubah, dan mengelola data yang diperlukan agar sistem dapat berjalan sesuai kebutuhan kampus.

---

### 2️⃣ Dosen ↔ Sistem

Dosen menggunakan sistem untuk mendapatkan informasi yang berkaitan dengan kegiatan perkuliahan dan ketersediaan ruang.

**Permintaan yang dikirim ke sistem:**
- Permintaan informasi ruang kelas
- Permintaan jadwal kuliah
- Permintaan informasi kapasitas dan fasilitas

**Informasi yang diterima:**
- Ruang kelas yang tersedia
- Jadwal kuliah
- Kapasitas ruangan
- Status fasilitas virtual

Melalui sistem ini, dosen dapat memperoleh informasi ruang dan jadwal kuliah secara lebih mudah tanpa harus melakukan pengecekan secara manual.

---

### 3️⃣ Pengelola Fasilitas Kampus ↔ Sistem

Pengelola Fasilitas Kampus menggunakan sistem untuk memantau dan menganalisis pemanfaatan ruang kelas.

**Permintaan yang dikirim ke sistem:**
- Permintaan monitoring kondisi ruang
- Permintaan informasi okupansi
- Permintaan analisis penggunaan ruang

**Informasi yang diterima:**
- Status kondisi ruang
- Simulasi jumlah pengguna ruangan
- Status ruang kosong atau terisi
- Analitik pemakaian ruang
- Informasi jam sibuk

Informasi tersebut membantu pengelola dalam mengetahui pola pemanfaatan ruang kelas serta mendukung pengambilan keputusan terkait pengelolaan fasilitas kampus.

---

## ⚙️ 4. Alur Kerja Sistem Secara Keseluruhan

1. **Administrator memasukkan data** ruang kelas, jadwal kuliah, pengguna, dan konfigurasi sistem.
2. **Sistem mengolah dan menyimpan data** yang telah dimasukkan untuk digunakan pada fitur-fitur aplikasi.
3. **Dosen mengakses sistem** untuk melihat informasi ruang, jadwal kuliah, kapasitas, dan fasilitas virtual.
4. **Pengelola fasilitas mengakses dashboard** untuk memantau kondisi ruang kelas dan simulasi okupansi.
5. **Sistem menampilkan analitik** berupa tingkat pemanfaatan ruangan, jam sibuk, serta informasi kondisi ruang berdasarkan data simulasi.
6. Seluruh informasi ditampilkan melalui **antarmuka web** yang terintegrasi.

---

## 🎯 5. Tujuan Diagram Konteks

Diagram konteks ini dibuat untuk:

- Mengidentifikasi aktor eksternal yang berinteraksi dengan sistem.
- Menjelaskan hubungan antara pengguna dengan Smart Classroom Digital Twin System.
- Menunjukkan aliran data masuk dan keluar dari sistem.
- Memberikan gambaran awal mengenai batasan dan ruang lingkup sistem.
- Menjadi dasar dalam proses analisis kebutuhan dan perancangan sistem.

---

<div align="center">

### 🌐 SMART CLASSROOM DIGITAL TWIN SYSTEM

*Smart Campus | Digital Twin Project*

**INFORMATIKA TEAM © 2026**

</div>
