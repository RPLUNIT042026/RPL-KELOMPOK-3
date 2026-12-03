from pathlib import Path

content = r'''<div align="center">

# SMART CLASSROOM DIGITAL TWIN SYSTEM
### Rencana Mockup UI/UX — Grayscale

**INFORMATIKA TEAM · 2026**

</div>

---

## 1. Struktur Aplikasi

Aplikasi menggunakan layout dashboard dengan tiga bagian utama:

| Bagian | Ukuran | Isi |
|---|---:|---|
| Sidebar | 240 px | Menu navigasi |
| Header | 64 px | Judul halaman, role, logout |
| Workspace | Fleksibel | Konten halaman |

```text
┌───────────────────────────────────────────────────────────────┐
│ SMART CLASSROOM                         Role        Logout    │
├─────────────────┬─────────────────────────────────────────────┤
│                 │                                             │
│  Dashboard      │  JUDUL HALAMAN                               │
│  Digital Twin   │                                             │
│  Jadwal Ruang   │  Konten: kartu, tabel, form, denah, grafik  │
│  Data Ruang     │                                             │
│  Kelola Akun    │                                             │
│  Analitik       │                                             │
│                 │                                             │
└─────────────────┴─────────────────────────────────────────────┘
```

## 2. Grayscale Design System

Gunakan warna hitam, putih, dan abu-abu pada seluruh halaman.

| Elemen | Warna |
|---|---|
| Background | `#F5F5F5` |
| Card | `#FFFFFF` |
| Sidebar | `#E5E5E5` |
| Header | `#F0F0F0` |
| Border | `#D4D4D4` |
| Tombol utama | `#404040` |
| Tombol sekunder | `#E5E5E5` |
| Teks utama | `#171717` |
| Teks sekunder | `#737373` |

**Gaya:** minimalis, tanpa gradient, tanpa warna mencolok, dan tanpa dekorasi berlebihan.

## 3. Hak Akses Pengguna

| Halaman | Administrator | Dosen | Pengelola Fasilitas |
|---|---|---|---|
| Login | ✓ | ✓ | ✓ |
| Dashboard | ✓ | ✓ | ✓ |
| Digital Twin | Pantau, simulasi | Pantau | Pantau, simulasi |
| Jadwal Ruang | Lihat, kelola | Lihat | Belum ditentukan |
| Data Ruang | Kelola | — | — |
| Kelola Akun | Kelola | — | — |
| Analitik | Lihat | — | Lihat |

**Catatan:** Administrator dan Pengelola Fasilitas tetap dipisah karena hak akses pada rancangan awal berbeda.

---

## 4. Rancangan Halaman

### M-01 — Login (`UC-01`)

```text
┌──────────────────────────────────────────────┐
│                                              │
│       SMART CLASSROOM DIGITAL TWIN           │
│                                              │
│               Masuk ke Akun                  │
│                                              │
│       Username / Email                       │
│       ┌────────────────────────────────┐     │
│       │ Masukkan username atau email   │     │
│       └────────────────────────────────┘     │
│                                              │
│       Password                               │
│       ┌────────────────────────────────┐     │
│       │ Masukkan password              │     │
│       └────────────────────────────────┘     │
│                                              │
│       [ Pesan kesalahan login ]              │
│                                              │
│       ┌────────────────────────────────┐     │
│       │              MASUK             │     │
│       └────────────────────────────────┘     │
│                                              │
└──────────────────────────────────────────────┘
```

### M-02 — Dashboard Utama

```text
┌────────────────────────────────────────────────────────────────────┐
│ SMART CLASSROOM                         Dashboard       [Role] [Keluar]│
├─────────────────┬──────────────────────────────────────────────────┤
│ Dashboard       │ RINGKASAN HARI INI                                │
│ Digital Twin    │                                                  │
│ Jadwal Ruang    │ ┌───────────┐ ┌───────────┐ ┌───────────┐        │
│ Data Ruang      │ │ Total     │ │ Kosong    │ │ Terisi    │        │
│ Kelola Akun     │ │ 12 Ruang  │ │ 4 Ruang   │ │ 8 Ruang   │        │
│ Analitik        │ └───────────┘ └───────────┘ └───────────┘        │
│                 │                                                  │
│                 │ JADWAL BERLANGSUNG                               │
│                 │ ┌──────────────────────────────────────────────┐ │
│                 │ │ Ruang │ Mata Kuliah      │ Waktu    │ Status │ │
│                 │ ├───────┼──────────────────┼──────────┼────────┤ │
│                 │ │ R-101 │ Pemrograman Web  │ 08-10    │ Aktif  │ │
│                 │ │ R-102 │ Basis Data       │ 08-10    │ Aktif  │ │
│                 │ └──────────────────────────────────────────────┘ │
│                 │                                                  │
│                 │ NOTIFIKASI                                      │
│                 │ R-103: Okupansi melebihi kapasitas              │
└─────────────────┴──────────────────────────────────────────────────┘
```

### M-03 — Digital Twin 2D dan Simulasi (`UC-06`, `UC-07`)

```text
┌──────────────────────────────────────────────────────────────────────────┐
│ SMART CLASSROOM                         Digital Twin       [Role] [Keluar]│
├─────────────────┬─────────────────────────────────┬──────────────────────┤
│ Dashboard       │ DENAH RUANG                     │ DETAIL RUANG         │
│ Digital Twin    │                                 │                      │
│ Jadwal Ruang    │ ┌──────────────┐ ┌────────────┐ │ Ruang: R-103         │
│ Data Ruang      │ │ R-101        │ │ R-102      │ │ Status: Peringatan  │
│ Kelola Akun     │ │ Terisi       │ │ Kosong     │ │                      │
│ Analitik        │ │ 32/40 kursi  │ │ 0/35 kursi │ │ Peserta [45]         │
│                 │ └──────────────┘ └────────────┘ │ Kapasitas 40         │
│                 │                                 │ Suhu [29] °C         │
│                 │ ┌──────────────┐ ┌────────────┐ │ Cahaya [350] Lux    │
│                 │ │ R-103        │ │ R-104      │ │                      │
│                 │ │ Peringatan   │ │ Kosong     │ │ Lampu      [ON]     │
│                 │ │ 45/40 kursi  │ │ 0/30 kursi │ │ AC         [ON]     │
│                 │ └──────────────┘ └────────────┘ │ Proyektor  [ON]     │
│                 │                                 │ [Jalankan Simulasi] │
└─────────────────┴─────────────────────────────────┴──────────────────────┘
```

### M-04 — Ketersediaan Ruang dan Jadwal (`UC-03`, `UC-05`, `UC-09`)

```text
┌───────────────────────────────────────────────────────────────────────┐
│ SMART CLASSROOM                         Jadwal Ruang       [Role] [Keluar]│
├─────────────────┬─────────────────────────────────────────────────────┤
│ Dashboard       │ KETERSEDIAAN RUANG DAN JADWAL                       │
│ Digital Twin    │                                                     │
│ Jadwal Ruang    │ Tanggal [29/11/2026]  Jam [08:00-10:00]              │
│ Data Ruang      │ Kapasitas [30]                     [Cari] [Reset]   │
│ Kelola Akun     │                                                     │
│ Analitik        │ [+ Tambah Jadwal]                                   │
│                 │ ┌─────────────────────────────────────────────────┐ │
│                 │ │ Ruang │ Mata Kuliah     │ Dosen │ Waktu │ Status│ │
│                 │ ├───────┼─────────────────┼───────┼───────┼───────┤ │
│                 │ │ R-101 │ Pemrograman Web │ Budi  │ 08-10 │Terjadwal│
│                 │ │ R-102 │ -               │ -     │ 08-10 │Kosong │ │
│                 │ │ R-104 │ -               │ -     │ 08-10 │Kosong │ │
│                 │ └─────────────────────────────────────────────────┘ │
│                 │                                                     │
│                 │ FORM JADWAL                                        │
│                 │ Ruang [Pilih ruang]  Dosen [Pilih dosen]            │
│                 │ Tanggal [Pilih tanggal]  Waktu [Mulai - Selesai]   │
│                 │ [Pesan konflik jadwal jika ada]                     │
│                 │                               [Batal] [Simpan]     │
└─────────────────┴─────────────────────────────────────────────────────┘
```

### M-05 — Manajemen Data Ruang (`UC-02`)

```text
┌───────────────────────────────────────────────────────────────────────┐
│ SMART CLASSROOM                         Data Ruang        [Admin] [Keluar]│
├─────────────────┬─────────────────────────────────────────────────────┤
│ Dashboard       │ MANAJEMEN DATA RUANG                                │
│ Digital Twin    │                                                     │
│ Jadwal Ruang    │ [Cari ruang...]                       [+ Tambah Ruang]│
│ Data Ruang      │                                                     │
│ Kelola Akun     │ ┌─────────────────────────────────────────────────┐ │
│ Analitik        │ │ Kode  │ Lokasi │ Kapasitas │ Fasilitas │ Aksi   │ │
│                 │ ├───────┼────────┼───────────┼───────────┼────────┤ │
│                 │ │ R-101 │ Lt. 1  │ 40 kursi  │ AC, Lampu │ Edit Hapus│
│                 │ │ R-102 │ Lt. 1  │ 35 kursi  │ AC        │ Edit Hapus│
│                 │ └─────────────────────────────────────────────────┘ │
│                 │                                                     │
│                 │ FORM DATA RUANG                                    │
│                 │ Kode [________________]  Lokasi [______________]   │
│                 │ Kapasitas [____________]  Fasilitas [___________]  │
│                 │                               [Batal] [Simpan]     │
└─────────────────┴─────────────────────────────────────────────────────┘
```

### M-06 — Manajemen Akun dan Hak Akses (`UC-04`)

```text
┌───────────────────────────────────────────────────────────────────────┐
│ SMART CLASSROOM                         Kelola Akun      [Admin] [Keluar]│
├─────────────────┬─────────────────────────────────────────────────────┤
│ Dashboard       │ MANAJEMEN AKUN                                      │
│ Digital Twin    │                                                     │
│ Jadwal Ruang    │ [Cari nama atau email...]                [+ Buat Akun]│
│ Data Ruang      │                                                     │
│ Kelola Akun     │ ┌─────────────────────────────────────────────────┐ │
│ Analitik        │ │ Nama       │ Email       │ Role       │ Aksi    │ │
│                 │ ├────────────┼─────────────┼────────────┼─────────┤ │
│                 │ │ Siti Rahma │ siti@kampus │ Pengelola  │ Edit    │ │
│                 │ │ Budi       │ budi@kampus │ Dosen      │ Edit    │ │
│                 │ └─────────────────────────────────────────────────┘ │
│                 │                                                     │
│                 │ FORM AKUN                                          │
│                 │ Nama [________________] Email [________________]   │
│                 │ Password [____________] Role [Pilih role_______]  │
│                 │                               [Batal] [Simpan]     │
└─────────────────┴─────────────────────────────────────────────────────┘
```

### M-07 — Analitik Utilisasi Ruang (`UC-08`)

```text
┌───────────────────────────────────────────────────────────────────────┐
│ SMART CLASSROOM                         Analitik         [Role] [Keluar]│
├─────────────────┬─────────────────────────────────────────────────────┤
│ Dashboard       │ ANALITIK UTILISASI RUANG                            │
│ Digital Twin    │ Periode [Bulan Ini v]                               │
│ Jadwal Ruang    │                                                     │
│ Data Ruang      │ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐  │
│ Kelola Akun     │ │ Utilisasi    │ │ Jam Sibuk    │ │ Total Ruang  │  │
│ Analitik        │ │ 76%          │ │ 10-12        │ │ 12           │  │
│                 │ └──────────────┘ └──────────────┘ └──────────────┘  │
│                 │                                                     │
│                 │ ┌────────────────────────┐ ┌──────────────────────┐ │
│                 │ │ GRAFIK JAM SIBUK       │ │ KETERISIAN RUANG     │ │
│                 │ │                        │ │                      │ │
│                 │ │ 100% ┤      ▇           │ │ R-101 ▰▰▰▰▰▰ 85%   │ │
│                 │ │  75% ┤  ▇   ▇   ▇       │ │ R-102 ▰▰▰▰   62%   │ │
│                 │ │  50% ┤  ▇ ▇ ▇ ▇         │ │ R-103 ▰▰▰▰▰▰ 92%   │ │
│                 │ │  25% ┤▇ ▇ ▇ ▇ ▇         │ │ R-104 ▰▰▰    40%   │ │
│                 │ │      └──────────        │ │                      │ │
│                 │ │       08 10 12 14 16    │ │ [Unduh Laporan]      │ │
│                 │ └────────────────────────┘ └──────────────────────┘ │
└─────────────────┴─────────────────────────────────────────────────────┘
```

---

## 5. Aturan Tampilan

| Kondisi | Tampilan |
|---|---|
| Ruang kosong | Label **Kosong** |
| Ruang terisi | Label **Terisi** |
| Melebihi kapasitas | Label **Peringatan** |
| Jadwal bentrok | Pesan konflik dan tombol simpan dinonaktifkan |
| Data tidak tersedia | Pesan “Data tidak ditemukan” |
| Dosen (read-only) | Tombol pengelolaan tidak ditampilkan |

---

## 6. Pemetaan Mockup dan Use Case

| Mockup | Halaman | Use Case |
|---|---|---|
| M-01 | Login | `UC-01` |
| M-02 | Dashboard | `UC-05`, `UC-06`, `UC-08` |
| M-03 | Digital Twin dan Simulasi | `UC-06`, `UC-07` |
| M-04 | Ketersediaan dan Jadwal | `UC-03`, `UC-05`, `UC-09` |
| M-05 | Manajemen Data Ruang | `UC-02` |
| M-06 | Manajemen Akun | `UC-04` |
| M-07 | Analitik Utilisasi | `UC-08` |

---

<div align="center">

**SMART CLASSROOM DIGITAL TWIN SYSTEM**  
INFORMATIKA TEAM · 2026

</div>
'''

path = Path("/mnt/data/RENCANA_MOCKUP_GRAYSCALE_MINIMALIS.md")
path.write_text(content, encoding="utf-8")
print(f"Berhasil dibuat: {path}")
