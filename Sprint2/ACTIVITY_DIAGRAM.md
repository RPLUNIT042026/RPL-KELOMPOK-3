<div align="center">

# 🔄 ACTIVITY DIAGRAM
### Smart Classroom Digital Twin System

![Domain](https://img.shields.io/badge/Domain-Smart%20Classroom-06B6D4?style=for-the-badge)
![Architecture](https://img.shields.io/badge/System-Digital%20Twin%20%2B%20IoT-8B5CF6?style=for-the-badge)
![Diagram](https://img.shields.io/badge/UML-Activity%20Diagram-EC4899?style=for-the-badge)
![Year](https://img.shields.io/badge/Year-2026-10B981?style=for-the-badge)

</div>

> **📌 Ringkasan Dokumen:** Activity Diagram ini menggambarkan alur kerja end-to-end antara **Admin/Dosen**, **Sistem Smart Classroom**, **Sensor IoT**, dan **Perangkat IoT**—mulai dari autentikasi akun, pemantauan kondisi ruang kelas secara *real-time*, pembaruan visualisasi *Digital Twin*, penanganan kondisi abnormal, hingga kontrol perangkat dan *logout*.

---

## 1. Activity Diagram Smart Classroom Digital Twin System

> 💡 **Tips Membaca Alur:** Ikuti jalur mulai dari **🟢 Mulai** di *swimlane* `Admin / Dosen`, lalu perhatikan percabangan keputusan (`◆`) pada validasi akun, kondisi ruangan, dan kontrol perangkat.

```mermaid
flowchart TB

    %% =================================
    %% ADMIN / DOSEN
    %% =================================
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
        Z(((🏁 Selesai)))
    end

    %% =================================
    %% SISTEM SMART CLASSROOM
    %% =================================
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

    %% =================================
    %% SENSOR IoT
    %% =================================
    subgraph C["🌡️ SENSOR IoT"]
        direction TB
        C1["🌡️ Membaca suhu dan kelembapan"]
        C2["💡 Membaca intensitas cahaya"]
        C3["📤 Mengirim data sensor"]
    end

    %% =================================
    %% PERANGKAT IoT
    %% =================================
    subgraph D["🔌 PERANGKAT IoT"]
        direction TB
        D1["📥 Menerima perintah sistem"]
        D2["⚡ Menjalankan perintah perangkat"]
        D3["📶 Mengirim status perangkat"]
    end

    %% =================================
    %% ALUR LOGIN
    %% =================================
    S --> A1
    A1 --> A2
    A2 --> B1
    B1 --> B2

    B2 -->|Tidak| B3
    B3 --> A2

    B2 -->|Ya| B4
    B4 --> A3
    A3 --> A4

    %% =================================
    %% ALUR MONITORING
    %% =================================
    A4 -->|Monitoring| A5
    A5 --> B5
    B5 --> C1
    C1 --> C2
    C2 --> C3
    C3 --> B6
    B6 --> B7
    B7 --> B8
    B8 --> A6
    A6 --> B9

    %% =================================
    %% ALUR KONDISI ABNORMAL
    %% =================================
    B9 -->|Tidak Normal| B10
    B10 --> A9
    A9 --> A10
    A10 --> B5

    %% =================================
    %% ALUR KONTROL PERANGKAT
    %% =================================
    B9 -->|Normal| A7
    A7 -->|Ya| A8
    A8 --> B11
    B11 --> D1
    D1 --> D2
    D2 --> D3
    D3 --> B12
    B12 --> B7

    %% =================================
    %% ALUR KELUAR
    %% =================================
    A7 -->|Tidak| A11
    A4 -->|Keluar| A11
    A11 --> Z

    %% =================================
    %% DEFINISI WARNA NODE
    %% =================================
    classDef startState fill:#10B981,stroke:#059669,color:#FFFFFF,stroke-width:3px
    classDef finishState fill:#EF4444,stroke:#DC2626,color:#FFFFFF,stroke-width:3px

    classDef userActivity fill:#EFF6FF,stroke:#2563EB,color:#0F172A,stroke-width:2px
    classDef systemActivity fill:#F3E8FF,stroke:#7C3AED,color:#1E1B4B,stroke-width:2px
    classDef sensorActivity fill:#ECFEFF,stroke:#0891B2,color:#083344,stroke-width:2px
    classDef deviceActivity fill:#FDF2F8,stroke:#DB2777,color:#500724,stroke-width:2px

    classDef decisionNode fill:#FEF3C7,stroke:#D97706,color:#451A03,stroke-width:2.5px
    classDef alertNode fill:#FEE2E2,stroke:#DC2626,color:#7F1D1D,stroke-width:2.5px

    %% =================================
    %% PENERAPAN WARNA NODE
    %% =================================
    class S startState
    class Z finishState
    class A1,A2,A3,A5,A6,A8,A9,A10,A11 userActivity
    class B1,B4,B5,B6,B7,B8,B11,B12 systemActivity
    class B3,B10 alertNode
    class C1,C2,C3 sensorActivity
    class D1,D2,D3 deviceActivity
    class A4,A7,B2,B9 decisionNode

    %% =================================
    %% WARNA SWIMLANE
    %% =================================
    style A fill:#172554,stroke:#3B82F6,stroke-width:2.5px,color:#FFFFFF
    style B fill:#2E1065,stroke:#8B5CF6,stroke-width:2.5px,color:#FFFFFF
    style C fill:#083344,stroke:#06B6D4,stroke-width:2.5px,color:#FFFFFF
    style D fill:#4C0519,stroke:#EC4899,stroke-width:2.5px,color:#FFFFFF

    %% =================================
    %% WARNA GARIS PENGHUBUNG
    %% =================================
    linkStyle default stroke:#94A3B8,stroke-width:2px
```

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
