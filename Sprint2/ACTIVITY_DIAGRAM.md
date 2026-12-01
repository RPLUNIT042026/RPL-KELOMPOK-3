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
| 1 | 🟢 `((Mulai))` | **Start State** | Menandai awal aktivitas atau proses sistem. |
| 2 | 🔴 `(((Selesai)))` | **End State** | Menandai akhir aktivitas atau proses sistem. |
| 3 | 🟦 `Subgraph` | **Swimlane** | Membagi aktivitas berdasarkan aktor atau komponen sistem. |
| 4 | ▭ `[Aktivitas]` | **Activity** | Menunjukkan kegiatan atau proses yang dilakukan. |
| 5 | ◆ `{Kondisi?}` | **Decision** | Menunjukkan percabangan alur berdasarkan kondisi tertentu. |
| 6 | ➡️ `A --> B` | **Transition** | Menunjukkan arah perpindahan dari satu aktivitas ke aktivitas lainnya. |

---

## 3. Aktor yang Terlibat

Aktor dan komponen yang terlibat dalam Smart Classroom Digital Twin System memiliki peran masing-masing dalam menjalankan aktivitas monitoring, pengolahan data, dan pengendalian perangkat IoT.

| No. | Ikon | Aktor | Keterangan |
|:---:|:---:|---|---|
| 1 | 👨‍💼 | **Admin** | Mengelola sistem, memantau ruang kelas, mengakses dashboard, serta mengontrol perangkat IoT. |
| 2 | 👨‍🏫 | **Dosen** | Mengakses dashboard, melihat visualisasi Digital Twin, memantau kondisi ruang kelas, dan mengontrol perangkat sesuai kebutuhan. |
| 3 | ⚙️ | **Sistem Smart Classroom** | Memvalidasi login, mengolah data sensor, memperbarui model Digital Twin, menampilkan kondisi ruangan, serta memproses perintah perangkat. |
| 4 | 🌡️ | **Sensor IoT** | Mengukur suhu, kelembapan, dan intensitas cahaya serta mengirimkan data ke sistem. |
| 5 | 🔌 | **Perangkat IoT** | Menerima perintah dari sistem, menjalankan kontrol perangkat kelas, dan mengirimkan status perangkat. |

---

## 4. Penjelasan Alur Aktivitas Sistem

###  A. Login Sistem

1. Admin atau Dosen membuka aplikasi Smart Classroom.
2. Pengguna memasukkan username dan password.
3. Sistem melakukan validasi akun.
4. Jika akun tidak valid, sistem menampilkan pesan kesalahan dan pengguna diminta memasukkan kembali akun.
5. Jika akun valid, sistem menampilkan Dashboard.

###  B. Monitoring Ruang Kelas

1. Pengguna memilih aktivitas monitoring.
2. Pengguna memilih ruang kelas yang ingin dipantau.
3. Sistem meminta data dari sensor IoT.
4. Sensor membaca suhu, kelembapan, dan intensitas cahaya.
5. Sensor mengirimkan data ke sistem.
6. Sistem menerima dan memproses data sensor.
7. Sistem memperbarui model Digital Twin.
8. Dashboard menampilkan visualisasi kondisi ruang kelas.

###  C. Deteksi Kondisi Ruangan

1. Sistem melakukan evaluasi terhadap kondisi ruangan.
2. Jika kondisi tidak normal, sistem mengirimkan notifikasi peringatan.
3. Pengguna memeriksa notifikasi.
4. Pengguna melakukan tindakan perbaikan.
5. Sistem kembali melakukan monitoring untuk memeriksa kondisi ruangan.

###  D. Pengendalian Perangkat IoT

1. Jika kondisi ruangan normal, pengguna dapat memilih untuk mengontrol perangkat.
2. Pengguna memilih perangkat kelas yang ingin dikendalikan.
3. Sistem memproses perintah perangkat.
4. Perangkat IoT menerima dan menjalankan perintah.
5. Perangkat mengirimkan status terbaru kepada sistem.
6. Sistem memperbarui status perangkat dan model Digital Twin.

###  E. Logout

1. Pengguna memilih menu Logout atau aktivitas Keluar.
2. Sistem mengakhiri aktivitas pengguna.
3. Proses selesai.

---

<div align="center">

###  SMART CLASSROOM DIGITAL TWIN SYSTEM

*Smart Campus | Digital Twin Project*

**INFORMATIKA TEAM © 2026**

</div>
