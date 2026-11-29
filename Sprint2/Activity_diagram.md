# 🔄 ACTIVITY DIAGRAM
# SMART CLASSROOM DIGITAL TWIN SYSTEM

Activity Diagram menggambarkan alur aktivitas pengguna dan sistem dalam melakukan login, monitoring kondisi ruang kelas, pengelolaan perangkat IoT, serta deteksi kondisi ruangan secara digital.

## 1. Activity Diagram Smart Classroom Digital Twin System

```mermaid
flowchart TB

    subgraph A["ADMIN / DOSEN"]
        direction TB
        S((Mulai))
        A1[ Membuka aplikasi Smart Classroom ]
        A2[ Memasukkan username dan password ]
        A3[ Membuka Dashboard ]
        A4{Memilih aktivitas}
        A5[Memilih ruang kelas]
        A6[Melihat visualisasi Digital Twin]
        A7{Ingin mengontrol perangkat?}
        A8[Memilih perangkat kelas]
        A9[Memeriksa notifikasi]
        A10[Melakukan tindakan perbaikan]
        A11[Logout]
        END(((Selesai)))
    end

    subgraph B["SISTEM SMART CLASSROOM"]
        direction TB
        B1[Memvalidasi akun]
        B2{Login valid?}
        B3[Menampilkan pesan kesalahan]
        B4[Menampilkan Dashboard]
        B5[Meminta data sensor IoT]
        B6[Menerima dan memproses data]
        B7[Memperbarui model Digital Twin]
        B8[Menampilkan kondisi ruang kelas]
        B9{Kondisi ruangan normal?}
        B10[Mengirim notifikasi peringatan]
        B11[Memproses perintah perangkat]
        B12[Memperbarui status perangkat]
    end

    subgraph C["SENSOR IoT"]
        direction TB
        C1[Membaca suhu dan kelembapan]
        C2[Membaca intensitas cahaya]
        C3[Mengirim data sensor]
    end

    subgraph D["PERANGKAT IoT"]
        direction TB
        D1[Menerima perintah sistem]
        D2[Menjalankan perintah perangkat]
        D3[Mengirim status perangkat]
    end

    S --> A1
    A1 --> A2
    A2 --> B1
    B1 --> B2

    B2 -->|Tidak| B3
    B3 --> A2

    B2 -->|Ya| B4
    B4 --> A3
    A3 --> A4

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

    B9 -->|Tidak Normal| B10
    B10 --> A9
    A9 --> A10
    A10 --> B5

    B9 -->|Normal| A7
    A7 -->|Ya| A8
    A8 --> B11
    B11 --> D1
    D1 --> D2
    D2 --> D3
    D3 --> B12
    B12 --> B7

    A7 -->|Tidak| A11
    A4 -->|Keluar| A11
    A11 --> END
```

## 2. Keterangan Simbol Activity Diagram

| No. | Nama Simbol | Bentuk / Sintaks Mermaid | Keterangan |
|---|---|---|---|
| 1 | Start State | `A((Mulai))` | Menandai awal aktivitas. |
| 2 | End State | `A(((Selesai)))` | Menandai akhir aktivitas. |
| 3 | Swimlane | `subgraph Nama ... end` | Membagi aktivitas berdasarkan aktor atau bagian sistem. |
| 4 | Activity | `A[ Aktivitas ]` | Menunjukkan kegiatan yang dilakukan. |
| 5 | Decision | `A{Kondisi?}` | Menunjukkan percabangan keputusan. |
| 6 | Transition | `A --> B` | Menunjukkan arah alur aktivitas. |
| 7 | Fork / Join | Bar tebal UML | Menunjukkan aktivitas paralel. |

**Catatan:** Mermaid menggunakan bentuk flowchart untuk mendekati notasi UML Activity Diagram. Swimlane dibuat menggunakan subgraph. Simbol Fork/Join UML tidak direpresentasikan secara persis oleh Mermaid.

## 3. Aktor yang Terlibat

| No. | Aktor | Keterangan |
|---|---|---|
| 1 | Admin | Mengelola dan memantau ruang kelas serta perangkat. |
| 2 | Dosen | Mengakses dashboard dan melihat kondisi ruang kelas. |
| 3 | Sistem Smart Classroom | Memproses data dan memperbarui Digital Twin. |
| 4 | Sensor IoT | Mengambil data suhu, kelembapan, dan pencahayaan. |
| 5 | Perangkat IoT | Menjalankan perintah pengendalian perangkat kelas. |


