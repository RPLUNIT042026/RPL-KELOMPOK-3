// Versi database v2: otomatis membersihkan sisa data R-101..R-302 dari versi lama
const DB_VERSION = "v2_clean";

const INITIAL_USERS = [
  { id: 1, name: "Administrator Utama", username: "admin", password: "123", role: "Administrator" },
  { id: 2, name: "Dosen Pengampu", username: "dosen", password: "123", role: "Dosen" }
];

function initStorage() {
  if (localStorage.getItem("sc_db_version") !== DB_VERSION) {
    localStorage.removeItem("sc_rooms");
    localStorage.removeItem("sc_schedules");
    localStorage.setItem("sc_db_version", DB_VERSION);
  }
  if (!localStorage.getItem("sc_users")) {
    localStorage.setItem("sc_users", JSON.stringify(INITIAL_USERS));
  }
  if (!localStorage.getItem("sc_rooms")) {
    localStorage.setItem("sc_rooms", JSON.stringify([]));
  }
  if (!localStorage.getItem("sc_schedules")) {
    localStorage.setItem("sc_schedules", JSON.stringify([]));
  }
}

initStorage();

function getUsers() { return JSON.parse(localStorage.getItem("sc_users") || "[]"); }
function saveUsers(data) { localStorage.setItem("sc_users", JSON.stringify(data)); }

function getRawRooms() { return JSON.parse(localStorage.getItem("sc_rooms") || "[]"); }
function saveRawRooms(data) { localStorage.setItem("sc_rooms", JSON.stringify(data)); }

function getSchedules() { return JSON.parse(localStorage.getItem("sc_schedules") || "[]"); }
function saveSchedules(data) { localStorage.setItem("sc_schedules", JSON.stringify(data)); }

// Mengecek jadwal aktif saat ini berdasarkan hari & jam sistem
function getActiveScheduleForRoom(roomId, schedules = getSchedules()) {
  const now = new Date();
  const days = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  const today = days[now.getDay()];
  const currentTime = now.toTimeString().slice(0, 5);

  return schedules.find(
    (s) => s.roomId === roomId && s.day === today && currentTime >= s.start && currentTime <= s.end
  ) || null;
}

// Menghitung status ruangan secara konsisten dari simulasi okupansi ATAU jadwal aktif
function getRooms() {
  const rawRooms = getRawRooms();
  const schedules = getSchedules();

  return rawRooms.map((r) => {
    const activeSched = getActiveScheduleForRoom(r.id, schedules);
    const manualOcc = Number(r.occupied || 0);
    const schedOcc = activeSched ? Number(activeSched.students || 0) : 0;

    // Jika ada simulasi manual > 0 pakai manualOcc, jika tidak pakai peserta dari jadwal aktif
    const occupied = manualOcc > 0 ? manualOcc : schedOcc;
    const isOccupied = occupied > 0 || Boolean(activeSched);
    const status = isOccupied ? "Terisi" : "Kosong";

    const lamp = r.manualLamp !== undefined ? r.manualLamp : isOccupied;
    const ac = r.manualAc !== undefined ? r.manualAc : isOccupied;
    const projector = r.manualProjector !== undefined ? r.manualProjector : isOccupied;
    const temp = ac ? Math.max(19, 25 - Math.floor(occupied / 10)) : 27;

    return {
      ...r,
      floor: Number(r.floor || 1),
      occupied,
      activeSched,
      status,
      lamp,
      ac,
      projector,
      temp
    };
  });
}

function getCurrentUser() {
  return JSON.parse(localStorage.getItem("sc_current_user") || "null");
}

function requireAuth(allowedRoles = ["Administrator", "Dosen"]) {
  const user = getCurrentUser();
  if (!user) {
    window.location.href = "index.html";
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

// Kumpulan Ikon SVG Tajam
const ICONS = {
  logo: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2"><path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z"/><circle cx="12" cy="9" r="1.8" fill="#fff"/></svg>`,
  dashboard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
  twin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
  jadwal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
  simulasi: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><circle cx="4" cy="12" r="2"/><circle cx="12" cy="10" r="2"/><circle cx="20" cy="14" r="2"/></svg>`,
  analitik: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
  akun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  logout: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`
};

function renderSidebar(activePage) {
  const user = getCurrentUser();
  const el = document.getElementById("sidebar-container");
  if (!user || !el) return;
  const isAdmin = user.role === "Administrator";

  el.innerHTML = `
    <div class="brand-header">
      <div class="brand-logo">${ICONS.logo}</div>
      <div>
        <div style="font-weight:800; font-size:1.05rem; letter-spacing:0.3px;">SmartClass</div>
        <div style="font-size:0.75rem; color:#f472b6; font-weight:600;">Digital Twin System</div>
      </div>
    </div>

    <nav class="nav-menu">
      <a href="dashboard.html" class="nav-item ${activePage === "dashboard" ? "active" : ""}">${ICONS.dashboard} Dashboard Utama</a>
      <a href="digital-twin.html" class="nav-item ${activePage === "twin" ? "active" : ""}">${ICONS.twin} Digital Twin 2D</a>
      <a href="ruang-jadwal.html" class="nav-item ${activePage === "jadwal" ? "active" : ""}">${ICONS.jadwal} Ruang &amp; Jadwal</a>
      ${isAdmin ? `<a href="simulasi.html" class="nav-item ${activePage === "simulasi" ? "active" : ""}">${ICONS.simulasi} Simulasi Okupansi</a>` : ""}
      ${isAdmin ? `<a href="analitik.html" class="nav-item ${activePage === "analitik" ? "active" : ""}">${ICONS.analitik} Analitik Utilisasi</a>` : ""}
      ${isAdmin ? `<a href="akun.html" class="nav-item ${activePage === "akun" ? "active" : ""}">${ICONS.akun} Kelola Akun (RBAC)</a>` : ""}
    </nav>

    <div class="user-box">
      <div style="font-weight:700; color:#fff; font-size:0.92rem;">${user.name}</div>
      <span class="role-tag">${user.role}</span>
      <button onclick="logout()" class="btn btn-soft" style="width:100%; margin-top:14px;">${ICONS.logout} Keluar</button>
    </div>
  `;
}

// Visualisasi Ilustrasi Ruang Kelas Interaktif (Tanpa Perangkat IoT)
function renderClassroomSVG(room) {
  const isOccupied = room.status === "Terisi";
  const cap = Math.max(1, Number(room.capacity || 1));
  const filledDesks = Math.min(8, Math.round((room.occupied / cap) * 8));

  let desksSVG = "";
  for (let i = 0; i < 8; i++) {
    const col = i % 4;
    const row = Math.floor(i / 4);
    const x = 52 + col * 52;
    const y = 84 + row * 32;
    const isFilled = i < filledDesks;
    desksSVG += `
      <rect x="${x}" y="${y}" width="36" height="18" rx="5" fill="${isFilled ? "#ec4899" : "#334155"}" />
      ${isFilled ? `<circle cx="${x + 18}" cy="${y + 9}" r="4.5" fill="#ffffff" />` : ""}
    `;
  }

  return `
    <svg viewBox="0 0 300 155" width="100%" height="100%">
      <defs>
        <linearGradient id="boardGrad-${room.id}" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="${room.projector ? "#ec4899" : "#334155"}" />
          <stop offset="100%" stop-color="${room.projector ? "#8b5cf6" : "#475569"}" />
        </linearGradient>
      </defs>
      <!-- Dinding & Lantai Ruang -->
      <rect x="6" y="6" width="288" height="143" rx="14" fill="#0f172a" stroke="${isOccupied ? "#ec4899" : "#334155"}" stroke-width="2.2" />

      <!-- Papan Tulis / Layar Proyektor -->
      <rect x="75" y="16" width="150" height="14" rx="5" fill="url(#boardGrad-${room.id})" />
      <text x="150" y="43" fill="#e2e8f0" font-size="9" font-weight="700" text-anchor="middle">
        PROYEKTOR: ${room.projector ? "ON" : "OFF"} • SUHU: ${room.temp}°C
      </text>

      <!-- Meja Dosen -->
      <rect x="122" y="54" width="56" height="12" rx="4" fill="#64748b" />

      <!-- Lampu Ruangan -->
      <circle cx="32" cy="24" r="8" fill="${room.lamp ? "#facc15" : "#334155"}" />
      <text x="32" y="44" fill="#94a3b8" font-size="7.5" font-weight="600" text-anchor="middle">LAMPU</text>

      <!-- Unit AC -->
      <rect x="242" y="17" width="38" height="13" rx="4" fill="${room.ac ? "#38bdf8" : "#334155"}" />
      <text x="261" y="44" fill="#94a3b8" font-size="7.5" font-weight="600" text-anchor="middle">AC</text>

      <!-- Barisan Meja & Kursi Peserta -->
      ${desksSVG}

      <text x="150" y="142" fill="#f8fafc" font-size="9.5" font-weight="700" text-anchor="middle">
        ${room.occupied} / ${room.capacity} Kursi (${room.status})
      </text>
    </svg>
  `;
}