%% ============================================================================
%% SEQUENCE DIAGRAM TERPADU - SMART CLASSROOM DIGITAL TWIN SYSTEM
%% Menggabungkan Alur Utama Sistem + Detail Pengelolaan Ruang Kelas (UC-02)
%%
%% 1. KETERKAITAN LINTAS DOKUMEN (TANPA PERANGKAT KERAS IOT FISIK):
%%    - Aktor (Context & Use Case Diagram):
%%        * Administrator              : Kelola ruang, jadwal, pengguna & konfigurasi
%%        * Dosen                      : Cek ruang tersedia, jadwal, kapasitas & fasilitas virtual
%%        * Pengelola Fasilitas Kampus : Simulasi okupansi, Digital Twin 2D & analitik
%%    - Use Case (Use Case Diagram):
%%        * UC-01 (Login & RBAC), UC-02 (Kelola Ruang), UC-03 (Kelola Jadwal),
%%        * UC-05 (Cek Ruang & Jadwal), UC-06 (Digital Twin 2D), UC-07 (Simulasi),
%%        * UC-08 (Analitik Utilisasi), UC-09 (Validasi Bentrok Otomatis <<include>>)
%%    - Alur Sesi (System Flowchart):
%%        * Login/JWT -> Navigasi Fitur -> Pemrosesan & Tampilan -> Logout
%%
%% 2. HAK AKSES (RBAC):
%%    - Administrator              : Full CRUD ruang, jadwal, akun/role, simulasi & analitik
%%    - Dosen                      : Read-only ruang tersedia, jadwal, kapasitas & fasilitas virtual
%%    - Pengelola Fasilitas Kampus : Monitoring Digital Twin 2D, simulasi okupansi/sensor & analitik
%% ============================================================================

sequenceDiagram
    autonumber
    actor Admin as 🛡️ Administrator
    actor Dosen as 👨‍🏫 Dosen
    actor Fasilitas as 🏢 Pengelola Fasilitas Kampus
    participant FE as 🖥️ Web Frontend
    participant API as ⚙️ Backend API & Service
    participant DB as 🗄️ Database

    %% ------------------------------------------------------------------------
    %% TAHAP 1: LOGIN, VALIDASI KREDENSIAL, PENERBITAN JWT & RBAC (UC-01)
    %% Pengguna memasukkan email & password; sistem memverifikasi akun & role,
    %% menerbitkan token JWT bila valid, lalu membuka Dashboard sesuai hak akses.
    %% ------------------------------------------------------------------------
    Note over Admin,DB: 1. Autentikasi & Hak Akses RBAC (UC-01)
    Admin->>FE: Input email & password pada halaman login
    FE->>API: Kirim permintaan login & validasi kredensial
    API->>DB: Verifikasi akun & hak akses (role) pengguna
    DB-->>API: Kembalikan status akun & role aktif
    alt Kredensial Valid
        API-->>FE: Terbitkan token JWT & izin akses (RBAC)
        FE-->>Admin: Buka Dashboard sesuai hak akses
    else Kredensial Tidak Valid
        API-->>FE: Tolak login (autentikasi gagal)
        FE-->>Admin: Tampilkan pesan autentikasi gagal & kembali ke Login
    end

    %% ------------------------------------------------------------------------
    %% TAHAP 2: PENGELOLAAN RUANG KELAS / CLASSROOM MANAGEMENT (UC-02)
    %% Mencakup muat/filter daftar ruang, tambah ruang baru (cek kode unik &
    %% buat state awal Digital Twin), ubah data/kapasitas (cek kapasitas > 0 &
    %% hitung ulang rasio okupansi), dan hapus/nonaktifkan (cek jadwal aktif ->
    %% sarankan status Maintenance jika masih ada jadwal aktif).
    %% ------------------------------------------------------------------------
    Note over Admin,DB: 2. Pengelolaan Ruang Kelas / Classroom Management (UC-02)
    Admin->>FE: Buka menu Manajemen Ruang Kelas & minta daftar ruang
    FE->>API: Ambil daftar ruang, kapasitas & status fasilitas virtual
    API->>DB: Query data ruang & aset virtual
    DB-->>API: Kembalikan daftar ruang kelas
    API-->>FE: Tampilkan daftar ruang kelas

    alt Cari / Filter Ruangan
        Admin->>FE: Input kata kunci / filter gedung, kapasitas & status
        FE->>API: Kirim parameter pencarian & filter
        API->>DB: Saring data ruang sesuai kriteria
        DB-->>API: Kembalikan data ruang terfilter
        API-->>FE: Perbarui tampilan daftar ruang kelas
    else Tambah Ruang Kelas Baru
        Admin->>FE: Input kode ruang, nama, gedung, lantai, kapasitas & fasilitas
        FE->>API: Kirim data ruang kelas baru
        API->>DB: Cek keunikan kode ruang & validasi input
        DB-->>API: Status keunikan kode ruang
        alt Kode Duplikat / Input Tidak Valid
            API-->>FE: Kembalikan pesan validasi error
            FE-->>Admin: Tampilkan pesan error & tetap di form input
        else Data Valid & Kode Unik
            API->>DB: Simpan ruang baru & buat state awal Digital Twin
            DB-->>API: Konfirmasi ruang tersimpan
            API-->>FE: Kirim notifikasi sukses & data ruang terbaru
            FE-->>Admin: Tampilkan notifikasi sukses & perbarui daftar ruang
        end
    else Ubah Data / Atur Kapasitas
        Admin->>FE: Pilih ruang & ubah atribut / kapasitas ruangan
        FE->>API: Kirim perubahan data & kapasitas
        API->>API: Validasi kapasitas > 0 & format input
        alt Kapasitas / Format Tidak Valid
            API-->>FE: Kembalikan pesan error kapasitas/format
            FE-->>Admin: Tampilkan pesan error validasi
        else Validasi Berhasil
            API->>DB: Perbarui data ruang & hitung ulang rasio okupansi
            DB-->>API: Konfirmasi pembaruan data
            API-->>FE: Kirim notifikasi sukses & state ruang baru
            FE-->>Admin: Perbarui informasi ruang & rasio okupansi
        end
    else Hapus / Nonaktifkan Ruang Kelas
        Admin->>FE: Pilih aksi hapus / nonaktifkan ruang
        FE->>API: Kirim permintaan hapus/nonaktifkan ruang
        API->>DB: Cek apakah ada jadwal aktif pada ruang tersebut
        DB-->>API: Status jadwal aktif ruangan
        alt Masih Ada Jadwal Aktif
            API-->>FE: Tolak hapus permanen & sarankan status Maintenance
            FE-->>Admin: Tampilkan peringatan jadwal aktif & saran Maintenance
        else Tidak Ada Jadwal Aktif
            API->>DB: Nonaktifkan / hapus data ruang dari daftar aktif
            DB-->>API: Konfirmasi penghapusan/penonaktifan
            API-->>FE: Kirim notifikasi sukses
            FE-->>Admin: Perbarui daftar ruang kelas aktif
        end
    end

    %% ------------------------------------------------------------------------
    %% TAHAP 3: KELOLA JADWAL KULIAH + VALIDASI BENTROK OTOMATIS (UC-03 & UC-09)
    %% Administrator menyusun jadwal kuliah; sistem memeriksa hak akses dan
    %% otomatis menjalankan UC-09 (<<include>>) untuk mencegah bentrok ruang/dosen
    %% pada rentang waktu yang sama sebelum menyimpan ke database.
    %% ------------------------------------------------------------------------
    Note over Admin,DB: 3. Kelola Jadwal & Validasi Bentrok Otomatis (UC-03 -> UC-09)
    Admin->>FE: Input data jadwal kuliah (mata kuliah, dosen, waktu, ruang)
    FE->>API: Kirim data jadwal kuliah (sertakan token JWT)
    API->>API: Cek otorisasi RBAC & jalankan UC-09 (validasi konflik jadwal)
    API->>DB: Cek bentrok jadwal ruang, dosen, hari & jam
    DB-->>API: Kembalikan hasil pengecekan konflik
    alt Jadwal Bentrok
        API-->>FE: Tolak simpan & kirim pesan bentrok jadwal
        FE-->>Admin: Tampilkan peringatan jadwal bentrok
    else Tidak Ada Bentrok
        API->>DB: Simpan jadwal kuliah & perbarui status jadwal ruang
        DB-->>API: Konfirmasi penyimpanan jadwal berhasil
        API-->>FE: Kirim status sukses, informasi jadwal & status sistem
        FE-->>Admin: Tampilkan konfirmasi & informasi jadwal di layar
    end

    %% ------------------------------------------------------------------------
    %% TAHAP 4: CEK RUANG TERSEDIA, JADWAL & FASILITAS VIRTUAL (UC-05 & UC-06)
    %% Dosen meminta informasi ruang & jadwal; sistem mengambil data ruang
    %% kosong/terjadwal, kapasitas, serta status fasilitas virtual (lampu, AC,
    %% proyektor) lalu menampilkannya kepada Dosen.
    %% ------------------------------------------------------------------------
    Note over Dosen,DB: 4. Cek Ruang Tersedia, Jadwal & Fasilitas Virtual (UC-05 & UC-06)
    Dosen->>FE: Minta info ruang tersedia, jadwal, kapasitas & fasilitas virtual
    FE->>API: Kirim permintaan data ruang & jadwal (sertakan token JWT)
    API->>DB: Ambil data ruang, jadwal aktif, kapasitas & aset virtual
    DB-->>API: Kembalikan data ruang, jadwal & fasilitas virtual
    API-->>FE: Kirim daftar ruang tersedia, jadwal, kapasitas & fasilitas virtual
    FE-->>Dosen: Tampilkan informasi ruang & jadwal pada antarmuka Dosen

    %% ------------------------------------------------------------------------
    %% TAHAP 5: SIMULASI OKUPANSI, DIGITAL TWIN 2D & ANALITIK (UC-06, UC-07, UC-08)
    %% Pengelola Fasilitas Kampus menjalankan simulasi okupansi & perangkat
    %% lunak (tanpa IoT fisik); sistem menghitung status kosong/terisi,
    %% memperbarui analitik jam sibuk & utilisasi, lalu menampilkannya.
    %% ------------------------------------------------------------------------
    Note over Fasilitas,DB: 5. Simulasi Okupansi, Digital Twin 2D & Analitik (UC-06, UC-07, UC-08)
    Fasilitas->>FE: Jalankan simulasi okupansi & sensor virtual (UC-07)
    FE->>API: Kirim parameter simulasi jumlah peserta & kondisi ruang
    API->>API: Hitung status kosong/terisi, respons sensor virtual & utilisasi
    API->>DB: Simpan hasil simulasi & perbarui metrik jam sibuk/okupansi
    DB-->>API: Kembalikan state Digital Twin & data analitik terbaru
    API-->>FE: Kirim status ruang, simulasi okupansi & analitik pemakaian
    FE-->>Fasilitas: Tampilkan Digital Twin 2D, okupansi & grafik analitik (UC-06 & UC-08)

    %% ------------------------------------------------------------------------
    %% TAHAP 6: LOGOUT & PEMBERSIHAN SESI (sesuai System Flowchart)
    %% Pengguna memilih Logout; sistem menginvalidasi token/sesi, membersihkan
    %% state aplikasi, dan mengarahkan kembali ke halaman Login.
    %% ------------------------------------------------------------------------
    Note over Admin,DB: 6. Logout & Pengakhiran Sesi
    Admin->>FE: Pilih menu Logout
    FE->>API: Kirim permintaan akhiri sesi
    API-->>FE: Konfirmasi sesi diakhiri
    FE->>FE: Hapus token & bersihkan state aplikasi
    FE-->>Admin: Arahkan kembali ke halaman Login
