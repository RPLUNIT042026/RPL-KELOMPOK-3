<div align="center">
  <img src="../assets/UML/1.jpg" width="100%" alt="Smart Classroom Digital Twin System">
</div>

# Activity Diagram — Smart Classroom Digital Twin System

---

## 1. Activity Diagram Sistem

```mermaid
flowchart TD
    Start(["● Mulai"])

    subgraph SW_ADMIN ["🛡️ Administrator (Full Access)"]
        A1["Login Aplikasi (UC-01)"]
        A2{"Pilih Aktivitas"}
        A3["Kelola Ruang & Akun<br/>(UC-02, UC-04)"]
        A4["Kelola Jadwal Kuliah<br/>(UC-03)"]
        A5["Pantau 2D, Simulasi & Analitik<br/>(UC-05 s.d. UC-08)"]
        A6["Logout"]
    end

    subgraph SW_SISTEM ["⚙️ Sistem Smart Classroom"]
        S1["Verifikasi Akun, JWT & RBAC"]
        S2{"Valid?"}
        S3["Simpan / Update Data di DB"]
        S4["Validasi Konflik Jadwal (UC-09)"]
        S5{"Bentrok?"}
        S6["Proses Simulasi Virtual / Analitik<br/>& Perbarui Denah 2D"]
        S7["Ambil Data Ruang, Jadwal &<br/>Denah 2D dari DB"]
    end

    subgraph SW_DOSEN ["👨‍🏫 Dosen (Read-Only)"]
        D1["Login Aplikasi (UC-01)"]
        D2["Buka Ketersediaan Ruang &<br/>Denah 2D (UC-05, UC-06)"]
        D3["Lihat Tampilan Read-Only<br/>& Logout"]
    end

    Stop(["◉ Selesai"])

    %% Alur Login (UC-01)
    Start --> A1
    Start --> D1
    A1 --> S1
    D1 --> S1
    S1 --> S2
    S2 -- "Tidak" --> Start
    S2 -- "Ya (Admin)" --> A2
    S2 -- "Ya (Dosen)" --> D2

    %% Alur Administrator
    A2 -- "Ruang / Akun" --> A3 --> S3 --> A6
    A2 -- "Jadwal" --> A4 --> S4 --> S5
    S5 -- "Ya" --> A4
    S5 -- "Tidak" --> S3
    A2 -- "Simulasi / Analitik" --> A5 --> S6 --> A6
    A2 -- "Keluar" --> A6

    %% Alur Dosen (Read-Only)
    D2 --> S7 --> D3

    %% Selesai
    A6 --> Stop
    D3 --> Stop

    %% Styling
    style SW_ADMIN fill:#F8FAFC,stroke:#94A3B8,stroke-width:1.5px,color:#0F172A
    style SW_SISTEM fill:#F0F9FF,stroke:#38BDF8,stroke-width:1.5px,color:#0F172A
    style SW_DOSEN fill:#F8FAFC,stroke:#94A3B8,stroke-width:1.5px,color:#0F172A

    classDef startEnd fill:#0F172A,color:#FFFFFF,stroke:#38BDF8,stroke-width:2px
    classDef actionAdmin fill:#1E3A8A,color:#FFFFFF,stroke:#60A5FA,stroke-width:1.5px
    classDef actionDosen fill:#0369A1,color:#FFFFFF,stroke:#38BDF8,stroke-width:1.5px
    classDef actionSys fill:#EFF6FF,color:#1E3A8A,stroke:#3B82F6,stroke-width:1.5px
    classDef decision fill:#DBEAFE,color:#0F172A,stroke:#2563EB,stroke-width:1.5px

    class Start,Stop startEnd
    class A1,A3,A4,A5,A6 actionAdmin
    class D1,D2,D3 actionDosen
    class S1,S3,S4,S6,S7 actionSys
    class A2,S2,S5 decision

    linkStyle default stroke:#2563EB,stroke-width:1.75px
```

---

## 2. Keterangan Simbol

| No. | Simbol | Nama Simbol | Keterangan |
|:---:|:---:|---|---|
| 1 | ● | **Initial Node** | Menandai titik awal aktivitas sistem. |
| 2 | ◉ | **Final Node** | Menandai titik akhir aktivitas sistem. |
| 3 | ▯▯▯ | **Swimlane** | Membagi alur aktivitas sesuai peran aktor dan sistem. |
|
