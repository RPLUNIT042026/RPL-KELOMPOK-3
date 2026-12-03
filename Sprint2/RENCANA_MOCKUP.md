<div align="center">

# RENCANA MOCKUP (GRAYSCALE UI/UX)

*Wireframe low-fidelity (monokrom) berbasis simulasi, JWT, dan RBAC.*

</div>

---

## 1. Tata Letak (Dashboard Shell)

- **Sidebar (Kiri, 240px):** Latar `#F3F4F6`, *border* kanan `#D1D5DB`, menu dinamis per *role*.
- **Header (Atas, 64px):** Latar `#FFFFFF`, *border* bawah `#D1D5DB`, judul halaman, badge *role*, tombol *Logout*.
- **Workspace (Fluid):** Latar `#F9FAFB` untuk tabel, denah 2D, panel simulasi, dan grafik.

---

## 2. Design System (Grayscale)

| Elemen | Token Grayscale | Penggunaan |
|---|---|---|
| **Primary** | `#111827`, Teks `#FFFFFF` | Tombol utama (*Simpan*, *Masuk*, *Simulasi*), menu aktif. |
| **Secondary** | `#374151` / `#E5E7EB` | Header kartu, tombol *outline* (`#4B5563`), header tabel. |
| **Surface** | `#F9FAFB` & `#FFFFFF` | Kanvas utama & kartu (`1px solid #D1D5DB`). |
| **Kosong** | `#FFFFFF`, *border* putus-putus `#9CA3AF` | Badge `[KOSONG]`, ruang tersedia, perangkat mati. |
| **Terisi** | `#E5E7EB`, *border* solid `#4B5563` | Badge `[TERISI]` (`#4B5563`), ruang aktif/terjadwal. |
| **Peringatan** | `#D1D5DB` (arsir), *border* `2px #111827` | Alert konflik (`UC-09`) & *over-capacity* (`UC-07`) + ikon `[!]`. |
| **Disabled** | `#F3F4F6`, Teks `#9CA3AF` | Tombol nonaktif (*Read-Only* / konflik jadwal). |
| **Tipografi** | `Inter` / `Roboto` | Angka kapasitas & tabel (*tabular numbers*). |

---

## 3. Navigasi & Matriks RBAC

```mermaid
flowchart LR
    Login["M-01: Login"] --> Auth{JWT & RBAC}
    Auth -->|Admin / Dosen / Pengelola| Dash["M-02: Dashboard"]
    Dash --> Twin["M-03: Digital Twin 2D"]
    Dash --> Jadwal["M-04: Jadwal"]
    Dash --> Ruang["M-05: Data Ruang"]
    Dash --> Akun["M-06: Akun & Role"]
    Dash --> Analitik["M-07: Analitik"]
```

| Kode | Halaman | Admin | Dosen | Pengelola Fasilitas |
|---|---|---|---|---|
| **M-01** | Login | Akses | Akses | Akses |
| **M-02** | Dashboard Utama | Penuh | Ruang & Jadwal | Ruang & Okupansi |
| **M-03** | Digital Twin 2D & Simulasi | Pantau + Simulasi | *Read-Only* | Pantau + Simulasi |
| **M-04** | Ketersediaan & Jadwal | CRUD | *Read-Only* + Filter | - |
| **M-05** | Kelola Data Ruang | Full CRUD | - | - |
| **M-06** | Kelola Akun & Role | Full CRUD | - | - |
| **M-07** | Analitik Utilisasi | Lihat | - | Lihat |

---

## 4. Wireframe Halaman

> Notasi: `┌─┐` Normal (`#FFFFFF`) | `┌ - ┐` Kosong (putus-putus) | `╔═╗` Peringatan (`2px #111827`) | `██`/`▓▓` Gelap (`#111827`/`#4B5563`) | `░░` Arsir (`#E5E7EB`).

### M-01 — Login (`UC-01`)
```text
┌──────────────────────────────────────────────────────┐
│                  [ LOGO PLACEHOLDER ]                │
│         SMART CLASSROOM DIGITAL TWIN SYSTEM          │
│                                                      │
│   Username / Email                                   │
│   ┌──────────────────────────────────────────────┐   │
│   │ admin@kampus.ac.id                           │   │
│   └──────────────────────────────────────────────┘   │
│   Password                                           │
│   ┌──────────────────────────────────────────────┐   │
│   │ ************                         [o]Show │   │
│   └──────────────────────────────────────────────┘   │
│   ╔══════════════════════════════════════════════╗   │
│   ║ [!] Username atau password tidak sesuai      ║   │
│   ╚══════════════════════════════════════════════╝   │
│   ┌──────────────────────────────────────────────┐   │
│   │██████████████████  MASUK  ███████████████████│   │
│   └──────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────┘
```

### M-02 — Dashboard Utama
```text
┌──────────────────────────────────────────────────────────────────────┐
│ [=] Smart Classroom Digital Twin         [Role: Admin]   [ Keluar ]  │
├────────────────┬─────────────────────────────────────────────────────┤
│ █ Dashboard    │ RINGKASAN HARI INI                                  │
│   Digital Twin │ ┌───────────┐ ┌ - - - - - ┐ ┌───────────┐ ╔═══════╗ │
│   Jadwal Ruang │ │ Total: 12 │ │ Kosong: 4 │ │ Terisi: 8 │ ║ [!] 1 ║ │
│   Data Ruang   │ │ ░░░░░░░░░ │ │           │ │ ▓▓▓▓▓▓▓▓▓ │ ║ Warn  ║ │
│   Kelola Akun  │ └───────────┘ └ - - - - - ┘ └───────────┘ ╚═══════╝ │
│   Analitik     │                                                     │
│                │ JADWAL BERLANGSUNG                                  │
│                │ ┌─────────────────────────────────────────────────┐ │
│                │ │ R-101 │ Pemrograman Web │ 08:00-10:00 │ [Aktif] │ │
│                │ │ R-102 │ Basis Data      │ 08:00-10:00 │ [Aktif] │ │
│                │ └─────────────────────────────────────────────────┘ │
│                │                                                     │
│                │ ╔═════════════════════════════════════════════════╗ │
│                │ ║ [!] R-103: Okupansi simulasi melebihi kapasitas ║ │
│                │ ╚═════════════════════════════════════════════════╝ │
└────────────────┴─────────────────────────────────────────────────────┘
```

### M-03 — Digital Twin 2D & Simulasi (`UC-06`, `UC-07`)
*Panel simulasi kanan disembunyikan pada mode Dosen.*
```text
┌──────────────────────────────────────────────────────────────────────┐
│ [=] Smart Classroom Digital Twin         [Role: Admin]   [ Keluar ]  │
├────────────────┬────────────────────────────────┬────────────────────┤
│   Dashboard    │ DENAH DIGITAL TWIN 2D          │ PANEL SIMULASI     │
│ █ Digital Twin │ ┌────────────┐  ┌ - - - - - -┐ │ Ruang : [R-103  v] │
│   Jadwal Ruang │ │▓▓ R-101 ▓▓▓│  │   R-102    │ │ Status: [!] OVER   │
│   Data Ruang   │ │ [TERISI]   │  │  [KOSONG]  │ │                    │
│   Kelola Akun  │ │ 32/40 Kursi│  │ 0/35 Kursi │ │ Peserta:           │
│   Analitik     │ │ AC:ON L:ON │  │ AC:OFF     │ │ [█████████░] 45/40 │
│                │ └────────────┘  └ - - - - - -┘ │ Suhu   : 29 C      │
│                │ ╔════════════╗  ┌ - - - - - -┐ │ Cahaya : 350 Lx    │
│                │ ║ [!] R-103  ║  │   R-104    │ │ Perangkat:         │
│                │ ║ [OVER-CAP] ║  │  [KOSONG]  │ │ [■ ON] Lampu       │
│                │ ║ 45/40 Kursi║  │ 0/30 Kursi │ │ [■ ON] AC          │
│                │ ╚════════════╝  └ - - - - - -┘ │ [■ ON] Proyektor   │
│                │ Legenda: [▓] Terisi [- -] Kosong│ [██ Jalankan ██]   │
└────────────────┴────────────────────────────────┴────────────────────┘
```

### M-04 — Ketersediaan & Kelola Jadwal (`UC-03`, `UC-05`, `UC-09`)
*Modal form menampilkan peringatan bentrok jadwal dan menahan tombol Simpan.*
```text
┌──────────────────────────────────────────────────────────────────────┐
│ KETERSEDIAAN RUANG & JADWAL KULIAH          [██ + Tambah Jadwal ██]  │
├──────────────────────────────────────────────────────────────────────┤
│ Filter: [Tgl: 29/11/2026 v] [Jam: 08:00-10:00 v] [Min Kursi: 30]     │
├──────────────────────────────────────────────────────────────────────┤
│ R-101 │ Pemrograman Web    │ Budi, M.Kom  │ 08:00-10:00 │ [Terjadwal]│
│ R-102 │ -                  │ -            │ 08:00-10:00 │ [Kosong]   │
│ R-104 │ -                  │ -            │ 08:00-10:00 │ [Kosong]   │
├──────────────────────────────────────────────────────────────────────┤
│ ░░░░░░░░░░░░░░ MODAL TAMBAH JADWAL (Overlay Dimmed) ░░░░░░░░░░░░░░░░ │
│ ┌──────────────────────────────────────────────────────────────────┐ │
│ │ Tambah Jadwal Baru                                           [X] │ │
│ │ Ruang: [R-101 v]  Dosen: [Budi, M.Kom v]  Waktu: [08:00 - 10:00] │ │
│ │ ╔══════════════════════════════════════════════════════════════╗ │ │
│ │ ║ [!] KONFLIK TERDETEKSI (UC-09): R-101 terpakai di jam ini    ║ │ │
│ │ ╚══════════════════════════════════════════════════════════════╝ │ │
│ │                              [ Batal ]  [░ Simpan (Disabled) ░]  │ │
│ └──────────────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────────────┘
```

### M-05 & M-06 — Data Ruang & Akun (`UC-02`, `UC-04`, Khusus Admin)
```text
┌──────────────────────────────────────────────────────────────────────┐
│ MANAJEMEN RUANG (UC-02)                     [██ + Tambah Ruang ██]   │
├──────────────────────────────────────────────────────────────────────┤
│ R-101 │ Lt. 1  │ 40 Kursi  │ [Lampu] [AC] [Proyektor] │ [Edit] [Hps] │
│ R-102 │ Lt. 1  │ 35 Kursi  │ [Lampu] [AC]             │ [Edit] [Hps] │
├──────────────────────────────────────────────────────────────────────┤
│ MANAJEMEN AKUN & HAK AKSES (UC-04)          [██ + Buat Akun ██]      │
├──────────────────────────────────────────────────────────────────────┤
│ Siti Rahma    │ siti@kampus    │ [Pengelola Fasilitas] │ [Role][Rst] │
│ Budi Santoso  │ budi@kampus    │ [Dosen]               │ [Role][Rst] │
└──────────────────────────────────────────────────────────────────────┘
```

### M-07 — Analitik Utilisasi (`UC-08`, Admin & Pengelola)
```text
┌──────────────────────────────────────────────────────────────────────┐
│ ANALITIK UTILISASI RUANG                      [Periode: Bulan Ini v] │
├──────────────────────────────────────────────────────────────────────┤
│ [Rata Utilisasi: 76%]   [Jam Sibuk: 10:00-12:00]   [Total Ruang: 12] │
├───────────────────────────────────┼──────────────────────────────────┤
│ GRAFIK JAM SIBUK (PEAK HOURS)     │ TINGKAT KETERISIAN PER RUANG     │
│ 100% │      ██                    │ R-101 : [██████████████░░] 85%   │
│  75% │   ▓▓ ██ ▓▓                 │ R-102 : [██████████░░░░░░] 62%   │
│  50% │   ▓▓ ██ ▓▓ ░░              │ R-103 : [███████████████░] 92%   │
│  25% │   ▓▓ ██ ▓▓ ░░ ░░           │ R-104 : [██████░░░░░░░░░░] 40%   │
│      └────────────────────        │                                  │
│        08 10 12 14 16             │ [ Unduh Laporan Ringkas (.PDF) ] │
└───────────────────────────────────┴──────────────────────────────────┘
```

---

## 5. Aturan State Antarmuka

| State | Perilaku Tampilan Grayscale | Halaman |
|---|---|---|
| **Read-Only (Dosen)** | Tombol CRUD & Panel Simulasi disembunyikan atau *disabled* (`#F3F4F6`). | `M-03`, `M-04` |
| **Konflik Jadwal (`UC-09`)** | Banner berbingkai `2px #111827` + `[!]` muncul; tombol *Simpan* *disabled*. | `M-04` |
| **Anomali Simulasi (`UC-07`)** | Kartu ruang berbingkai ganda `#111827` + `[!] OVER-CAP` & notifikasi Dashboard. | `M-02`, `M-03` |
| **Empty State** | Ikon *line-art* abu-abu, pesan singkat, dan tombol *outline* reset filter. | `M-04`, `M-07` |

---

## 6. Pemetaan Mockup & Use Case

| Kode | Halaman | Use Case |
|---|---|---|
| **M-01** | Halaman Login | `UC-01` |
| **M-02** | Dashboard Utama | Ringkasan `UC-05`, `UC-06`, `UC-08` |
| **M-03** | Digital Twin 2D & Simulasi | `UC-06`, `UC-07` |
| **M-04** | Ketersediaan & Jadwal | `UC-03`, `UC-05`, `UC-09` |
| **M-05** | Kelola Data Ruang | `UC-02` |
| **M-06** | Kelola Akun & Role | `UC-04` |
| **M-07** | Analitik Utilisasi | `UC-08` |

---

<div align="center">

**SMART CLASSROOM DIGITAL TWIN SYSTEM — GRAYSCALE WIREFRAME**  
*INFORMATIKA TEAM © 2026*

</div>
