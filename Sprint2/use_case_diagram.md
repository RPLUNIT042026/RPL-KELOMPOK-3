
<div align="center">

# 🎭 USE CASE DIAGRAM
### SMART CLASSROOM DIGITAL TWIN SYSTEM

</div>

```mermaid
flowchart LR

    Admin["🧍 Administrator"]
    Dosen["🧍 Dosen"]
    Pengelola["🧍 Pengelola Fasilitas Kampus"]

    subgraph SYS["SMART CLASSROOM DIGITAL TWIN SYSTEM"]
        direction TB

        UC1(["Mengelola Data Ruang Kelas"])
        UC2(["Mengelola Jadwal Kuliah"])
        UC3(["Validasi Bentrok Jadwal"])
        UC4(["Mengelola Data Pengguna"])
        UC5(["Mengatur Konfigurasi Sistem"])
        UC6(["Melihat Digital Twin Ruang"])
        UC7(["Simulasi Okupansi"])
        UC8(["Melihat Fasilitas Virtual"])
        UC9(["Melihat Ruang dan Jadwal Tersedia"])
        UC10(["Memantau Kondisi Ruang"])
        UC11(["Melihat Analitik Pemakaian Ruang"])

        UC2 -.->|include| UC3
        UC10 -.->|include| UC7
        UC11 -.->|include| UC7
    end

    Admin --- UC1
    Admin --- UC2
    Admin --- UC4
    Admin --- UC5
    Admin --- UC6
    Admin --- UC7
    Admin --- UC8

    Dosen --- UC9
    Dosen --- UC6
    Dosen --- UC8

    Pengelola --- UC6
    Pengelola --- UC7
    Pengelola --- UC10
    Pengelola --- UC11

    classDef actor fill:#dbeafe,stroke:#2563eb,color:#172554,stroke-width:2px;
    classDef usecase fill:#ecfeff,stroke:#0891b2,color:#164e63,stroke-width:1.5px;

    class Admin,Dosen,Pengelola actor;
    class UC1,UC2,UC3,UC4,UC5,UC6,UC7,UC8,UC9,UC10,UC11 usecase;

    style SYS fill:#f0f9ff,stroke:#0284c7,stroke-width:3px,color:#075985
```

---

### Bentuk diagram yang akan ditampilkan

- **Aktor:** Administrator, Dosen, dan Pengelola Fasilitas Kampus.
- **Batas sistem:** kotak besar Smart Classroom Digital Twin System.
- **Use case:** oval berwarna biru muda di dalam batas sistem.
- **Relasi:** garis yang menghubungkan aktor dengan fitur.
- **Include:** garis putus-putus untuk proses yang disertakan dalam use case lainnya.

Kode ini memakai `flowchart`, bukan `usecaseDiagram`, agar lebih kompatibel dengan renderer Mermaid GitHub. Bentuk oval dibuat dengan `(["Nama Use Case"])`, sedangkan kotak sistem menggunakan `subgraph`.

**Cara memasangnya:** ganti kode use case sebelumnya dengan kode di atas, lalu Commit Changes. Seharusnya diagram visual langsung muncul di README GitHub seperti diagram konteks tadi.
