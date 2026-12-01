<div align="center">
  <img src="../assets/UML/1.jpg" width="100%" alt="Smart Classroom Digital Twin System">
</div>

---

## 1. Activity Diagram Smart Classroom Digital Twin System

<div align="center">
  <img src="../assets/UML/activity-diagram-smart-classroom%20(1).svg"
       width="100%"
       alt="Activity Diagram Smart Classroom Digital Twin System">
</div>

---

## 2. Keterangan Simbol Activity Diagram

Keterangan simbol digunakan untuk menjelaskan bentuk dan fungsi setiap simbol yang terdapat pada Activity Diagram Smart Classroom Digital Twin System.

| No. | Simbol | Nama Simbol | Keterangan |
|:---:|:---:|---|---|
| 1 | ● | **Initial Node** | Menandai awal aktivitas atau proses sistem. |
| 2 | ◉ | **Final Node** | Menandai akhir aktivitas atau proses sistem. |
| 3 | ▯▯▯▯ | **Swimlane** | Membagi aktivitas ke dalam kolom berdasarkan aktor atau komponen sistem yang bertanggung jawab. |
| 4 | ▢ | **Action** | Menunjukkan kegiatan atau proses yang dilakukan oleh aktor atau sistem. |
| 5 | ◇ | **Decision** | Menunjukkan percabangan alur berdasarkan kondisi (*guard*) tertentu, misalnya `[Ya]` atau `[Tidak]`. |
| 6 | ━ | **Fork / Join** | Fork memecah alur menjadi aktivitas paralel, sedangkan Join menyatukan kembali aktivitas paralel tersebut. |
| 7 | ➝ | **Control Flow** | Menunjukkan arah perpindahan dari satu aktivitas ke aktivitas berikutnya. |

---

## 3. Aktor yang Terlibat

Aktor dan komponen yang terlibat dalam Smart Classroom Digital Twin System ditampilkan sebagai empat *swimlane* pada diagram. Masing-masing memiliki peran dalam menjalankan aktivitas monitoring, pengolahan data, dan pengendalian perangkat IoT.

| No. | Ikon | Swimlane | Keterangan |
|:---:|:---:|---|---|
| 1 | 👨‍💼👨‍🏫 | **Admin / Dosen** | Membuka aplikasi, melakukan login, mengakses dashboard, memilih aktivitas dan ruang kelas, melihat visualisasi Digital Twin, memeriksa notifikasi, melakukan tindakan perbaikan, mengontrol perangkat, serta melakukan logout. |
| 2 | ⚙️ | **Sistem Smart Classroom** | Memvalidasi akun, menampilkan dashboard, meminta dan memproses data sensor, memperbarui model Digital Twin, menampilkan kondisi ruang kelas, mengirim notifikasi peringatan, memproses perintah perangkat, serta memperbarui status perangkat. |
| 3 | 🌡️ | **Sensor IoT** | Membaca suhu, kelembapan, dan intensitas cahaya, serta mengirimkan data sensor ke sistem. |
| 4 | 🔌 | **Perangkat IoT** | Menerima perintah dari sistem, menjalankan perintah perangkat kelas, dan mengirimkan status perangkat. |

---

## 4. Penjelasan Alur Aktivitas Sistem

### A. Login Sistem

1. Aktivitas dimulai dari *initial node* pada swimlane Admin / Dosen.
2. Admin / Dosen membuka aplikasi Smart Classroom.
3. Admin / Dosen memasukkan username dan password.
4. Sistem memvalidasi akun.
5. Pada *decision* **Akun valid?**:
   - `[Tidak]` → Sistem menampilkan pesan kesalahan, lalu alur kembali ke aktivitas memasukkan username dan password.
   - `[Ya]` → Sistem menampilkan Dashboard.
6. Admin / Dosen membuka Dashboard.
7. Pada *decision* **Memilih aktivitas**:
   - `[Monitoring]` → lanjut ke alur Monitoring Ruang Kelas.
   - `[Keluar]` → lanjut ke alur Logout.

### B. Monitoring Ruang Kelas

1. Admin / Dosen memilih ruang kelas yang ingin dipantau.
2. Sistem meminta data sensor IoT.
3. Alur dipecah oleh *fork* sehingga Sensor IoT menjalankan dua aktivitas secara paralel:
   - Membaca suhu dan kelembapan.
   - Membaca intensitas cahaya.
4. Kedua aktivitas disatukan kembali oleh *join*, kemudian Sensor IoT mengirim data sensor.
5. Sistem menerima dan memproses data sensor.
6. Sistem memperbarui model Digital Twin.
7. Sistem menampilkan kondisi ruang kelas.
8. Admin / Dosen melihat visualisasi Digital Twin.

### C. Deteksi Kondisi Ruangan

1. Setelah visualisasi ditampilkan, alur menuju *decision* **Kondisi normal?**.
2. Jika `[Tidak]`:
   - Sistem mengirim notifikasi peringatan.
   - Admin / Dosen memeriksa notifikasi.
   - Admin / Dosen melakukan tindakan perbaikan.
   - Alur kembali ke aktivitas Sistem meminta data sensor IoT untuk memeriksa ulang kondisi ruangan.
3. Jika `[Ya]`, alur lanjut ke Pengendalian Perangkat IoT.

### D. Pengendalian Perangkat IoT

1. Pada *decision* **Ingin mengontrol perangkat?**:
   - `[Tidak]` → lanjut ke alur Logout.
   - `[Ya]` → Admin / Dosen memilih perangkat kelas.
2. Sistem memproses perintah perangkat.
3. Perangkat IoT menerima perintah sistem.
4. Perangkat IoT menjalankan perintah perangkat.
5. Perangkat IoT mengirim status perangkat.
6. Sistem memperbarui status perangkat.
7. Alur kembali ke aktivitas Sistem memperbarui model Digital Twin, kemudian kondisi ruang kelas ditampilkan dan dievaluasi kembali.

### E. Logout

1. Admin / Dosen melakukan Logout, baik dari pilihan `[Keluar]` pada menu aktivitas maupun dari pilihan `[Tidak]` pada kontrol perangkat.
2. Alur berakhir pada *final node*.

---

<div align="center">

###  SMART CLASSROOM DIGITAL TWIN SYSTEM

*Smart Campus | Digital Twin Project*

**INFORMATIKA TEAM © 2026**

</div>
