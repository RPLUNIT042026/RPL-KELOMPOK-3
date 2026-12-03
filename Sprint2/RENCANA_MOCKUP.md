from pathlib import Path

content = r'''<div align="center">

# RENCANA MOCKUP UI/UX
## SMART CLASSROOM DIGITAL TWIN SYSTEM

*Grayscale wireframe — rancangan antarmuka sebelum penerapan warna dan visual final.*

**INFORMATIKA TEAM · 2026**

</div>

---

## 1. Tujuan dan Ruang Lingkup

Dokumen ini menjadi pedoman pembuatan mockup antarmuka web Smart Classroom Digital Twin System. Mockup dibuat dalam bentuk **grayscale**, sehingga penilaian difokuskan pada struktur halaman, tata letak, navigasi, hierarki informasi, dan alur interaksi.

Rancangan mencakup tujuh halaman:

1. M-01 — Login
2. M-02 — Dashboard Utama
3. M-03 — Digital Twin 2D dan Simulasi Virtual
4. M-04 — Ketersediaan Ruang dan Jadwal Kuliah
5. M-05 — Manajemen Data Ruang
6. M-06 — Manajemen Akun dan Hak Akses
7. M-07 — Analitik Utilisasi Ruang

> Catatan: rancangan halaman dan kode use case di bawah mengikuti blueprint awal. Pastikan kode serta nama UC tetap sama dengan Use Case Diagram final kelompok. Jika diagram final berubah, tabel pemetaan mockup ini juga harus diperbarui.

---

## 2. Standar Tata Letak

Aplikasi menggunakan pola **dashboard shell** untuk halaman setelah login.

| Area | Ukuran acuan | Fungsi |
|---|---:|---|
| Sidebar | 240 px | Navigasi menu sesuai hak akses |
| Top header | 64 px | Nama halaman, role aktif, dan logout |
| Workspace | Fleksibel | Tabel, denah, formulir, dan grafik |
| Konten | Maks. 1440 px | Menjaga lebar konten tetap nyaman dibaca |

### Struktur halaman

```text
┌─────────────────────────────────────────────────────────────────────┐
│ TOP HEADER: Nama Halaman                 Role Pengguna      Logout  │
├──────────────────┬──────────────────────────────────────────────────┤
│                  │                                                  │
│    SIDEBAR       │                 WORKSPACE                         │
│                  │                                                  │
│  Dashboard       │  Judul Halaman                                    │
│  Digital Twin    │  Deskripsi singkat                                │
│  Jadwal Ruang    │                                                  │
│  Data Ruang      │  Kartu / Tabel / Form / Denah / Grafik            │
│  Kelola Akun     │                                                  │
│  Analitik        │                                                  │
│                  │                                                  │
└──────────────────┴──────────────────────────────────────────────────┘
```

---

## 3. Grayscale Design System

Seluruh halaman menggunakan warna netral. Tidak menggunakan warna biru, hijau, merah, gradient, atau aksen warna lain pada tahap wireframe ini.

| Elemen | Nilai warna | Penggunaan |
|---|---|---|
| Background utama | `#F5F5F5` | Latar workspace |
| Surface / Card | `#FFFFFF` | Kartu, tabel, dan panel |
| Sidebar | `#E5E5E5` | Area navigasi |
| Header | `#F0F0F0` | Bilah bagian atas |
| Border | `#D4D4D4` | Garis pemisah dan batas komponen |
| Primary action | `#404040` | Tombol aksi utama |
| Secondary action | `#E5E5E5` | Tombol aksi sekunder |
| Teks utama | `#171717` | Judul dan isi utama |
| Teks sekunder | `#737373` | Deskripsi dan metadata |
| Disabled | `#A3A3A3` | Komponen nonaktif |

### Aturan visual

- Gunakan latar putih atau abu-abu muda.
- Gunakan teks hitam atau abu-abu tua agar mudah dibaca.
- Gunakan garis tepi tipis untuk membedakan kartu dan panel.
- Gunakan variasi abu-abu, label teks, dan ikon sederhana untuk membedakan status.
- Jangan mengandalkan warna saja untuk menunjukkan status. Sertakan label seperti **Kosong**, **Terisi**, dan **Peringatan**.
- Gunakan satu keluarga font, misalnya Inter atau Roboto.
- Gunakan radius sudut dan jarak antarkomponen secara konsisten.
- Hindari bayangan tebal, gradient, ilustrasi dekoratif, dan animasi pada tahap ini.

---

## 4. Aktor dan Hak Akses (RBAC)

Blueprint awal membedakan tiga role: Administrator, Dosen, dan Pengelola Fasilitas.

**Administrator dan Pengelola Fasilitas belum digabung** pada rancangan ini karena hak akses yang tercantum berbeda. Administrator mengelola data ruang dan akun, sedangkan Pengelola Fasilitas berfokus pada pemantauan, simulasi, dan analitik. Keduanya hanya dapat digabung apabila kebutuhan sistem dan Use Case Diagram final menetapkan tanggung jawab serta hak akses yang sama.

### Matriks hak akses berdasarkan rancangan awal

| Halaman | Administrator | Dosen | Pengelola Fasilitas |
|---|---|---|---|
| M-01 Login | Masuk | Masuk | Masuk |
| M-02 Dashboard | Ringkasan penuh | Ringkasan ruang dan jadwal | Ringkasan ruang dan okupansi |
| M-03 Digital Twin | Pantau dan simulasi | Pantau saja | Pantau dan simulasi |
| M-04 Jadwal Ruang | Lihat dan kelola | Lihat dan filter | Belum ditentukan |
| M-05 Data Ruang | Kelola data | Tidak tersedia | Tidak tersedia |
| M-06 Akun dan Hak Akses | Kelola akun dan role | Tidak tersedia | Tidak tersedia |
| M-07 Analitik | Lihat analitik | Tidak tersedia | Lihat analitik |

> Hak akses untuk Pengelola Fasilitas pada M-04 belum dijelaskan dalam blueprint awal. Tetapkan berdasarkan keputusan kelompok dan Use Case Diagram final sebelum implementasi.

---

## 5. Rancangan Wireframe Setiap Halaman

Wireframe berikut menggunakan simbol kotak dan teks untuk menggambarkan posisi elemen. Saat dipindahkan ke Figma, gunakan palet grayscale pada bagian 3.

### M-01 — Halaman Login (`UC-01`)

**Tujuan:** Memungkinkan pengguna masuk ke sistem menggunakan username/email dan password.

```text
┌──────────────────────────────────────────────────────────────┐
│                                                              │
│              SMART CLASSROOM DIGITAL TWIN                    │
│                                                              │
│                 Masuk ke akun Anda                            │
│          Silakan masukkan informasi akun                     │
│                                                              │
│          Username / Email                                    │
│          ┌──────────────────────────────────────┐             │
│          │ Masukkan username atau email        │             │
│          └──────────────────────────────────────┘             │
│                                                              │
│          Password                                            │
│          ┌──────────────────────────────────────┐             │
│          │ Masukkan password             [Lihat]│             │
│          └──────────────────────────────────────┘             │
│                                                              │
│          [ Pesan kesalahan jika login gagal ]                │
│                                                              │
│          ┌──────────────────────────────────────┐             │
│          │                 MASUK                │             │
│          └──────────────────────────────────────┘             │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

**Komponen:** Nama sistem, input username/email, input password, kontrol tampilkan password, pesan validasi, dan tombol Masuk.

**Catatan interaksi:** Tombol Masuk menjalankan validasi. Jika data salah, tampilkan pesan kesalahan di bawah kolom input. Jika berhasil, arahkan pengguna ke dashboard sesuai role.

---

### M-02 — Dashboard Utama

**Tujuan:** Menampilkan ringkasan kondisi ruang, jadwal yang sedang berlangsung, dan notifikasi sistem.

```text
┌────────────────────────────────────────────────────────────────────────┐
│ SMART CLASSROOM                         Dashboard       [Role] [Keluar] │
├───────────────────┬────────────────────────────────────────────────────┤
│ NAVIGASI          │ DASHBOARD                                           │
│                   │ Ringkasan kondisi ruang dan aktivitas hari ini      │
│ > Dashboard       │                                                    │
│   Digital Twin    │ ┌────────────┐ ┌────────────┐ ┌────────────┐        │
│   Jadwal Ruang    │ │ Total      │ │ Ruang      │ │ Ruang      │        │
│   Data Ruang      │ │ Ruang      │ │ Kosong     │ │ Terisi     │        │
│   Kelola Akun     │ │    12      │ │     4      │ │     8      │        │
│   Analitik        │ └────────────┘ └────────────┘ └────────────┘        │
│                   │                                                    │
│                   │ JADWAL BERLANGSUNG                                 │
│                   │ ┌───────────────────────────────────────────────┐  │
│                   │ │ Ruang │ Mata Kuliah       │ Waktu     │ Status│  │
│                   │ ├───────┼───────────────────┼───────────┼───────┤  │
│                   │ │ R-101 │ Pemrograman Web   │ 08-10     │ Aktif │  │
│                   │ │ R-102 │ Basis Data        │ 08-10     │ Aktif │  │
│                   │ └───────────────────────────────────────────────┘  │
│                   │                                                    │
│                   │ NOTIFIKASI                                         │
│                   │ [!] R-103: Okupansi simulasi melebihi kapasitas    │
└───────────────────┴────────────────────────────────────────────────────┘
```

**Komponen:** Sidebar, header, kartu ringkasan, tabel jadwal, dan daftar notifikasi.

**Catatan interaksi:** Isi dashboard menyesuaikan role pengguna. Menu atau tindakan yang tidak diizinkan tidak ditampilkan.

---

### M-03 — Digital Twin 2D dan Simulasi Virtual (`UC-06`, `UC-07`)

**Tujuan:** Menampilkan denah ruang dalam bentuk 2D beserta status ruang dan perangkat virtual. Panel simulasi ditampilkan sesuai hak akses pengguna.

```text
┌────────────────────────────────────────────────────────────────────────────┐
│ SMART CLASSROOM                         Digital Twin       [Role] [Keluar] │
├───────────────────┬──────────────────────────────────┬─────────────────────┤
│ NAVIGASI          │ DENAH DIGITAL TWIN 2D             │ DETAIL / SIMULASI   │
│                   │                                  │                     │
│   Dashboard       │ ┌────────────────┐ ┌────────────┐ │ Ruang: R-103        │
│ > Digital Twin    │ │ R-101          │ │ R-102      │ │ Status: Peringatan │
│   Jadwal Ruang    │ │ Terisi         │ │ Kosong     │ │                     │
│   Data Ruang      │ │ 32 / 40 kursi  │ │ 0 / 35     │ │ Jumlah peserta     │
│   Kelola Akun     │ │ AC: Aktif      │ │ AC: Mati   │ │ [ 45 ]             │
│   Analitik        │ └────────────────┘ └────────────┘ │                     │
│                   │                                  │ Suhu virtual       │
│                   │ ┌────────────────┐ ┌────────────┐ │ [ 29 ] °C          │
│                   │ │ R-103          │ │ R-104      │ │                     │
│                   │ │ Peringatan     │ │ Kosong     │ │ Cahaya virtual     │
│                   │ │ 45 / 40 kursi  │ │ 0 / 30     │ │ [ 350 ] Lux        │
│                   │ └────────────────┘ └────────────┘ │                     │
│                   │                                  │ Perangkat virtual  │
│                   │                                  │ Lampu       [ON]   │
│                   │                                  │ AC          [ON]   │
│                   │                                  │ Proyektor   [ON]   │
│                   │                                  │ [Jalankan Simulasi]│
└───────────────────┴──────────────────────────────────┴─────────────────────┘
```

**Komponen:** Denah ruang berbentuk kartu, kode ruang, status, kapasitas, informasi perangkat, dan panel simulasi.

**Catatan interaksi:**
- Pengguna memilih kartu ruang untuk melihat detailnya.
- Administrator dan Pengelola Fasilitas dapat menggunakan panel simulasi sesuai hak akses yang ditetapkan.
- Dosen hanya melihat informasi (read-only).
- Kondisi melebihi kapasitas ditampilkan dengan label **Peringatan**, bukan hanya dibedakan melalui warna.

---

### M-04 — Ketersediaan Ruang dan Jadwal Kuliah (`UC-03`, `UC-05`, `UC-09`)

**Tujuan:** Membantu pengguna melihat ketersediaan ruang berdasarkan tanggal, waktu, dan kapasitas. Administrator dapat mengelola jadwal sesuai hak akses.

```text
┌────────────────────────────────────────────────────────────────────────┐
│ SMART CLASSROOM                         Jadwal Ruang       [Role] [Keluar]│
├───────────────────┬────────────────────────────────────────────────────┤
│ NAVIGASI          │ KETERSEDIAAN RUANG DAN JADWAL                       │
│                   │                                                    │
│   Dashboard       │ Tanggal       Jam              Minimal kapasitas    │
│   Digital Twin    │ [29/11/2026]  [08:00-10:00]    [30]                 │
│ > Jadwal Ruang    │                                  [Cari] [Reset]    │
│   Data Ruang      │                                                    │
│   Kelola Akun     │ [+ Tambah Jadwal] (khusus role berwenang)          │
│   Analitik        │                                                    │
│                   │ ┌────────────────────────────────────────────────┐ │
│                   │ │ Ruang │ Mata Kuliah      │ Dosen │ Waktu │Status│ │
│                   │ ├───────┼──────────────────┼───────┼───────┼─────┤ │
│                   │ │ R-101 │ Pemrograman Web  │ Budi  │08-10  │Terjadwal│
│                   │ │ R-102 │ -                │ -     │08-10  │Kosong│ │
│                   │ │ R-104 │ -                │ -     │08-10  │Kosong│ │
│                   │ └────────────────────────────────────────────────┘ │
│                   │                                                    │
│                   │ FORM TAMBAH / UBAH JADWAL (jika diizinkan)         │
│                   │ Ruang [Pilih ruang]  Dosen [Pilih dosen]           │
│                   │ Tanggal [Pilih tanggal]  Waktu [Mulai - Selesai]   │
│                   │ [Pesan konflik jadwal jika ditemukan]              │
│                   │                           [Batal] [Simpan Jadwal]  │
└───────────────────┴────────────────────────────────────────────────────┘
```

**Komponen:** Filter tanggal, waktu, kapasitas, tombol cari/reset, tabel jadwal, dan form pengelolaan jadwal.

**Catatan interaksi:** Jika terjadi bentrok jadwal (`UC-09`), sistem menampilkan pesan konflik dan mencegah penyimpanan jadwal yang tidak valid. Tombol tambah/ubah hanya muncul bagi role yang memiliki izin.

---

### M-05 — Manajemen Data Ruang (`UC-02`)

**Tujuan:** Memungkinkan Administrator melihat, menambah, mengubah, dan menghapus data ruang kelas.

```text
┌────────────────────────────────────────────────────────────────────────┐
│ SMART CLASSROOM                         Data Ruang        [Admin] [Keluar]│
├───────────────────┬────────────────────────────────────────────────────┤
│ NAVIGASI          │ MANAJEMEN DATA RUANG                               │
│                   │ Kelola informasi ruang kelas dan fasilitasnya       │
│   Dashboard       │                                                    │
│   Digital Twin    │ [Cari kode ruang atau lokasi...]  [+ Tambah Ruang] │
│   Jadwal Ruang    │                                                    │
│ > Data Ruang      │ ┌────────────────────────────────────────────────┐ │
│   Kelola Akun     │ │ Kode  │ Lokasi │ Kapasitas │ Fasilitas │ Aksi   │ │
│   Analitik        │ ├───────┼────────┼───────────┼───────────┼────────┤ │
│                   │ │ R-101 │ Lt. 1  │ 40 kursi  │ AC, Lampu │ Edit Hapus│
│                   │ │ R-102 │ Lt. 1  │ 35 kursi  │ AC        │ Edit Hapus│
│                   │ └────────────────────────────────────────────────┘ │
│                   │                                                    │
│                   │ FORM TAMBAH / EDIT RUANG                           │
│                   │ Kode ruang     [________________________]          │
│                   │ Lokasi         [________________________]          │
│                   │ Kapasitas      [________________________]          │
│                   │ Fasilitas      [Pilih fasilitas_________]          │
│                   │                             [Batal] [Simpan]       │
└───────────────────┴────────────────────────────────────────────────────┘
```

**Komponen:** Pencarian, tabel data ruang, tombol tambah, aksi edit/hapus, dan form data ruang.

**Catatan interaksi:** Halaman ini hanya tersedia untuk Administrator sesuai matriks hak akses pada blueprint awal. Tampilkan konfirmasi sebelum menghapus data.

---

### M-06 — Manajemen Akun dan Hak Akses (`UC-04`)

**Tujuan:** Memungkinkan Administrator mengelola akun pengguna dan menetapkan role.

```text
┌────────────────────────────────────────────────────────────────────────┐
│ SMART CLASSROOM                         Kelola Akun       [Admin] [Keluar]│
├───────────────────┬────────────────────────────────────────────────────┤
│ NAVIGASI          │ MANAJEMEN AKUN DAN HAK AKSES                       │
│                   │ Kelola akun dan role pengguna                      │
│   Dashboard       │                                                    │
│   Digital Twin    │ [Cari nama atau email...]             [+ Buat Akun]│
│   Jadwal Ruang    │                                                    │
│   Data Ruang      │ ┌────────────────────────────────────────────────┐ │
│ > Kelola Akun     │ │ Nama       │ Email          │ Role      │ Aksi  │ │
│   Analitik        │ ├────────────┼────────────────┼───────────┼───────┤ │
│                   │ │ Siti Rahma │ siti@kampus    │ Pengelola │ Edit  │ │
│                   │ │ Budi       │ budi@kampus    │ Dosen     │ Edit  │ │
│                   │ └────────────────────────────────────────────────┘ │
│                   │                                                    │
│                   │ FORM AKUN                                         │
│                   │ Nama          [________________________]          │
│                   │ Email         [________________________]          │
│                   │ Password      [________________________]          │
│                   │ Role          [Administrator / Dosen / Pengelola] │
│                   │                             [Batal] [Simpan]       │
└───────────────────┴────────────────────────────────────────────────────┘
```

**Komponen:** Pencarian akun, tabel pengguna, tombol buat akun, form akun, dan pilihan role.

**Catatan interaksi:** Hanya Administrator yang dapat mengelola akun dan hak akses. Batasi pilihan role sesuai aturan sistem.

---

### M-07 — Dashboard Analitik Utilisasi (`UC-08`)

**Tujuan:** Menyajikan informasi pemanfaatan ruang berdasarkan data jadwal dan simulasi.

```text
┌────────────────────────────────────────────────────────────────────────┐
│ SMART CLASSROOM                         Analitik         [Role] [Keluar]│
├───────────────────┬────────────────────────────────────────────────────┤
│ NAVIGASI          │ ANALITIK UTILISASI RUANG                           │
│                   │                                                    │
│   Dashboard       │ Periode: [Bulan ini             v]                 │
│   Digital Twin    │                                                    │
│   Jadwal Ruang    │ ┌────────────────┐ ┌────────────────┐ ┌───────────┐│
│   Data Ruang      │ │ Rata-rata      │ │ Jam sibuk      │ │ Total     ││
│   Kelola Akun     │ │ utilisasi      │ │                │ │ ruang     ││
│ > Analitik        │ │     76%        │ │ 10:00-12:00    │ │    12     ││
│                   │ └────────────────┘ └────────────────┘ └───────────┘│
│                   │                                                    │
│                   │ ┌────────────────────────┐ ┌─────────────────────┐│
│                   │ │ GRAFIK JAM SIBUK       │ │ KETERISIAN RUANG    ││
│                   │ │                        │ │                     ││
│                   │ │ 100% ┤       ▇          │ │ R-101 ▰▰▰▰▰▰▰ 85% ││
│                   │ │  75% ┤   ▇   ▇   ▇      │ │ R-102 ▰▰▰▰▰    62% ││
│                   │ │  50% ┤ ▇ ▇   ▇   ▇      │ │ R-103 ▰▰▰▰▰▰▰ 92% ││
│                   │ │  25% ┤ ▇ ▇ ▇ ▇   ▇      │ │ R-104 ▰▰▰      40% ││
│                   │ │      └────────────      │ │                     ││
│                   │ │       08 10 12 14 16    │ │ [Unduh Laporan]     ││
│                   │ └────────────────────────┘ └─────────────────────┘│
└───────────────────┴────────────────────────────────────────────────────┘
```

**Komponen:** Filter periode, kartu metrik, grafik jam sibuk, ringkasan keterisian ruang, dan tombol unduh laporan.

**Catatan interaksi:** Grafik dan angka harus berasal dari data sistem. Tampilan grafik menggunakan satu warna abu-abu dengan label yang jelas. Halaman tersedia untuk Administrator dan Pengelola Fasilitas sesuai blueprint awal.

---

## 6. Aturan Interaksi dan State Antarmuka

| Kondisi | Perilaku antarmuka | Halaman |
|---|---|---|
| Read-only (Dosen) | Tombol tambah, edit, hapus, dan kontrol simulasi tidak ditampilkan atau dinonaktifkan. | M-03, M-04 |
| Konflik jadwal (`UC-09`) | Tampilkan pesan konflik dan tahan penyimpanan sampai jadwal diperbaiki. | M-04 |
| Anomali simulasi (`UC-07`) | Tampilkan label Peringatan pada ruang dan notifikasi di dashboard. | M-02, M-03 |
| Data kosong | Tampilkan pesan bahwa data tidak tersedia dan sediakan tindakan reset filter jika relevan. | M-04, M-07 |
| Loading | Tampilkan indikator proses sederhana agar pengguna mengetahui data sedang dimuat. | Semua halaman |
| Konfirmasi hapus | Tampilkan dialog konfirmasi sebelum data dihapus. | M-05, M-06 |

---

## 7. Pemetaan Mockup terhadap Use Case

Pemetaan berikut mempertahankan kode UC dari blueprint awal. Cocokkan kembali dengan Use Case Diagram final sebelum dokumen diserahkan.

| Kode Mockup | Nama Halaman | Use Case terkait |
|---|---|---|
| M-01 | Login | `UC-01` |
| M-02 | Dashboard Utama | Ringkasan `UC-05`, `UC-06`, `UC-08` |
| M-03 | Digital Twin 2D dan Simulasi Virtual | `UC-06`, `UC-07` |
| M-04 | Ketersediaan Ruang dan Jadwal Kuliah | `UC-03`, `UC-05`, `UC-09` |
| M-05 | Manajemen Data Ruang | `UC-02` |
| M-06 | Manajemen Akun dan Hak Akses | `UC-04` |
| M-07 | Analitik Utilisasi Ruang | `UC-08` |

---

## 8. Checklist Sebelum Mockup Dikumpulkan

- [ ] Semua halaman menggunakan palet grayscale.
- [ ] Tidak ada warna final atau gradient.
- [ ] Sidebar dan header konsisten pada seluruh halaman setelah login.
- [ ] Setiap halaman memiliki judul dan tujuan yang jelas.
- [ ] Tombol hanya ditampilkan sesuai hak akses aktor.
- [ ] Status ruang menggunakan teks/label, bukan warna saja.
- [ ] Form memiliki label yang jelas.
- [ ] Tabel memiliki judul kolom yang mudah dipahami.
- [ ] Setiap mockup sesuai dengan Use Case Diagram final.
- [ ] Hak akses Administrator, Dosen, dan Pengelola Fasilitas sudah disepakati.

---

<div align="center">

**SMART CLASSROOM DIGITAL TWIN SYSTEM**

*INFORMATIKA TEAM · 2026*

</div>
'''
path = Path("/mnt/data/RENCANA_MOCKUP_GRAYSCALE.md")
path.write_text(content, encoding="utf-8")
print(f"File dibuat: {path} ({len(content.splitlines())} baris)")
