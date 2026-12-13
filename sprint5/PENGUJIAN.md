# Black Box dan White Box

**Aplikasi: SmartClass Twin (Smart Classroom Digital Twin System)**

## 1. Black Box

Black box menguji fungsi aplikasi dari sisi pengguna, hanya melihat input dan output tanpa memperhatikan kode program. Teknik yang dipakai adalah *equivalence partitioning* dan *boundary value analysis*.

| No | Fitur | Skenario / Input | Hasil yang Diharapkan | Hasil Aktual | Status |
|---|---|---|---|---|---|
| 1 | Login | Username admin, sandi 123 | Masuk ke Dashboard | Berhasil masuk, halaman Dashboard tampil dengan nama Administrator Utama | Berhasil |
| 2 | Login | Username admin, sandi salah | Muncul pesan "Username atau kata sandi tidak terdaftar" | Muncul pesan "Username atau kata sandi tidak terdaftar di Kelola Akun." dan tetap di halaman login | Berhasil |
| 3 | Login | Username dan sandi dikosongkan | Form menolak, field wajib diisi | Form menolak dan muncul pesan "Please fill in this field." pada kolom username | Berhasil |
| 4 | Hak akses | Login sebagai dosen, buka halaman Kelola Akun | Muncul peringatan dan dialihkan ke Dashboard | Muncul alert "Halaman ini khusus Administrator." | Berhasil |
| 5 | Kelola akun | Tambah akun dengan username baru | Akun tampil di daftar akun | Akun baru tampil di daftar akun | Berhasil |
| 6 | Kelola akun | Tambah akun dengan username yang sudah ada | Muncul alert "Username sudah digunakan" | Muncul alert "Username sudah digunakan" | Berhasil |
| 7 | Tambah ruang | Isi R101, Ruang Teori 101, lantai 1, kapasitas 40 | Ruang tersimpan dan tampil di tabel | Ruang 101 (labdas, lantai 1, kapasitas 40) tersimpan dan tampil di tabel profil ruang | Berhasil |
| 8 | Tambah ruang | Kode ruang R101 diinput dua kali | Muncul alert "Kode ruang sudah ada" | Muncul alert "Kode ruang sudah ada" | Berhasil |
| 9 | Tambah jadwal | Peserta 40, kapasitas 40 (batas atas) | Jadwal berhasil disimpan | Jadwal berhasil disimpan (peserta 40, kapasitas 40) | Berhasil |
| 10 | Tambah jadwal | Peserta 41, kapasitas 40 | Ditolak, pesan melebihi kapasitas | Ditolak, muncul pesan melebihi kapasitas | Berhasil |
| 11 | Tambah jadwal | Jam mulai 10:00, jam selesai 10:00 | Ditolak, jam selesai harus lebih akhir | Ditolak, muncul pesan jam selesai harus lebih akhir dari jam mulai | Berhasil |
| 12 | Tambah jadwal | Ruang dan jam bertumpuk dengan jadwal lain | Ditolak, pesan jadwal bentrok | Ditolak, muncul pesan "Jadwal bentrok dengan "rekayasa perangkat lunak" di ruang 101 (Senin, 08:30–09:45)." | Berhasil |
| 13 | Tambah jadwal | Dosen yang sama di jam bertumpuk, ruang berbeda | Ditolak, pesan jadwal bentrok | Ditolak, muncul pesan "Jadwal bentrok dengan "rekayasa perangkat lunak" di ruang 101 (Senin, 08:30–09:45)." (data uji: ruang 102, dosen sama, Senin 09:00–10:00) | Berhasil |
| 14 | Dashboard | Ada jadwal pada hari dan jam sekarang | Ruang berstatus Terisi, jadwal tampil di "Jadwal Sedang Berlangsung" | Ruang berstatus Terisi dan jadwal tampil di "Jadwal Sedang Berlangsung" | Berhasil |
| 15 | Digital Twin | Admin menekan switch AC | Status AC berubah ON/OFF dan visual ruang ikut berubah | Lampu, AC, dan proyektor berstatus ON pada ruang kosong dan visual ruang ikut berubah | Berhasil |
| 16 | Digital Twin | Login dosen, buka Digital Twin | Switch tidak tampil, hanya status ON/OFF (read-only) | Halaman Digital Twin tampil dengan label mode "Dosen · Read-only" | Berhasil |
| 17 | Simulasi | Geser slider peserta ke 30 | Jumlah peserta dan visual kursi terisi berubah, lampu, AC, proyektor menyala | Jumlah peserta dan visual kursi terisi berubah, lampu, AC, dan proyektor menyala | Berhasil |
| 18 | Simulasi | Tekan tombol Kosongkan (0) | Ruang berstatus Kosong, fasilitas mati | Ruang berstatus Kosong dan semua fasilitas (lampu, AC, proyektor) mati | Berhasil |
| 19 | Analitik | Buka halaman Analitik | Persentase keterisian dan jumlah jadwal per hari tampil | Keterisian ruang 101 tampil 0% (0/40) dan distribusi Senin 1 jadwal | Berhasil |
| 20 | Logout | Tekan tombol Keluar | Kembali ke halaman login, akses halaman lain ditolak | Kembali ke halaman login, akses halaman lain ditolak | Berhasil |

**Kesimpulan:** Seluruh 20 kasus uji sudah dijalankan dan seluruhnya sesuai dengan hasil yang diharapkan, sehingga fungsi utama aplikasi SmartClass Twin (login, hak akses, pengelolaan akun, ruang, dan jadwal, Digital Twin, simulasi, analitik, dan logout) berjalan sesuai dengan kebutuhan.

## 2. White Box

White box menguji struktur logika di dalam kode. Teknik yang dipakai adalah **basis path testing**. Fungsi yang diuji adalah **validasi form Tambah Jadwal Kuliah** pada file `ruang-jadwal.html`, karena memiliki banyak percabangan.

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

![Flowgraph validasi form tambah jadwal](flowgraph.png)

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
| 1 | Dropdown ruang kosong (belum ada ruang) | Alert "Tambahkan ruang kelas terlebih dahulu" | Muncul alert "Tambahkan ruang kelas terlebih dahulu" | Berhasil |
| 2 | Ruang R101 (kapasitas 40), peserta 45 | Alert jumlah peserta melebihi kapasitas | Ditolak, muncul pesan melebihi kapasitas (data uji: peserta 41, kapasitas 40) | Berhasil |
| 3 | Peserta 30, mulai 10:00, selesai 09:00 | Alert jam selesai harus lebih akhir dari jam mulai | Ditolak, muncul pesan jam selesai harus lebih akhir dari jam mulai | Berhasil |
| 4 | Senin 08:00-10:00 di R101 sudah ada; input Senin 09:00-11:00 di R101 | Alert jadwal bentrok | Ditolak, muncul pesan jadwal bentrok (data uji: ruang 101, Senin 08:30–09:45, dosen berbeda) | Berhasil |
| 5 | Peserta 30, Senin 13:00-15:00 di R101, tidak ada jadwal lain | Jadwal tersimpan dan tampil di tabel | Jadwal tersimpan dan tampil di tabel (data uji: 36 peserta, Senin 08:30–09:45, ruang 101) | Berhasil |

**Kesimpulan:** Kelima jalur independen sudah diuji dan seluruhnya menghasilkan keluaran sesuai dengan yang diharapkan, sehingga seluruh jalur logika pada validasi form Tambah Jadwal telah teruji.

## 3. Perbandingan Singkat

| Aspek | Black Box | White Box |
|---|---|---|
| Fokus | Fungsi dan keluaran | Struktur dan alur kode |
| Yang diketahui penguji | Input dan output saja | Kode program |
| Teknik di sini | Equivalence partitioning, boundary value | Basis path, cyclomatic complexity |
| Contoh di aplikasi | Login, tambah ruang, kontrol AC | Validasi form tambah jadwal |
