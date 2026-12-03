<div align="center">

# RENCANA MOCKUP (GRAYSCALE UI/UX BLUEPRINT)

*Cetak biru antarmuka web low-fidelity (monokrom/grayscale) berbasis simulasi perangkat lunak, autentikasi JWT, dan Role-Based Access Control (RBAC).*

</div>

---

## 1. Tujuan & Standar Tata Letak

Dokumen ini menjadi acuan perancangan desain struktur antarmuka (*Grayscale Wireframe*) sebelum tahap pewarnaan (*High-Fidelity*). Fokus utama adalah **hierarki informasi, tata letak, keterbacaan kontras monokrom, dan alur interaksi**.

Tata letak aplikasi menggunakan struktur **Dashboard Shell** standar:
- **Sidebar Navigasi (Kiri, 240px):** Latar abu-abu terang (`#F3F4F6`) dengan garis pemisah kanan (`#D1D5DB`), menampilkan menu dinamis sesuai *role* pengguna.
- **Top Header (Atas, 64px):** Latar putih (`#FFFFFF`) dengan garis bawah (`#D1D5DB`), menampilkan judul halaman aktif, lencana *role* berbingkai (`Administrator` / `Dosen` / `Pengelola Fasilitas`), dan tombol *Logout*.
- **Workspace Utama (Tengah-Kanan, Fluid):** Area kerja berlatar *off-white* (`#F9FAFB`) untuk kartu, tabel, denah 2D, panel simulasi, atau grafik analitik.

---

## 2. Design System Ringkas (Skala Grayscale)

Karena seluruh komponen masih dalam tahap **Grayscale**, pembedaan fungsi dan status dilakukan melalui **tingkat kecerahan (luminansi), ketebalan garis (*border*), dan pola/ikon**.

| Kategori | Token / Nilai Grayscale | Penggunaan pada Antarmuka |
|---|---|---|
| **Primary / Aksi Utama** | `#111827` (*Charcoal Black*), Teks `#FFFFFF` | Tombol aksi utama (*Simpan*, *Masuk*, *Simulasi*), indikator menu aktif. |
| **Secondary / Header Card** | `#374151` (*Dark Gray*) / `#E5E7EB` (*Light Gray*) | Latar header kartu ringkasan, tombol sekunder (*outline* `#4B5563`), header tabel. |
| **Canvas & Surface** | `#F9FAFB` (*Canvas*) & `#FFFFFF` (*Card Surface*) | Latar belakang halaman dan kontainer kartu dengan *border* tipis `1px solid #D1D5DB`. |
| **Status: Kosong** | Latar `#FFFFFF`, *Border* putus-putus `#9CA3AF` | Badge `[KOSONG]` (*outline*), menandakan ruang tersedia & perangkat nonaktif. |
| **Status: Terisi** | Latar `#E5E7EB`, *Border* solid `1px #4B5563` | Badge `[TERISI]` latar `#4B5563` teks `#FFFFFF`, menandakan ruang aktif/terjadwal. |
| **Status: Peringatan** | Latar `#D1D5DB` (arsir), *Border* tebal `2px #111827` | Alert bentrok jadwal (`UC-09`) dan peringatan *over-capacity* (`UC-07`) wajib disertai ikon `[!]`. |
| **Disabled / Read-Only** | Latar `#F3F4F6`, Teks `#9CA3AF`, *Border* `#E5E7EB` | Tombol tidak aktif (misal saat terjadi konflik jadwal atau mode baca). |
| **Tipografi** | `Inter` / `Roboto` (Skala Bobot: Regular, Medium, Bold) | Angka kapasitas, tabel jadwal, dan label grafik (*tabular numbers*). |

---

## 3. Peta Navigasi & Matriks RBAC

```mermaid
flowchart LR
    Login["M-01: Halaman Login"] --> Auth{Validasi JWT & RBAC}

    Auth -->|Administrator| Dash["M-02: Dashboard Utama"]
    Auth -->|Dosen| Dash
    Auth -->|Pengelola Fasilitas| Dash

    Dash --> Twin["M-03: Digital Twin 2D & Simulasi"]
    Dash --> Jadwal["M-04: Ketersediaan & Jadwal Kuliah"]
    Dash --> Ruang["M-05: Kelola Data Ruang"]
    Dash --> Akun["M-06: Kelola Akun & Role"]
    Dash --> Analitik["M-07: Analitik Utilisasi"]
