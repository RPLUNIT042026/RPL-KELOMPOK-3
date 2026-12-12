# Pengujian White Box dan Black Box

**Aplikasi: SmartClass Twin (Smart Classroom Digital Twin System)**

## 1. Pengujian Black Box

Pengujian black box menguji fungsi aplikasi dari sisi pengguna, hanya melihat input dan output tanpa memperhatikan kode program. Teknik yang dipakai adalah *equivalence partitioning* dan *boundary value analysis*.

| No | Fitur | Skenario / Input | Hasil yang Diharapkan | Hasil Aktual | Status |
|---|---|---|---|---|---|
| 1 | Login | Username admin, sandi 123 | Masuk ke Dashboard |  |  |
| 2 | Login | Username admin, sandi salah | Muncul pesan "Username atau kata sandi tidak terdaftar" |  |  |
| 3 | Login | Username dan sandi dikosongkan | Form menolak, field wajib diisi |  |  |
| 4 | Hak akses | Login sebagai dosen, buka halaman Kelola Akun | Muncul peringatan dan dialihkan ke Dashboard |  |  |
| 5 | Kelola akun | Tambah akun dengan username baru | Akun tampil di daftar akun |  |  |
| 6 | Kelola akun | Tambah akun dengan username yang sudah ada | Muncul alert "Username sudah digunakan" |  |  |
| 7 | Tambah ruang | Isi R101, Ruang Teori 101, lantai 1, kapasitas 40 | Ruang tersimpan dan tampil di tabel |  |  |
| 8 | Tambah ruang | Kode ruang R101 diinput dua kali | Muncul alert "Kode ruang sudah ada" |  |  |
| 9 | Tambah jadwal | Peserta 40, kapasitas 40 (batas atas) | Jadwal berhasil disimpan |  |  |
| 10 | Tambah jadwal | Peserta 41, kapasitas 40 | Ditolak, pesan melebihi kapasitas |  |  |
| 11 | Tambah jadwal | Jam mulai 10:00, jam selesai 10:00 | Ditolak, jam selesai harus lebih akhir |  |  |
| 12 | Tambah jadwal | Ruang dan jam bertumpuk dengan jadwal lain | Ditolak, pesan jadwal bentrok |  |  |
| 13 | Tambah jadwal | Dosen yang sama di jam bertumpuk, ruang berbeda | Ditolak, pesan jadwal bentrok |  |  |
| 14 | Dashboard | Ada jadwal pada hari dan jam sekarang | Ruang berstatus Terisi, jadwal tampil di "Jadwal Sedang Berlangsung" |  |  |
| 15 | Digital Twin | Admin menekan switch AC | Status AC berubah ON/OFF dan visual ruang ikut berubah |  |  |
| 16 | Digital Twin | Login dosen, buka Digital Twin | Switch tidak tampil, hanya status ON/OFF (read-only) |  |  |
| 17 | Simulasi | Geser slider peserta ke 30 | Jumlah peserta dan visual kursi terisi berubah, lampu, AC, proyektor menyala |  |  |
| 18 | Simulasi | Tekan tombol Kosongkan (0) | Ruang berstatus Kosong, fasilitas mati |  |  |
| 19 | Analitik | Buka halaman Analitik | Persentase keterisian dan jumlah jadwal per hari tampil |  |  |
| 20 | Logout | Tekan tombol Keluar | Kembali ke halaman login, akses halaman lain ditolak |  |  |

*Kolom Hasil Aktual dan Status diisi setelah pengujian dijalankan di browser (Berhasil / Tidak Berhasil).*

**Kesimpulan:** (isi setelah semua kasus uji dijalankan)

## 2. Pengujian White Box

Pengujian white box menguji struktur logika di dalam kode. Teknik yang dipakai adalah **basis path testing**. Fungsi yang diuji adalah **validasi form Tambah Jadwal Kuliah** pada file `ruang-jadwal.html`, karena memiliki banyak percabangan.

### 2.1 Kode Program yang Diuji

Kode asli dari event submit form jadwal pada file `ruang-jadwal.html`. Nomor pada komentar sesuai dengan node pada flowgraph.

```javascript
document.getElementById("schedule-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const alertBox = document.getElementById("sched-alert");
  const roomId = document.getElementById("s-room").value;     // node 1
  if (!roomId) {                                               // node 2
    alertBox.style.display = "block";
    alertBox.textContent = "Tambahkan ruang kelas terlebih dahulu.";  // node 3
    return;
  }

  const course = document.getElementById("s-course").value.trim();
  const lecturer = document.getElementById("s-lecturer").value.trim();
  const students = parseInt(document.getElementById("s-students").value, 10);
  const day = document.getElementById("s-day").value;
  const start = document.getElementById("s-start").value;
  const end = document.getElementById("s-end").value;
  const selectedRoom = getRawRooms().find((r) => r.id === roomId);   // node 4

  if (selectedRoom && students > selectedRoom.capacity) {     // node 5
    alertBox.style.display = "block";
    alertBox.textContent = `Jumlah peserta (${students}) melebihi kapasitas ruang ${selectedRoom.id} (${selectedRoom.capacity} kursi).`;  // node 6
    return;
  }

  if (start >= end) {                                          // node 7
    alertBox.style.display = "block";
    alertBox.textContent = "Jam selesai harus lebih akhir dari jam mulai.";  // node 8
    return;
  }

  const schedules = getSchedules();
  const conflict = schedules.find(                             // node 9
    (s) =>
      s.day === day &&
      (s.roomId === roomId || s.lecturer.toLowerCase() === lecturer.toLowerCase()) &&
      start < s.end &&
      end > s.start
  );

  if (conflict) {                                              // node 10
    alertBox.style.display = "block";
    alertBox.textContent = `Jadwal bentrok dengan "${conflict.course}" di ruang ${conflict.roomId} (${conflict.day}, ${conflict.start}–${conflict.end}).`;  // node 11
    return;
  }

  alertBox.style.display = "none";
  schedules.push({ id: Date.now(), course, lecturer, roomId, students, day, start, end });
  saveSchedules(schedules);                                    // node 12
  e.target.reset();
  renderPage();
});                                                            // node 13 (selesai)
```

### 2.2 Flowgraph

```mermaid
flowchart TD
  N1((1)) --> N2((2))
  N2 -- ya --> N3((3))
  N2 -- tidak --> N4((4))
  N4 --> N5((5))
  N5 -- ya --> N6((6))
  N5 -- tidak --> N7((7))
  N7 -- ya --> N8((8))
  N7 -- tidak --> N9((9))
  N9 --> N10((10))
  N10 -- ya --> N11((11))
  N10 -- tidak --> N12((12))
  N3 --> N13((13))
  N6 --> N13
  N8 --> N13
  N11 --> N13
  N12 --> N13

  style N2 fill:#fde68a,stroke:#b45309,color:#000
  style N5 fill:#fde68a,stroke:#b45309,color:#000
  style N7 fill:#fde68a,stroke:#b45309,color:#000
  style N10 fill:#fde68a,stroke:#b45309,color:#000
```

Node berwarna kuning adalah node keputusan (predicate): node 2, 5, 7, dan 10.

| Node | Keterangan |
|---|---|
| 1 | Mulai, ambil `roomId` |
| 2 | Keputusan: ruang belum dipilih? |
| 3 | Alert pilih ruang |
| 4 | Ambil data input dan cari ruang terpilih |
| 5 | Keputusan: peserta melebihi kapasitas? |
| 6 | Alert melebihi kapasitas |
| 7 | Keputusan: jam mulai lebih besar atau sama dengan jam selesai? |
| 8 | Alert jam tidak valid |
| 9 | Cari jadwal yang bentrok |
| 10 | Keputusan: ada bentrok? |
| 11 | Alert jadwal bentrok |
| 12 | Simpan jadwal |
| 13 | Selesai |

### 2.3 Cyclomatic Complexity

- Jumlah node (N) = 13
- Jumlah edge (E) = 16
- Jumlah node keputusan (P) = 4

Rumus 1: V(G) = E - N + 2 = 16 - 13 + 2 = **5**

Rumus 2: V(G) = P + 1 = 4 + 1 = **5**

Jadi terdapat **5 jalur independen** yang harus diuji.

### 2.4 Basis Path

| Jalur | Urutan Node | Keterangan |
|---|---|---|
| 1 | 1-2-3-13 | Ruang belum dipilih |
| 2 | 1-2-4-5-6-13 | Peserta melebihi kapasitas |
| 3 | 1-2-4-5-7-8-13 | Jam mulai lebih besar atau sama dengan jam selesai |
| 4 | 1-2-4-5-7-9-10-11-13 | Jadwal bentrok |
| 5 | 1-2-4-5-7-9-10-12-13 | Semua valid, jadwal tersimpan |

### 2.5 Kasus Uji Basis Path

| Jalur | Data Uji | Hasil yang Diharapkan | Hasil Aktual | Status |
|---|---|---|---|---|
| 1 | Dropdown ruang kosong (belum ada ruang) | Alert "Tambahkan ruang kelas terlebih dahulu" |  |  |
| 2 | Ruang R101 (kapasitas 40), peserta 45 | Alert jumlah peserta melebihi kapasitas |  |  |
| 3 | Peserta 30, mulai 10:00, selesai 09:00 | Alert jam selesai harus lebih akhir dari jam mulai |  |  |
| 4 | Senin 08:00-10:00 di R101 sudah ada; input Senin 09:00-11:00 di R101 | Alert jadwal bentrok |  |  |
| 5 | Peserta 30, Senin 13:00-15:00 di R101, tidak ada jadwal lain | Jadwal tersimpan dan tampil di tabel |  |  |

**Kesimpulan:** (isi setelah semua jalur diuji; jika kelima jalur menghasilkan keluaran sesuai harapan, maka seluruh jalur logika fungsi telah teruji)

## 3. Perbandingan Singkat

| Aspek | Black Box | White Box |
|---|---|---|
| Fokus | Fungsi dan keluaran | Struktur dan alur kode |
| Yang diketahui penguji | Input dan output saja | Kode program |
| Teknik di sini | Equivalence partitioning, boundary value | Basis path, cyclomatic complexity |
| Contoh di aplikasi | Login, tambah ruang, kontrol AC | Validasi form tambah jadwal |
