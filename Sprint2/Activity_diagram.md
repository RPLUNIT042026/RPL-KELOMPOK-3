# 🔄 ACTIVITY DIAGRAM
# SMART CLASSROOM DIGITAL TWIN SYSTEM

Activity Diagram ini menggambarkan alur aktivitas Admin/Dosen dan sistem dalam melakukan login, monitoring kondisi ruang kelas, visualisasi Digital Twin, pengelolaan perangkat IoT, serta deteksi kondisi lingkungan ruang kelas secara digital.

Diagram menggunakan konsep **swimlane** untuk memisahkan aktivitas berdasarkan aktor dan komponen sistem, dengan tema visual **Modern Navy Blue & Smart Technology**.

---

## 1. Activity Diagram Smart Classroom Digital Twin System

```mermaid
flowchart TB

    %% =========================
    %% SWIMLANE ADMIN / DOSEN
    %% =========================
    subgraph A["👨‍💼 ADMIN / DOSEN"]
        direction TB
        S((🚀 Mulai))
        A1["🌐 Membuka aplikasi Smart Classroom"]
        A2["🔐 Memasukkan username dan password"]
        A3["📊 Membuka Dashboard"]
        A4{"🎯 Memilih aktivitas"}
        A5["🏫 Memilih ruang kelas"]
        A6["🖥️ Melihat visualisasi Digital Twin"]
        A7{"🎮 Ingin mengontrol perangkat?"}
        A8["💡 Memilih perangkat kelas"]
        A9["🔔 Memeriksa notifikasi"]
        A10["🛠️ Melakukan tindakan perbaikan"]
        A11["🚪 Logout"]
        END(((🏁 Selesai)))
    end

    %% =========================
    %% SWIMLANE SISTEM
    %% =========================
    subgraph B["⚙️ SISTEM SMART CLASSROOM"]
        direction TB
        B1["🔎 Memvalidasi akun"]
        B2{"Akun valid?"}
        B3["❌ Menampilkan pesan kesalahan"]
        B4["📋 Menampilkan Dashboard"]
        B5["📡 Meminta data sensor IoT"]
        B6["⚙️ Menerima dan memproses data"]
        B7["🔄 Memperbarui model Digital Twin"]
        B8["📈 Menampilkan kondisi ruang kelas"]
        B9{"Kondisi ruangan normal?"}
        B10["⚠️ Mengirim notifikasi peringatan"]
        B11["🎛️ Memproses perintah perangkat"]
        B12["✅ Memperbarui status perangkat"]
    end

    %% =========================
    %% SWIMLANE SENSOR IoT
    %% =========================
    subgraph C["🌡️ SENSOR IoT"]
        direction TB
        C1["🌡️ Membaca suhu dan kelembapan"]
        C2["💡 Membaca intensitas cahaya"]
        C3["📤 Mengirim data sensor"]
    end

    %% =========================
    %% SWIMLANE PERANGKAT IoT
    %% =========================
    subgraph D["🔌 PERANGKAT IoT"]
        direction TB
        D1["📥 Menerima perintah sistem"]
        D2["⚡ Menjalankan perintah perangkat"]
        D3["📶 Mengirim status perangkat"]
    end

    %% =========================
    %% ALUR LOGIN
    %% =========================
    S --> A1
    A1 --> A2
    A2 --> B1
    B1 --> B2

    B2 -->|❌ Tidak valid| B3
    B3 --> A2

    B2 -->|✅ Valid| B4
    B4 --> A3
    A3 --> A4

    %% =========================
    %% ALUR MONITORING
    %% =========================
    A4 -->|📊 Monitoring| A5
    A5 --> B5
    B5 --> C1
    C1 --> C2
    C2 --> C3
    C3 --> B6
    B6 --> B7
    B7 --> B8
    B8 --> A6
    A6 --> B9

    %% =========================
    %% ALUR KONDISI ABNORMAL
    %% =========================
    B9 -->|⚠️ Tidak Normal| B10
    B10 --> A9
    A9 --> A10
    A10 --> B5

    %% =========================
    %% ALUR KONTROL PERANGKAT
    %% =========================
    B9 -->|✅ Normal| A7
    A7 -->|Ya| A8
    A8 --> B11
    B11 --> D1
    D1 --> D2
    D2 --> D3
    D3 --> B12
    B12 --> B7

    %% =========================
    %% ALUR KELUAR
    %% =========================
    A7 -->|Tidak| A11
    A4 -->|🚪 Keluar| A11
    A11 --> END

    %% =========================
    %% CLASS DEFINITIONS
    %% =========================
    classDef start fill:#10B981,stroke:#047857,color:#FFFFFF,stroke-width:3px;
    classDef end fill:#EF4444,stroke:#B91C1C,color:#FFFFFF,stroke-width:3px;

    classDef user fill:#DBEAFE,stroke:#3B82F6,color:#172554,stroke-width:1.5px;
    classDef system fill:#C7D9F5,stroke:#315B91,color:#102B50,stroke-width:1.5px;
    classDef sensor fill:#CFFAFE,stroke:#0891B2,color:#164E63,stroke-width:1.5px;
    classDef device fill:#DDE5FF,stroke:#6366F1,color:#312E81,stroke-width:1.5px;

    classDef decision fill:#FEF3C7,stroke:#D97706,color:#78350F,stroke-width:2px;
    classDef alert fill:#FEE2E2,stroke:#DC2626,color:#7F1D1D,stroke-width:2px;

    %% =========================
    %% NODE COLORING
    %% =========================
    class S start;
    class END end;

    class A1,A2,A3,A5,A6,A8,A9,A10,A11 user;

    class B1,B4,B5,B6,B7,B8,B11,B12 system;

    class B3,B10 alert;

    class C1,C2,C3 sensor;

    class D1,D2,D3 device;

    class A4,A7,B2,B9 decision;

    %% =========================
    %% SWIMLANE STYLING
    %% =========================
    style A fill:#142B49,stroke:#477CB8,stroke-width:2px,color:#FFFFFF;
    style B fill:#172D50,stroke:#638BC4,stroke-width:2px,color:#FFFFFF;
    style C fill:#123B4C,stroke:#36A5B5,stroke-width:2px,color:#FFFFFF;
    style D fill:#202D57,stroke:#7389D6,stroke-width:2px,color:#FFFFFF;

    %% =========================
    %% FLOW LINE STYLING
    %% =========================
    linkStyle default stroke:#779BC5,stroke-width:1.8px;
```

---

## 2. Keterangan Simbol Activity Diagram

Keterangan simbol pada Activity Diagram Smart Classroom Digital Twin System ditampilkan menggunakan simbol visual dan warna untuk mempermudah pemahaman alur sistem.

| No. | Simbol | Nama Simbol | Warna | Keterangan |
|:---:|:---:|---|---|---|
| 1 | 🟢 `((Start))` | **Start State** | Hijau | Menandai titik awal aktivitas atau proses sistem. |
| 2 | 🔴 `(((End)))` | **End State** | Merah | Menandai berakhirnya aktivitas atau proses sistem. |
| 3 | 🔵 `Subgraph` | **Swimlane** | Navy Blue | Membagi aktivitas berdasarkan aktor atau komponen sistem. |
| 4 | 🔷 `[Activity]` | **Activity** | Biru | Menunjukkan kegiatan atau proses yang dilakukan aktor maupun sistem. |
| 5 | 🟡 `{Decision}` | **Decision** | Kuning | Menunjukkan percabangan alur berdasarkan kondisi tertentu. |
| 6 | ➡️ `A --> B` | **Transition** | Biru | Menunjukkan arah perpindahan dari satu aktivitas ke aktivitas lainnya. |
| 7 | ▰ `Fork / Join` | **Fork / Join** | Biru tua | Menunjukkan pemisahan atau penggabungan aktivitas paralel. |

### 🎨 Color Legend

| Warna | Fungsi |
|---|---|
| 🟦 Navy Blue | Swimlane / area aktor dan sistem |
| 🔵 Soft Blue | Aktivitas Admin dan Dosen |
| 🔷 Light Blue | Aktivitas Sistem Smart Classroom |
| 🩵 Cyan | Aktivitas Sensor IoT |
| 🟪 Indigo | Aktivitas Perangkat IoT |
| 🟡 Yellow | Decision / percabangan |
| 🟠 Soft Orange | Notifikasi atau kondisi peringatan |
| 🟢 Green | Start State |
| 🔴 Red | End State / kondisi error |

> **Catatan:** Mermaid menggunakan flowchart untuk mendekati notasi UML Activity Diagram. Swimlane direpresentasikan menggunakan `subgraph`, sedangkan simbol Fork/Join UML berupa bar tebal tidak direpresentasikan secara persis oleh Mermaid.

---

## 3. Aktor yang Terlibat

Aktor dan komponen yang berinteraksi pada Smart Classroom Digital Twin System terdiri dari Admin, Dosen, Sistem Smart Classroom, Sensor IoT, dan Perangkat IoT.

| No. | Ikon | Aktor | Keterangan |
|:---:|:---:|---|---|
| 1 | 👨‍💼 | **Admin** | Mengelola sistem, memantau ruang kelas, mengakses dashboard, serta mengontrol perangkat IoT. |
| 2 | 👨‍🏫 | **Dosen** | Mengakses dashboard, melihat visualisasi Digital Twin, memantau kondisi ruang kelas, dan mengontrol perangkat sesuai kebutuhan. |
| 3 | ⚙️ | **Sistem Smart Classroom** | Memvalidasi login, mengolah data sensor, memperbarui model Digital Twin, menampilkan kondisi ruangan, serta memproses perintah perangkat. |
| 4 | 🌡️ | **Sensor IoT** | Mengukur suhu, kelembapan, dan intensitas cahaya serta mengirimkan data ke sistem. |
| 5 | 🔌 | **Perangkat IoT** | Menerima perintah dari sistem, menjalankan kontrol perangkat kelas, dan mengirimkan status perangkat. |

---

## 4. Alur Utama Sistem

### 🔐 A. Login

Admin atau Dosen membuka aplikasi Smart Classroom, memasukkan username dan password, kemudian sistem memvalidasi akun.

- Jika akun tidak valid, sistem menampilkan pesan kesalahan dan pengguna diminta memasukkan ulang akun.
- Jika akun valid, sistem menampilkan Dashboard.

### 📊 B. Monitoring Ruang Kelas

Pengguna memilih ruang kelas yang ingin dimonitor.

Sistem meminta data sensor IoT, kemudian sensor membaca:

- 🌡️ Suhu
- 💧 Kelembapan
- 💡 Intensitas cahaya

Data sensor dikirim ke sistem untuk diproses dan digunakan dalam memperbarui model Digital Twin.

Dashboard menampilkan visualisasi kondisi ruang kelas secara digital.

### ⚠️ C. Deteksi Kondisi Ruangan

Sistem melakukan evaluasi terhadap kondisi ruangan.

- Jika kondisi tidak normal, sistem mengirimkan notifikasi peringatan kepada pengguna.
- Pengguna memeriksa notifikasi dan melakukan tindakan perbaikan.
- Sistem kembali melakukan monitoring untuk mengetahui perubahan kondisi ruangan.

### 🎮 D. Kontrol Perangkat IoT

Jika kondisi ruangan normal, pengguna dapat memilih apakah ingin mengontrol perangkat.

- Jika ingin mengontrol perangkat, pengguna memilih perangkat kelas.
- Sistem memproses perintah kontrol.
- Perangkat IoT menjalankan perintah.
- Perangkat mengirimkan status terbaru kepada sistem.
- Sistem memperbarui status perangkat dan model Digital Twin.

### 🚪 E. Logout

Pengguna dapat memilih keluar dari sistem melalui menu Logout atau memilih aktivitas Keluar pada Dashboard.

Sistem mengakhiri aktivitas dan proses selesai.

---

## 5. Desain Visual Diagram

Diagram menggunakan konsep **Modern Navy Blue – Smart Technology** dengan kombinasi warna sebagai berikut:

| Elemen | Warna | Hex Code |
|---|---|---|
| Background Swimlane Admin | Navy Blue | `#142B49` |
| Background Swimlane Sistem | Dark Blue | `#172D50` |
| Background Swimlane Sensor | Dark Teal | `#123B4C` |
| Background Swimlane Perangkat | Deep Indigo | `#202D57` |
| Aktivitas Pengguna | Soft Blue | `#DBEAFE` |
| Aktivitas Sistem | Light Blue | `#C7D9F5` |
| Aktivitas Sensor | Cyan | `#CFFAFE` |
| Aktivitas Perangkat | Soft Indigo | `#DDE5FF` |
| Decision | Soft Yellow | `#FEF3C7` |
| Alert | Soft Red | `#FEE2E2` |
| Start | Green | `#10B981` |
| End | Red | `#EF4444` |
| Transition | Blue Gray | `#779BC5` |

---

**Dokumentasi Activity Diagram Smart Classroom Digital Twin System**

*System Workflow · IoT Monitoring · Digital Twin Visualization · Device Control*
