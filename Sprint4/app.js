const DB_VERSION = "v2_clean";

const INITIAL_USERS = [
  { id: 1, name: "Administrator Utama", username: "admin", password: "123", role: "Administrator" },
  { id: 2, name: "Dosen Pengampu", username: "dosen", password: "123", role: "Dosen" }
];

const INITIAL_FST_ROOMS = [
  {
    id: "FST-101",
    name: "Ruang Kuliah FST 101",
    floor: 1,
    capacity: 40,
    occupied: 38,
    manualLamp: true,
    manualAc: true,
    manualProjector: true
  },
  {
    id: "FST-102",
    name: "Lab Komputer Sains",
    floor: 1,
    capacity: 36,
    occupied: 30,
    manualLamp: true,
    manualAc: true,
    manualProjector: false
  },
  {
    id: "FST-201",
    name: "Ruang Kuliah FST 201",
    floor: 2,
    capacity: 40,
    occupied: 24,
    manualLamp: true,
    manualAc: false,
    manualProjector: false
  },
  {
    id: "FST-202",
    name: "Lab IoT & Robotika",
    floor: 2,
    capacity: 28,
    occupied: 0,
    manualLamp: false,
    manualAc: false,
    manualProjector: false
  }
];

const DAYS = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

const readJSON = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};

const writeJSON = (key, value) => localStorage.setItem(key, JSON.stringify(value));

function initStorage() {
  if (localStorage.getItem("sc_db_version") !== DB_VERSION) {
    localStorage.removeItem("sc_rooms");
    localStorage.removeItem("sc_schedules");
    localStorage.setItem("sc_db_version", DB_VERSION);
  }

  if (!localStorage.getItem("sc_users")) writeJSON("sc_users", INITIAL_USERS);
  if (!localStorage.getItem("sc_rooms")) writeJSON("sc_rooms", INITIAL_FST_ROOMS);
  if (!localStorage.getItem("sc_schedules")) writeJSON("sc_schedules", []);
}

initStorage();

const getUsers = () => readJSON("sc_users", []);
const saveUsers = (data) => writeJSON("sc_users", data);
const getRawRooms = () => readJSON("sc_rooms", []);
const saveRawRooms = (data) => writeJSON("sc_rooms", data);
const getSchedules = () => readJSON("sc_schedules", []);
const saveSchedules = (data) => writeJSON("sc_schedules", data);
const getCurrentUser = () => readJSON("sc_current_user", null);

function getActiveScheduleForRoom(roomId, schedules = getSchedules()) {
  const now = new Date();
  const today = DAYS[now.getDay()];
  const currentTime = now.toTimeString().slice(0, 5);

  return (
    schedules.find(
      (s) => s.roomId === roomId && s.day === today && currentTime >= s.start && currentTime <= s.end
    ) || null
  );
}

function getRooms() {
  const rawRooms = getRawRooms();
  const schedules = getSchedules();

  return rawRooms.map((r) => {
    const activeSched = getActiveScheduleForRoom(r.id, schedules);
    const capacity = Math.max(0, Number(r.capacity || 0));
    const manualOcc = Number(r.occupied || 0);
    const schedOcc = activeSched ? Number(activeSched.students || 0) : 0;

    const occupied = Math.min(capacity, manualOcc > 0 ? manualOcc : schedOcc);
    const isOccupied = occupied > 0 || Boolean(activeSched);
    const lamp = r.manualLamp ?? isOccupied;
    const ac = r.manualAc ?? isOccupied;
    const projector = r.manualProjector ?? isOccupied;
    const temp = ac ? Math.max(19, 25 - Math.floor(occupied / 10)) : 27;

    return {
      ...r,
      floor: Number(r.floor || 1),
      capacity,
      occupied,
      emptySeats: Math.max(0, capacity - occupied),
      activeSched,
      status: isOccupied ? "Terisi" : "Kosong",
      lamp,
      ac,
      projector,
      temp
    };
  });
}

function requireAuth(allowedRoles = ["Administrator", "Dosen"]) {
  let user = getCurrentUser();
  if (!user) {
    user = INITIAL_USERS[0];
    writeJSON("sc_current_user", user);
  }

  const dosenAllowedPages = ["dashboard.html", "digital-twin.html", "ruang-jadwal.html"];
  const currentPage = (window.location.pathname.split("/").pop() || "").toLowerCase();

  if (user.role === "Dosen" && currentPage && !dosenAllowedPages.includes(currentPage)) {
    window.location.href = "dashboard.html";
    return null;
  }

  if (!allowedRoles.includes(user.role)) {
    alert("Halaman ini khusus Administrator.");
    window.location.href = "dashboard.html";
    return null;
  }

  return user;
}

function logout() {
  localStorage.removeItem("sc_current_user");
  window.location.href = "index.html";
}

const icon = (paths, extra = "") =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ${extra}>${paths}</svg>`;

const ICONS = {
  logo: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2"><path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z"/><circle cx="12" cy="9" r="1.8" fill="#fff"/></svg>`,
  dashboard: icon('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'),
  twin: icon('<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>'),
  jadwal: icon('<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>'),
  simulasi: icon('<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><circle cx="4" cy="12" r="2"/><circle cx="12" cy="10" r="2"/><circle cx="20" cy="14" r="2"/>'),
  analitik: icon('<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>'),
  akun: icon('<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>')
};

function renderSidebar(activePage = "twin") {
  const container = document.getElementById("sidebar-container");
  if (!container) return;
  const user = getCurrentUser() || INITIAL_USERS[0];

  const allNavItems = [
    { id: "dashboard", label: "Dashboard", href: "dashboard.html", ic: ICONS.dashboard },
    { id: "twin", label: "Digital Twin 3D", href: "digital-twin.html", ic: ICONS.twin },
    { id: "jadwal", label: "Ruang & Jadwal", href: "ruang-jadwal.html", ic: ICONS.jadwal },
    { id: "simulasi", label: "Simulasi", href: "simulasi.html", ic: ICONS.simulasi },
    { id: "analitik", label: "Analitik", href: "analitik.html", ic: ICONS.analitik },
    { id: "akun", label: "Akun", href: "akun.html", ic: ICONS.akun }
  ];

  const navItems = user.role === "Dosen"
    ? allNavItems.filter((item) => ["dashboard", "twin", "jadwal"].includes(item.id))
    : allNavItems;

  container.innerHTML = `
    <div class="brand-header">
      <div class="brand-logo">${ICONS.logo}</div>
      <div>
        <strong style="font-size:1rem;display:block;">SmartClass Twin</strong>
        <small style="color:#94a3b8;font-size:0.75rem;">Fakultas Sains &amp; Teknologi</small>
      </div>
    </div>
    <nav class="nav-menu">
      ${navItems
        .map(
          (item) => `
          <a href="${item.href}" class="nav-item ${item.id === activePage ? "active" : ""}">
            ${item.ic}
            <span>${item.label}</span>
          </a>`
        )
        .join("")}
    </nav>
    <div class="user-box">
      <div style="font-weight:700;font-size:0.9rem;">${user.name}</div>
      <span class="role-tag">${user.role}</span>
      <button type="button" onclick="logout()" class="btn btn-soft" style="width:100%;margin-top:12px;">Keluar</button>
    </div>
  `;
}

function renderClassroomSVG(room) {
  const capacity = Math.max(1, Number(room.capacity) || 1);
  const occupied = Math.max(0, Math.min(capacity, Number(room.occupied) || 0));
  const ratio = occupied / capacity;
  const cols = 6;
  const rows = Math.max(2, Math.min(5, Math.ceil(capacity / cols)));
  const totalSlots = rows * cols;
  const filledSlots = Math.round(ratio * totalSlots);

  let seats = "";
  for (let i = 0; i < totalSlots; i++) {
    const r = Math.floor(i / cols);
    const c = i % cols;
    const x = 68 + c * 42;
    const y = 78 + r * 22;
    const isFilled = i < filledSlots;
    seats += `
      <rect x="${x}" y="${y}" width="26" height="12" rx="3"
        fill="${isFilled ? "#ec4899" : "#334155"}"
        stroke="${isFilled ? "#fbcfe8" : "#64748b"}" stroke-width="1.2" />
    `;
  }

  return `
    <svg viewBox="0 0 360 190" style="width:100%; height:100%; display:block;">
      <rect x="14" y="12" width="332" height="166" rx="12" fill="#1e293b" stroke="#334155" stroke-width="1.5" />
      <rect x="95" y="20" width="170" height="22" rx="4" fill="${room.projector ? "#0284c7" : "#0f172a"}" stroke="#38bdf8" stroke-width="1.2" />
      <text x="180" y="34" text-anchor="middle" fill="#f8fafc" font-size="10" font-weight="700">
        ${room.projector ? "PROYEKTOR AKTIF" : "PAPAN / LAYAR"}
      </text>
      <circle cx="52" cy="31" r="7" fill="${room.lamp ? "#facc15" : "#475569"}" />
      <circle cx="308" cy="31" r="7" fill="${room.lamp ? "#facc15" : "#475569"}" />
      <rect x="135" y="48" width="90" height="14" rx="4" fill="${room.ac ? "#0ea5e9" : "#334155"}" />
      <text x="180" y="58" text-anchor="middle" fill="#ffffff" font-size="8.5" font-weight="700">
        ${room.ac ? `AC ${room.temp}°C` : "AC MATI"}
      </text>
      ${seats}
      <text x="180" y="170" text-anchor="middle" fill="#cbd5e1" font-size="10" font-weight="600">
        Terisi ${occupied} / ${capacity} kursi (${Math.round(ratio * 100)}%)
      </text>
    </svg>
  `;
}