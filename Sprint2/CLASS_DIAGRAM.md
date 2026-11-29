
# CLASS DIAGRAM
## Smart Classroom Digital Twin System

Class Diagram ini menggambarkan struktur kelas, atribut, method, serta hubungan antarobjek dalam sistem Smart Classroom Digital Twin.

```mermaid
classDiagram
direction TB

class Pengguna {
  +int idPengguna
  +string nama
  +string email
  +string passwordHash
  +string role
  +string status
  +login()
  +logout()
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
}

class ValidasiJadwal {
  +cekKonflikRuang()
  +cekKonflikDosen()
  +validasiWaktu()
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
}

Pengguna <|-- Administrator
Pengguna <|-- Dosen
Pengguna <|-- PengelolaFasilitas

Dosen "1" --> "0..*" JadwalKuliah : mengajar
MataKuliah "1" --> "0..*" JadwalKuliah : memiliki
RuangKelas "1" --> "0..*" JadwalKuliah : digunakan

RuangKelas "1" *-- "0..*" PerangkatVirtual : memiliki
RuangKelas "1" --> "0..*" SimulasiOkupansi : disimulasikan
SimulasiOkupansi "1" *-- "0..*" DataSensor : menghasilkan

JadwalKuliah ..> ValidasiJadwal : divalidasi
AuthService ..> Pengguna : autentikasi

AnalitikUtilisasi ..> RuangKelas : mengambil data
AnalitikUtilisasi ..> JadwalKuliah : menganalisis
AnalitikUtilisasi ..> SimulasiOkupansi : mengolah

Administrator ..> RuangKelas : mengelola
Administrator ..> JadwalKuliah : mengelola
Administrator ..> Pengguna : mengelola

PengelolaFasilitas ..> SimulasiOkupansi : menjalankan
PengelolaFasilitas ..> PerangkatVirtual : memantau
PengelolaFasilitas ..> AnalitikUtilisasi : melihat

Dosen ..> RuangKelas : melihat ketersediaan
Dosen ..> PerangkatVirtual : memantau

classDef navy fill:#142D4E,color:#FFFFFF,stroke:#315B89
classDef actor fill:#1C3F68,color:#FFFFFF,stroke:#527EAE
classDef service fill:#DCE8F6,color:#142D4E,stroke:#315B89

class Pengguna,RuangKelas,JadwalKuliah,MataKuliah,PerangkatVirtual,SimulasiOkupansi,DataSensor navy
class Administrator,Dosen,PengelolaFasilitas actor
class ValidasiJadwal,AnalitikUtilisasi,AuthService service
```
