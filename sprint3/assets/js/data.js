// Data Dummy Simulasi — Program Studi Informatika, FST Universitas Samudra (UNSAM)

const INITIAL_USERS = [
  {
    id: 1,
    name: "Agil, S.Kom",
    email: "admin@kampus.ac.id",
    password: "123", // Untuk demo juga menerima "admin123"
    role: "Administrator"
  },
  {
    id: 2,
    name: "Cut Alna Fadhilla, S.Kom., M.Sc.",
    email: "dosen@kampus.ac.id", // Akun demo Read-Only (cutalnafadhilla@unsam.ac.id)
    password: "123", // Untuk demo juga menerima "dosen123"
    role: "Dosen"
  },
  {
    id: 3,
    name: "Liza Fitria, S.ST., M.T.",
    email: "lizafitria@unsam.ac.id",
    password: "123",
    role: "Dosen"
  },
  {
    id: 4,
    name: "Ahmad Ihsan, S.T., M.T.",
    email: "ahmadihsan@unsam.ac.id",
    password: "123",
    role: "Dosen"
  },
  {
    id: 5,
    name: "Munawir, S.ST., M.T.",
    email: "munawir@unsam.ac.id",
    password: "123",
    role: "Dosen"
  },
  {
    id: 6,
    name: "Khairul Muttaqin, S.ST., M.Kom.",
    email: "khairulmuttaqin@unsam.ac.id",
    password: "123",
    role: "Dosen"
  },
  {
    id: 7,
    name: "Rizalul Akram, S.T., M.Kom.",
    email: "rizalulakram@unsam.ac.id",
    password: "123",
    role: "Dosen"
  },
  {
    id: 8,
    name: "Nurul Fadillah, S.ST., M.T.",
    email: "nurulfadillah@unsam.ac.id",
    password: "123",
    role: "Dosen"
  },
  {
    id: 9,
    name: "Mahara Bengi, S.T., M.Kom.",
    email: "maharabengi@unsam.ac.id",
    password: "123",
    role: "Dosen"
  },
  {
    id: 10,
    name: "M. Khairul Anam, S.Kom., M.Kom.",
    email: "khairulanam@unsam.ac.id",
    password: "123",
    role: "Dosen"
  },
  {
    id: 11,
    name: "Alfa Saleh, S.Kom., M.Kom.",
    email: "alfasaleh@unsam.ac.id",
    password: "123",
    role: "Dosen"
  },
  {
    id: 12,
    name: "Ade Zulkarnain Hasibuan, S.T., M.Kom.",
    email: "adezulhsb@unsam.ac.id",
    password: "123",
    role: "Dosen"
  },
  {
    id: 13,
    name: "Irwanda Syahputra, S.T., M.Kom.",
    email: "irwanda.syahputra@unsam.ac.id",
    password: "123",
    role: "Dosen"
  },
  {
    id: 14,
    name: "Rahmad Bahri, S.Kom., M.Kom.",
    email: "rahmadbahri@unsam.ac.id",
    password: "123",
    role: "Dosen"
  },
  {
    id: 15,
    name: "Rahman Pradipta, S.Kom., M.Kom.",
    email: "rahman.pradipta@unsam.ac.id",
    password: "123",
    role: "Dosen"
  },
  {
    id: 16,
    name: "Chicha Rizka Gunawan, S.Kom., M.Kom.",
    email: "chicharizka@unsam.ac.id",
    password: "123",
    role: "Dosen"
  },
  {
    id: 17,
    name: "Defy Syafira, S.T., M.Kom.",
    email: "defysyafira@unsam.ac.id",
    password: "123",
    role: "Dosen"
  }
];

const INITIAL_ROOMS = [
  // Ruang Kegiatan Belajar Mengajar (FST201 - FST205)
  {
    id: "FST201",
    name: "Kelas FST201",
    floor: "Gedung FST - Lantai 2 (Ruang KBM)",
    capacity: 40,
    currentOccupancy: 34,
    facilities: { lamp: true, ac: true, projector: true }
  },
  {
    id: "FST202",
    name: "Kelas FST202",
    floor: "Gedung FST - Lantai 2 (Ruang KBM)",
    capacity: 40,
    currentOccupancy: 28,
    facilities: { lamp: true, ac: true, projector: true }
  },
  {
    id: "FST203",
    name: "Kelas FST203",
    floor: "Gedung FST - Lantai 2 (Ruang KBM)",
    capacity: 35,
    currentOccupancy: 0,
    facilities: { lamp: false, ac: false, projector: false }
  },
  {
    id: "FST204",
    name: "Kelas FST204",
    floor: "Gedung FST - Lantai 2 (Ruang KBM)",
    capacity: 35,
    currentOccupancy: 0,
    facilities: { lamp: false, ac: false, projector: false }
  },
  {
    id: "FST205",
    name: "Kelas FST205",
    floor: "Gedung FST - Lantai 2 (Ruang KBM)",
    capacity: 40,
    currentOccupancy: 30,
    facilities: { lamp: true, ac: true, projector: false }
  },

  // Laboratorium & Ruang Praktik Informatika UNSAM
  {
    id: "LAB-DASAR",
    name: "Laboratorium Dasar",
    floor: "Gedung FST - Ruang Praktikum",
    capacity: 32,
    currentOccupancy: 26,
    facilities: { lamp: true, ac: true, projector: true }
  },
  {
    id: "LAB-JARKOM",
    name: "Kelas Lab Jaringan",
    floor: "Gedung FST - Ruang Praktikum",
    capacity: 30,
    currentOccupancy: 24,
    facilities: { lamp: true, ac: true, projector: true }
  },
  {
    id: "LAB-RPL",
    name: "Kelas Lab Rekayasa Perangkat Lunak",
    floor: "Gedung FST - Ruang Praktikum",
    capacity: 30,
    currentOccupancy: 34, // Contoh kondisi Over-Capacity
    facilities: { lamp: true, ac: true, projector: true }
  },
  {
    id: "LAB-MM",
    name: "Kelas Lab Multimedia",
    floor: "Gedung FST - Ruang Praktikum",
    capacity: 30,
    currentOccupancy: 0,
    facilities: { lamp: false, ac: false, projector: false }
  },
  {
    id: "LAB-CV",
    name: "Kelas Lab Komputer Vision",
    floor: "Gedung FST - Ruang Praktikum",
    capacity: 28,
    currentOccupancy: 22,
    facilities: { lamp: true, ac: true, projector: true }
  }
];

const INITIAL_COURSES = [
  { code: "IF301", name: "Rekayasa Perangkat Lunak", sks: 3 },
  { code: "IF302", name: "Kecerdasan Buatan", sks: 3 },
  { code: "IF303", name: "Jaringan Komputer", sks: 3 },
  { code: "IF304", name: "Sistem Informasi & DSS", sks: 3 },
  { code: "IF305", name: "Machine Learning & Data Mining", sks: 3 },
  { code: "IF306", name: "Multimedia Digital", sks: 3 },
  { code: "IF307", name: "Computer Vision & Robotika", sks: 3 },
  { code: "IF308", name: "Geographic Information System (GIS)", sks: 2 }
];

const INITIAL_SCHEDULES = [
  {
    id: 101,
    course: "Rekayasa Perangkat Lunak",
    lecturer: "Khairul Muttaqin, S.ST., M.Kom.",
    roomId: "FST201",
    date: "2026-12-07",
    startTime: "08:00",
    endTime: "10:30"
  },
  {
    id: 102,
    course: "Sistem Informasi & DSS",
    lecturer: "Cut Alna Fadhilla, S.Kom., M.Sc.",
    roomId: "FST202",
    date: "2026-12-07",
    startTime: "10:30",
    endTime: "12:30"
  },
  {
    id: 103,
    course: "Kecerdasan Buatan",
    lecturer: "Mahara Bengi, S.T., M.Kom.",
    roomId: "FST205",
    date: "2026-12-07",
    startTime: "13:00",
    endTime: "15:30"
  },
  {
    id: 104,
    course: "Jaringan Komputer",
    lecturer: "Munawir, S.ST., M.T.",
    roomId: "LAB-JARKOM",
    date: "2026-12-07",
    startTime: "08:30",
    endTime: "11:00"
  },
  {
    id: 105,
    course: "Computer Vision & Robotika",
    lecturer: "Ahmad Ihsan, S.T., M.T.",
    roomId: "LAB-CV",
    date: "2026-12-07",
    startTime: "09:00",
    endTime: "11:30"
  },
  {
    id: 106,
    course: "Machine Learning & Data Mining",
    lecturer: "M. Khairul Anam, S.Kom., M.Kom.",
    roomId: "LAB-DASAR",
    date: "2026-12-07",
    startTime: "13:30",
    endTime: "16:00"
  },
  {
    id: 107,
    course: "Multimedia Digital",
    lecturer: "Liza Fitria, S.ST., M.T.",
    roomId: "LAB-MM",
    date: "2026-12-07",
    startTime: "14:00",
    endTime: "16:00"
  }
];

const INITIAL_ANALYTICS = {
  peakHours: [
    { label: "07:00 - 09:00", percent: 55 },
    { label: "09:00 - 11:00", percent: 92 },
    { label: "11:00 - 13:00", percent: 45 },
    { label: "13:00 - 15:00", percent: 78 },
    { label: "15:00 - 17:00", percent: 60 }
  ]
};
