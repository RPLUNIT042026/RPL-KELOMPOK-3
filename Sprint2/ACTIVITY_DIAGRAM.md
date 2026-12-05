<div align="center">
  <img src="../assets/UML/1.jpg" width="100%" alt="Smart Classroom Digital Twin System">
</div>

# Activity Diagram — Smart Classroom Digital Twin System

---

## 1. Activity Diagram Sistem

<div align="center">
  <img src="../assets/UML/activity-diagram-admin-dosen.jpg" width="100%" alt="Activity Diagram Smart Classroom Digital Twin System">
</div>

---

## 2. Keterangan Simbol

| No. | Simbol | Nama Simbol | Keterangan |
|:---:|:---:|---|---|
| 1 | ● | **Initial Node** | Menandai titik awal aktivitas sistem. |
| 2 | ◉ | **Final Node** | Menandai titik akhir aktivitas sistem. |
| 3 | ▯▯▯ | **Swimlane** | Kolom yang membagi aktivitas sesuai pelaku. Nama pelaku ada di bagian atas kolom. |
| 4 | ▢ | **Action** | Kegiatan atau proses yang dilakukan oleh aktor atau sistem. |
| 5 | ◇ (kuning) | **Decision** | Percabangan alur berdasarkan kondisi tertentu. |
| 6 | ◇ (putih) | **Merge** | Titik penggabungan beberapa alur menjadi satu alur. |
| 7 | `[Ya]` | **Guard** | Kondisi yang harus terpenuhi agar alur pada cabang tersebut berjalan. |
| 8 | ➝ | **Control Flow** | Arah perpindahan dari satu aktivitas ke aktivitas berikutnya. |

---

## 3. Pelaku pada Activity Diagram

| No. | Swimlane | Hak Akses | Peran dalam Alur |
|:---:|:---|:---:|:---|
| 1 | 🛡️ **Administrator** | Full Access | Login, memilih aktivitas, mengelola ruang, akun, dan jadwal, memantau Digital Twin 2D, menjalankan simulasi, melihat analitik, dan logout. |
| 2 | ⚙️ **Sistem Smart Classroom** | Otomatis | Memverifikasi akun (JWT dan RBAC), memvalidasi konflik jadwal, menyimpan data ke database, memproses simulasi dan analitik, serta mengambil data ruang dan denah 2D. |
| 3 | 👨‍🏫 **Dosen** | Read-Only | Login, membuka ketersediaan ruang dan denah 2D, melihat tampilan *read-only*, dan logout. |

---

## 4. Penjelasan Alur Aktivitas Sistem

### A. Login (UC-01)

1. Aktivitas dimulai dari *initial node*.
2. Pada decision **Peran pengguna?**, alur menuju Administrator `[Administrator]` atau Dosen `[Dosen]`.
3. Pengguna melakukan **Login Aplikasi**.
4. Sistem **memverifikasi akun, JWT, dan RBAC**.
5. Pada decision **Valid?**:
   - `[Tidak]` → alur kembali ke awal (pemilihan peran) untuk login ulang.
   - `[Ya (Admin)]` → Administrator menuju pilihan aktivitas.
   - `[Ya (Dosen)]` → Dosen menuju ketersediaan ruang dan denah 2D.

### B. Alur Administrator

Setelah login valid, Administrator memilih salah satu pada decision **Pilih Aktivitas**:

**1. Ruang / Akun (UC-02, UC-04)**
1. Administrator mengelola data ruang dan akun pengguna.
2. Sistem menyimpan atau memperbarui data di database.
3. Alur menuju Logout.

**2. Jadwal (UC-03 dan UC-09)**
1. Administrator mengelola jadwal kuliah.
2. Sistem memvalidasi konflik jadwal secara otomatis (UC-09).
3. Pada decision **Bentrok?**:
   - `[Ya]` → alur kembali ke aktivitas Kelola Jadwal Kuliah agar jadwal diperbaiki.
   - `[Tidak]` → sistem menyimpan atau memperbarui data di database, lalu menuju Logout.

**3. Simulasi / Analitik (UC-05 sampai UC-08)**
1. Administrator memantau Digital Twin 2D, menjalankan simulasi, dan melihat analitik.
2. Sistem memproses simulasi virtual atau analitik, dan memperbarui denah 2D.
3. Alur menuju Logout.

**4. Keluar**
1. Administrator langsung menuju Logout.

### C. Alur Dosen (Read-Only)

1. Dosen membuka **Ketersediaan Ruang dan Denah 2D** (UC-05, UC-06).
2. Sistem mengambil data ruang, jadwal, dan denah 2D dari database.
3. Dosen melihat tampilan *read-only*, lalu logout.
4. Dosen tidak memiliki akses mengelola data maupun menjalankan simulasi.

### D. Logout dan Selesai

1. Administrator keluar melalui aktivitas **Logout**. Alur ini menerima tiga masukan, yaitu dari Keluar, dari penyimpanan data, dan dari proses simulasi atau analitik, yang digabungkan oleh *merge*.
2. Dosen logout setelah selesai melihat tampilan *read-only*.
3. Kedua alur bertemu di *final node* dan proses selesai.

---

## 5. Pemetaan Aktivitas terhadap Use Case

| **Aktivitas pada Diagram** | **Use Case** | **Pelaku** |
|:---|:---:|:---|
| Login Aplikasi, Verifikasi Akun, JWT & RBAC | `UC-01` | Administrator, Dosen, Sistem |
| Kelola Ruang & Akun | `UC-02`, `UC-04` | Administrator |
| Kelola Jadwal Kuliah | `UC-03` | Administrator |
| Validasi Konflik Jadwal | `UC-09` | Sistem |
| Pantau 2D, Simulasi & Analitik | `UC-05` sampai `UC-08` | Administrator |
| Buka Ketersediaan Ruang & Denah 2D | `UC-05`, `UC-06` | Dosen |

---

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Kalam&weight=700&size=28&duration=3500&pause=1000&color=E5399B&center=true&vCenter=true&width=850&height=60&letterSpacing=2px&lines=SMART+CLASSROOM+DIGITAL+TWIN+SYSTEM" alt="SMART CLASSROOM DIGITAL TWIN SYSTEM" />

<img src="https://readme-typing-svg.demolab.com?font=Patrick+Hand&size=18&duration=3000&pause=1200&color=F5A623&center=true&vCenter=true&width=850&height=35&lines=Smart+Campus+%7C+Digital+Twin+Project" alt="Smart Campus | Digital Twin Project" />

<img src="https://readme-typing-svg.demolab.com?font=Kalam&weight=700&size=16&duration=3000&pause=1500&color=2B3A8C&center=true&vCenter=true&width=850&height=35&lines=INFORMATIKA+TEAM+%C2%A9+2026" alt="INFORMATIKA TEAM © 2026" />

</div>
