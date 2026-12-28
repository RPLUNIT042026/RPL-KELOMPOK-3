// ====== MODE TANPA DATABASE: data disimpan di browser (localStorage) ======
// Catatan: login ini hanya untuk demo, bukan pengaman sungguhan.
const DAYS = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
const KEY = { users: "sct_users", rooms: "sct_rooms", scheds: "sct_schedules", session: "sct_session" };

const akun = (username, name, password, role = "Dosen") => ({ id: username, username, name, password, role });
const DEFAULT_USERS = [
  akun("admin", "Administrator", "Admin12345", "Administrator"),
  akun("ade.zulkarnain", "Ade Zulkarnain", "6e258de2A#74"),
  akun("ahmad.ihsan", "Ahmad Ihsan", "ff0a63c6A#95"),
  akun("chicha.rizka", "Chicha Rizka", "21de2225A#13"),
  akun("liza.fitria", "Liza Fitria", "57e9abccA#84"),
  akun("mahara.bengi", "Mahara Bengi", "4e44cba6A#17"),
  akun("munawir", "Munawir", "fa8158c8A#99")
];

// Data CONTOH, silakan hapus atau ganti lewat menu Ruang & Jadwal
const DEFAULT_ROOMS = [
  { id: "R101", name: "Ruang Teori 101", floor: 1, capacity: 40, occupied: 0 },
  { id: "R102", name: "Ruang Teori 102", floor: 1, capacity: 30, occupied: 0 },
  { id: "LAB1", name: "Laboratorium Komputer", floor: 2, capacity: 30, occupied: 0 }
];
const DEFAULT_SCHEDULES = [
  { id: 1, course: "Rekayasa Perangkat Lunak", lecturer: "Ade Zulkarnain", roomId: "R101", students: 32, day: "Senin", start: "08:00", end: "10:30" },
  { id: 2, course: "Basis Data", lecturer: "Liza Fitria", roomId: "LAB1", students: 25, day: "Selasa", start: "10:00", end: "12:00" },
  { id: 3, course: "Jaringan Komputer", lecturer: "Munawir", roomId: "R102", students: 28, day: "Rabu", start: "13:00", end: "15:00" }
];

const clone = (x) => JSON.parse(JSON.stringify(x));

function read(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return Array.isArray(value) ? value : clone(fallback);
  } catch (e) {
    return clone(fallback);
  }
}
const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));

let _users = [], _rooms = [], _schedules = [], _currentUser = null;

async function loadData() {
  _users = read(KEY.users, DEFAULT_USERS);
  _rooms = read(KEY.rooms, DEFAULT_ROOMS);
  _schedules = read(KEY.scheds, DEFAULT_SCHEDULES);
}

const getUsers = () => _users;
const getRawRooms = () => _rooms;
const getSchedules = () => _schedules;
const getCurrentUser = () => _currentUser;

const saveSchedules = (data) => { _schedules = data; write(KEY.scheds, data); };
const saveRawRooms = (data) => {
  _rooms = data;
  write(KEY.rooms, data);
  // jadwal milik ruang yang dihapus ikut dibuang
  const ids = new Set(data.map((r) => r.id));
  saveSchedules(_schedules.filter((s) => ids.has(s.roomId)));
};

// ====== KELOLA AKUN ======
async function dbAddUser({ name, username, password, role }) {
  _users = [..._users, akun(username, name, password, role)];
  write(KEY.users, _users);
}
async function dbDeleteUser(id) {
  _users = _users.filter((u) => u.id !== id);
  write(KEY.users, _users);
}

// ====== AUTH ======
function login(username, password) {
  const user = read(KEY.users, DEFAULT_USERS).find((u) => u.username === username && u.password === password);
  if (user) localStorage.setItem(KEY.session, user.id);
  return Boolean(user);
}

async function requireAuth(allowedRoles = ["Administrator", "Dosen"]) {
  const id = localStorage.getItem(KEY.session);
  const profile = read(KEY.users, DEFAULT_USERS).find((u) => u.id === id);
  if (!profile) { window.location.href = "index.html"; return null; }
  _currentUser = profile;

  const dosenAllowedPages = ["dashboard.html", "digital-twin.html", "ruang-jadwal.html"];
  const currentPage = (window.location.pathname.split("/").pop() || "").toLowerCase();

  if (profile.role === "Dosen" && currentPage && !dosenAllowedPages.includes(currentPage)) {
    window.location.href = "dashboard.html";
    return null;
  }

  if (!allowedRoles.includes(profile.role)) {
    alert("Halaman ini khusus Administrator.");
    window.location.href = "dashboard.html";
    return null;
  }

  return profile;
}

async function logout() {
  localStorage.removeItem(KEY.session);
  window.location.href = "index.html";
}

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

function toggleMobileSidebar() {
  const container = document.getElementById("sidebar-container");
  if (container) container.classList.toggle("menu-open");
}

function renderSidebar(activePage = "twin") {
  const container = document.getElementById("sidebar-container");
  if (!container) return;
  const user = getCurrentUser();
  if (!user) return;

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
      <button type="button" class="mobile-nav-toggle" onclick="toggleMobileSidebar()" aria-label="Buka menu">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
          <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
        </svg>
      </button>
    </div>
    <div class="sidebar-collapsible">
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
