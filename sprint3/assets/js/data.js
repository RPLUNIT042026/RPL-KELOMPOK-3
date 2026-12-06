
// Data Dummy Simulasi (Nantinya di Sprint 4 digantikan oleh Backend API & Database)

const INITIAL_USERS = [
  {
    id: 1,
    name: "Budi Santoso, S.Kom",
    email: "admin@kampus.ac.id",
    password: "123", // Untuk demo juga menerima "admin123" di login
    role: "Administrator"
  },
  {
    id: 2,
    name: "Dr. Siti Aminah, M.T.",
    email: "dosen@kampus.ac.id",
    password: "123", // Untuk demo juga menerima "dosen123" di login
    role: "Dosen"
  },
  {
    id: 3,
    name: "Ir. Hendra Wijaya, M.Kom",
    email: "hendra@kampus.ac.id",
    password: "123",
    role: "Dosen"
  }
];

const INITIAL_ROOMS = [
  {
    id: "R301",
    name: "Ruang 301 (Teori)",
    floor: "Lantai 3 - Sayap Barat",
    capacity: 40,
    currentOccupancy: 32,
    facilities: { lamp: true, ac: true, projector: true }
  },
  {
    id: "R302",
    name: "Ruang 302 (Teori)",
    floor: "Lantai 3 - Sayap Barat",
    capacity: 35,
    currentOccupancy: 0,
    facilities: { lamp: false, ac: false, projector: false }
  },
  {
    id: "LAB1",
    name: "Lab Komputasi & AI",
    floor: "Lantai 3 - Sayap Timur",
    capacity: 30,
    currentOccupancy: 34, // Contoh kondisi Over-Capacity
    facilities: { lamp: true, ac: true, projector: true }
  },
  {
    id: "SEM1",
    name: "Ruang Seminar Mini",
    floor: "Lantai 3 - Sayap Timur",
    capacity: 50,
    currentOccupancy: 0,
    facilities: { lamp: false, ac: false, projector: false }
  }
];

const INITIAL_SCHEDULES = [
  {
    id: 101,
    course: "Rekayasa Perangkat Lunak",
    lecturer: "Dr. Siti Aminah, M.T.",
    roomId: "R301",
    date: "2026-12-07",
    startTime: "08:00",
    endTime: "10:30"
  },
  {
    id: 102,
    course: "Kecerdasan Buatan",
    lecturer: "Ir. Hendra Wijaya, M.Kom",
    roomId: "LAB1",
    date: "2026-12-07",
    startTime: "09:00",
    endTime: "11:30"
  },
  {
    id: 103,
    course: "Sistem Digital Twin",
    lecturer: "Dr. Siti Aminah, M.T.",
    roomId: "R302",
    date: "2026-12-07",
    startTime: "13:00",
    endTime: "15:00"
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
