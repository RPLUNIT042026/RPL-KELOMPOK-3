# CLASS DIAGRAM
## Smart Classroom Digital Twin System

Class Diagram ini menggambarkan struktur kelas, atribut, method, serta hubungan antarobjek dalam sistem Smart Classroom Digital Twin.

```mermaid
classDiagram
direction TB

class Pengguna {
    <<abstract>>
    +int idPengguna
    +string nama
    +string email
    +string passwordHash
    +string role
    +string status
    +login()
    +logout()
    +lihatDashboard()
}

class Administrator {
    +kelolaDataRuang()
    +kelolaJadwal()
    +kelolaAkun()
    +jalankanSimulasi()
    +lihatAnalitik()
}

class Dosen {
    +lihatJadwal()
    +cekKetersediaanRuang()
    +pantauFasilitas()
}

class PengelolaFasilitas {
    +pantauDigitalTwin()
    +jalankanSimulasi()
    +lihatAnalitik()
}

class RuangKelas {
    +int idRuang
    +string namaRuang
    +int kapasitas
    +string lokasi
    +string statusRuang
    +tambahRuang()
    +ubahRuang()
    +hapusRuang()
    +cekKapasitas()
}

class JadwalKuliah {
    +int idJadwal
    +date tanggal
    +time jamMulai
    +time jamSelesai
    +string status
    +buatJadwal()
    +ubahJadwal()
    +hapusJadwal()
}

class MataKuliah {
    +int idMataKuliah
    +string namaMataKuliah
    +string kodeMataKuliah
    +int sks
    +lihatDetail()
}

class PerangkatVirtual {
    +int idPerangkat
    +string namaPerangkat
    +string jenisPerangkat
    +string statusPerangkat
    +ubahStatus()
    +lihatStatus()
}

class SimulasiOkupansi {
    +int idSimulasi
    +int jumlahPengguna
    +datetime waktuSimulasi
    +string statusSimulasi
    +mulaiSimulasi()
    +ubahJumlahPengguna()
    +hitungOkupansi()
    +hentikanSimulasi()
}

class DataSensor {
    +int idSensor
    +string jenisSensor
    +float nilaiSensor
    +datetime waktuPerekaman
    +string statusSensor
    +rekamData()
    +perbaruiStatus()
}

class ValidasiJadwal {
    +cekKonflikRuang()
    +cekKonflikDosen()
    +validasiWaktu()
    +tampilkanHasilValidasi()
}

class AnalitikUtilisasi {
    +hitungTingkatUtilisasi()
    +hitungJamSibuk()
    +hitungKeterisian()
    +tampilkanGrafik()
}

class AuthService {
    +verifikasiKredensial()
    +generateJWT()
    +validasiToken()
    +cekHakAkses()
    +logout()
}

%% INHERITANCE
Pengguna <|-- Administrator
Pengguna <|-- Dosen
Pengguna <|-- PengelolaFasilitas

%% ASSOCIATION
Dosen "1" --> "0..*" JadwalKuliah : mengajar
MataKuliah "1" --> "0..*" JadwalKuliah : memiliki
RuangKelas "1" --> "0..*" JadwalKuliah : digunakan

%% COMPOSITION
RuangKelas "1" *-- "0..*" PerangkatVirtual : memiliki
SimulasiOkupansi "1" *-- "0..*" DataSensor : menghasilkan

%% SIMULATION RELATIONSHIP
RuangKelas "1" --> "0..*" SimulasiOkupansi : disimulasikan

%% DEPENDENCY
JadwalKuliah ..> ValidasiJadwal : divalidasi
AuthService ..> Pengguna : autentikasi
AnalitikUtilisasi ..> RuangKelas : mengambil data
AnalitikUtilisasi ..> JadwalKuliah : menganalisis
AnalitikUtilisasi ..> SimulasiOkupansi : mengolah

%% ADMINISTRATOR ACCESS
Administrator ..> RuangKelas : mengelola
Administrator ..> JadwalKuliah : mengelola
Administrator ..> Pengguna : mengelola

%% FACILITY MANAGER ACCESS
PengelolaFasilitas ..> SimulasiOkupansi : menjalankan
PengelolaFasilitas ..> PerangkatVirtual : memantau
PengelolaFasilitas ..> AnalitikUtilisasi : melihat

%% LECTURER ACCESS
Dosen ..> RuangKelas : melihat ketersediaan
Dosen ..> PerangkatVirtual : memantau

%% NAVY BLUE STYLING
classDef navy fill:#142D4E,color:#FFFFFF,stroke:#315B89,stroke-width:2px;
classDef actor fill:#1C3F68,color:#FFFFFF,stroke:#527EAE,stroke-width:2px;
classDef service fill:#DCE8F6,color:#142D4E,stroke:#315B89,stroke-width:2px;

class Pengguna,RuangKelas,JadwalKuliah,MataKuliah,PerangkatVirtual,SimulasiOkupansi,DataSensor navy;
class Administrator,Dosen,PengelolaFasilitas actor;
class ValidasiJadwal,AnalitikUtilisasi,AuthService service;
```
