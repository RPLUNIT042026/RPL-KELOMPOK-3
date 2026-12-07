// ==================== STATE APLIKASI ====================
const state = {
  currentUser: null,
  activePage: "dashboard",
  selectedRoomId: "FST201",
  manageTab: "rooms",
  editingRoomId: null,
  editingUserId: null,
  editingCourseCode: null,
  analyticsPeriod: "today",
  scheduleFilterQuery: "",
  scheduleFilterRoom: "ALL",
  users: JSON.parse(JSON.stringify(INITIAL_USERS)),
  rooms: JSON.parse(JSON.stringify(INITIAL_ROOMS)),
  courses: JSON.parse(JSON.stringify(typeof INITIAL_COURSES !== "undefined" ? INITIAL_COURSES : [])),
  schedules: JSON.parse(JSON.stringify(INITIAL_SCHEDULES)),
  lastSimulation: null
};

// ==================== IKON SVG MINIMALIS ====================
const ICONS = {
  dashboard: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>`,
  twin: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>`,
  simulation: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6"/><path d="M10 3v6l-5 8a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-8V3"/></svg>`,
  schedule: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
  management: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
  analytics: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
  lamp: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/></svg>`,
  ac: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="2" x2="12" y2="22"/><path d="m17 7-5 5-5-5"/><path d="m17 17-5-5-5 5"/><line x1="2" y1="12" x2="22" y2="12"/></svg>`,
  projector: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="10" rx="2"/><circle cx="16" cy="12" r="2.5"/><line x1="6" y1="12" x2="10" y2="12"/></svg>`,
  info: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,
  alert: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
  check: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  users: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  building: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="9" y1="22" x2="9" y2="16"/><line x1="15" y1="22" x2="15" y2="16"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="10" x2="16" y2="10"/></svg>`,
  book: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`
};

// Daftar Menu + Hak Akses RBAC (Sesuai Matriks Mockup & Use Case)
const MENU_ITEMS = [
  { id: "dashboard", label: "Dashboard Utama", icon: ICONS.dashboard, roles: ["Administrator", "Dosen"] },
  { id: "digital-twin", label: "Digital Twin 2D", icon: ICONS.twin, roles: ["Administrator", "Dosen"] },
  { id: "simulation", label: "Simulasi Okupansi", icon: ICONS.simulation, roles: ["Administrator"] },
  { id: "schedule", label: "Jadwal & Ketersediaan", icon: ICONS.schedule, roles: ["Administrator", "Dosen"] },
  { id: "management", label: "Kelola Data Master", icon: ICONS.management, roles: ["Administrator"] },
  { id: "analytics", label: "Analitik Utilisasi", icon: ICONS.analytics, roles: ["Administrator"] }
];

// Helper Keamanan Teks HTML
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getInitials(name) {
  return String(name || "U")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map(w => w[0].toUpperCase())
    .join("");
}

// Helper Status Ruangan (Aturan Mockup Bagian 5)
function getRoomStatus(room) {
  if (room.currentOccupancy === 0) {
    return { code: "empty", label: "Kosong / Tersedia", pillClass: "status-empty", cardClass: "state-empty" };
  }
  if (room.currentOccupancy > room.capacity) {
    return { code: "over", label: "Peringatan Kapasitas", pillClass: "status-over", cardClass: "state-over" };
  }
  return { code: "occupied", label: "Terisi", pillClass: "status-occupied", cardClass: "state-occupied" };
}

// ==================== UC-01: LOGIN & RBAC ====================
function fillDemo(email, pass) {
  document.getElementById("login-email").value = email;
  document.getElementById("login-password").value = pass;
}

document.getElementById("login-form").addEventListener("submit", function (e) {
  e.preventDefault();
  const email = document.getElementById("login-email").value.trim().toLowerCase();
  const password = document.getElementById("login-password").value;
  const errEl = document.getElementById("login-error");

  const user = state.users.find(u => u.email.toLowerCase() === email);
  const validDemoPass =
    (email === "admin@kampus.ac.id" && password === "admin123") ||
    (email === "dosen@kampus.ac.id" && password === "dosen123") ||
    (user && user.password === password);

  if (!user || !validDemoPass) {
    errEl.innerHTML = `${ICONS.alert}<span>Email atau kata sandi tidak valid.</span>`;
    errEl.classList.remove("hidden");
    return;
  }

  errEl.classList.add("hidden");
  state.currentUser = user;
  state.activePage = "dashboard";

  document.getElementById("login-screen").classList.add("hidden");
  document.getElementById("app-shell").classList.remove("hidden");

  renderShellHeader();
  renderSidebar();
  renderPage();
});

document.getElementById("btn-logout").addEventListener("click", function () {
  state.currentUser = null;
  closeMobileSidebar();
  document.getElementById("app-shell").classList.add("hidden");
  document.getElementById("login-screen").classList.remove("hidden");
  document.getElementById("login-form").reset();
});

function openMobileSidebar() {
  document.getElementById("sidebar").classList.add("open");
  document.getElementById("sidebar-backdrop").classList.remove("hidden");
}

function closeMobileSidebar() {
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("sidebar-backdrop").classList.add("hidden");
}

document.getElementById("menu-toggle").addEventListener("click", function () {
  const sidebar = document.getElementById("sidebar");
  if (sidebar.classList.contains("open")) closeMobileSidebar();
  else openMobileSidebar();
});

document.getElementById("sidebar-backdrop").addEventListener("click", closeMobileSidebar);

function renderShellHeader() {
  const user = state.currentUser;
  document.getElementById("user-avatar").textContent = getInitials(user.name);
  document.getElementById("user-name").textContent = user.name;
  const badge = document.getElementById("user-role-badge");
  badge.textContent = user.role === "Dosen" ? "Dosen • Read-Only" : "Administrator";
  badge.className = "role-badge";
}

function renderSidebar() {
  const nav = document.getElementById("sidebar-nav");
  const allowedMenus = MENU_ITEMS.filter(m => m.roles.includes(state.currentUser.role));

  nav.innerHTML = allowedMenus.map(m => `
    <button class="nav-item ${state.activePage === m.id ? "active" : ""}" onclick="navigateTo('${m.id}')">
      ${m.icon}
      <span>${m.label}</span>
    </button>
  `).join("");
}

function navigateTo(pageId) {
  const menu = MENU_ITEMS.find(m => m.id === pageId);
  if (!menu || !menu.roles.includes(state.currentUser.role)) return;
  state.activePage = pageId;
  state.editingRoomId = null;
  state.editingUserId = null;
  state.editingCourseCode = null;
  closeMobileSidebar();
  renderSidebar();
  renderPage();
}

function renderPage() {
  const menu = MENU_ITEMS.find(m => m.id === state.activePage);
  document.getElementById("page-title").textContent = menu ? menu.label : "Dashboard";
  const ws = document.getElementById("workspace");

  switch (state.activePage) {
    case "dashboard": ws.innerHTML = viewDashboard(); break;
    case "digital-twin": ws.innerHTML = viewDigitalTwin(); break;
    case "simulation": ws.innerHTML = viewSimulation(); attachSimulationEvents(); break;
    case "schedule": ws.innerHTML = viewSchedule(); attachScheduleEvents(); break;
    case "management": ws.innerHTML = viewManagement(); attachManagementEvents(); break;
    case "analytics": ws.innerHTML = viewAnalytics(); break;
  }
}

// ==================== 1. DASHBOARD UTAMA (UC-05, UC-06) ====================
function viewDashboard() {
  const total = state.rooms.length;
  const empty = state.rooms.filter(r => r.currentOccupancy === 0).length;
  const occupied = state.rooms.filter(r => r.currentOccupancy > 0 && r.currentOccupancy <= r.capacity).length;
  const over = state.rooms.filter(r => r.currentOccupancy > r.capacity).length;
  const totalLecturers = state.users.filter(u => u.role === "Dosen").length;

  return `
    ${state.currentUser.role === "Dosen" ? `
      <div class="alert alert-info">
        ${ICONS.info}
        <span>Anda masuk sebagai <strong>Dosen (Read-Only)</strong>. Anda dapat memantau status ruangan, jadwal kuliah, dan denah Digital Twin 2D.</span>
      </div>
    ` : ""}

    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-top">
          <span class="stat-label">Total Ruang Kelas</span>
          <div class="stat-icon">${ICONS.building}</div>
        </div>
        <div class="stat-value">${total}</div>
        <div class="stat-meta">${state.courses.length} mata kuliah · ${totalLecturers} dosen</div>
      </div>

      <div class="stat-card success">
        <div class="stat-top">
          <span class="stat-label">Kosong / Tersedia</span>
          <div class="stat-icon">${ICONS.check}</div>
        </div>
        <div class="stat-value">${empty}</div>
        <div class="stat-meta">Siap digunakan perkuliahan</div>
      </div>

      <div class="stat-card secondary">
        <div class="stat-top">
          <span class="stat-label">Ruang Terisi</span>
          <div class="stat-icon">${ICONS.users}</div>
        </div>
        <div class="stat-value">${occupied}</div>
        <div class="stat-meta">Sedang berlangsung kelas</div>
      </div>

      <div class="stat-card danger">
        <div class="stat-top">
          <span class="stat-label">Peringatan Kapasitas</span>
          <div class="stat-icon">${ICONS.alert}</div>
        </div>
        <div class="stat-value">${over}</div>
        <div class="stat-meta">Melebihi kapasitas kursi</div>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <div>
          <h3 class="card-title">Ringkasan Kondisi Ruang Terkini</h3>
          <p class="card-subtitle">Status okupansi, jadwal terkait, dan fasilitas virtual</p>
        </div>
        <button class="btn btn-primary btn-sm" onclick="navigateTo('digital-twin')">
          ${ICONS.twin}
          <span>Buka Denah 2D</span>
        </button>
      </div>
      <div class="table-responsive">
        <table>
          <thead>
            <tr>
              <th>Ruangan</th>
              <th>Okupansi</th>
              <th>Status</th>
              <th>Mata Kuliah & Dosen</th>
              <th>Fasilitas Virtual</th>
            </tr>
          </thead>
          <tbody>
            ${state.rooms.map(r => {
              const st = getRoomStatus(r);
              const pct = Math.min(100, Math.round((r.currentOccupancy / r.capacity) * 100));
              const roomSch = state.schedules.find(s => s.roomId === r.id);
              return `
                <tr>
                  <td>
                    <strong>${escapeHtml(r.name)}</strong>
                    <div style="font-size:12px; color:var(--text-secondary)">${escapeHtml(r.floor)}</div>
                  </td>
                  <td>
                    <div class="occ-cell">
                      <span class="tabular"><strong>${r.currentOccupancy}</strong> / ${r.capacity} kursi</span>
                      <div class="occ-track"><div class="occ-fill ${st.code}" style="width:${pct}%"></div></div>
                    </div>
                  </td>
                  <td><span class="status-pill ${st.pillClass}">${st.label}</span></td>
                  <td>
                    ${roomSch ? `
                      <div style="font-size:13px; font-weight:600;">${escapeHtml(roomSch.course)}</div>
                      <div style="font-size:12px; color:var(--text-secondary)">${escapeHtml(roomSch.lecturer)}</div>
                    ` : `<span style="font-size:12px; color:var(--text-secondary)">Belum ada jadwal</span>`}
                  </td>
                  <td>
                    <div class="fac-inline">
                      <span class="fac-chip ${r.facilities.lamp ? "on" : ""}">${ICONS.lamp} Lampu</span>
                      <span class="fac-chip ${r.facilities.ac ? "on" : ""}">${ICONS.ac} AC</span>
                      <span class="fac-chip ${r.facilities.projector ? "on" : ""}">${ICONS.projector} Proyektor</span>
                    </div>
                  </td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <div>
          <h3 class="card-title">Jadwal Kuliah Terdekat</h3>
          <p class="card-subtitle">Ringkasan sesi perkuliahan aktif</p>
        </div>
        <button class="btn btn-outline btn-sm" onclick="navigateTo('schedule')">Lihat Semua Jadwal →</button>
      </div>
      <div class="table-responsive">
        <table>
          <thead>
            <tr>
              <th>Waktu</th>
              <th>Mata Kuliah</th>
              <th>Dosen</th>
              <th>Ruangan</th>
            </tr>
          </thead>
          <tbody>
            ${state.schedules.slice(0, 5).map(s => {
              const room = state.rooms.find(r => r.id === s.roomId);
              return `
                <tr>
                  <td class="tabular"><strong>${escapeHtml(s.startTime)} - ${escapeHtml(s.endTime)}</strong><br><small style="color:var(--text-secondary)">${escapeHtml(s.date)}</small></td>
                  <td><strong>${escapeHtml(s.course)}</strong></td>
                  <td>${escapeHtml(s.lecturer)}</td>
                  <td>${room ? escapeHtml(room.name) : escapeHtml(s.roomId)}</td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// ==================== 2. DIGITAL TWIN 2D (UC-06) ====================
function viewDigitalTwin() {
  const isAdmin = state.currentUser.role === "Administrator";
  const selected = state.rooms.find(r => r.id === state.selectedRoomId) || state.rooms[0];
  const selStatus = getRoomStatus(selected);
  const selPct = Math.round((selected.currentOccupancy / selected.capacity) * 100);
  const half = Math.ceil(state.rooms.length / 2);
  const roomSchedules = state.schedules.filter(s => s.roomId === selected.id);

  return `
    <div class="dt-layout">
      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Denah Virtual Digital Twin 2D</h3>
            <p class="card-subtitle">Klik ruangan pada denah untuk inspeksi kapasitas, jadwal, dan fasilitas</p>
          </div>
          <div class="legend-row">
            <span class="legend-item"><span class="legend-dot empty"></span> Kosong</span>
            <span class="legend-item"><span class="legend-dot occupied"></span> Terisi</span>
            <span class="legend-item"><span class="legend-dot over"></span> Over-Capacity</span>
          </div>
        </div>

        <div class="floorplan-box">
          <div class="floorplan-grid">
            ${state.rooms.slice(0, half).map(r => renderRoom2DCard(r)).join("")}
          </div>
          <div class="corridor-label">KORIDOR UTAMA</div>
          <div class="floorplan-grid">
            ${state.rooms.slice(half).map(r => renderRoom2DCard(r)).join("")}
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">${escapeHtml(selected.name)}</h3>
            <p class="card-subtitle">${escapeHtml(selected.floor)}</p>
          </div>
          <span class="status-pill ${selStatus.pillClass}">${selStatus.label}</span>
        </div>

        <div style="margin-bottom:16px;">
          <div style="display:flex; justify-content:space-between; font-size:13px; margin-bottom:6px;">
            <span style="color:var(--text-secondary)">Okupansi Virtual</span>
            <span class="tabular"><strong>${selected.currentOccupancy} / ${selected.capacity}</strong> kursi (${selPct}%)</span>
          </div>
          <div class="occ-track" style="height:8px;">
            <div class="occ-fill ${selStatus.code}" style="width:${Math.min(100, selPct)}%"></div>
          </div>
        </div>

        ${selStatus.code === "over" ? `
          <div class="alert alert-warning" style="margin-bottom:16px;">
            ${ICONS.alert}
            <span>Peserta melebihi kapasitas kursi. Pertimbangkan pemindahan ke ruang yang lebih besar.</span>
          </div>
        ` : ""}

        <div class="section-mini-title">Fasilitas Virtual (Non-IoT)</div>
        ${renderFacilityRow(selected, "lamp", ICONS.lamp, "Lampu Ruangan", isAdmin)}
        ${renderFacilityRow(selected, "ac", ICONS.ac, "Pendingin Udara (AC)", isAdmin)}
        ${renderFacilityRow(selected, "projector", ICONS.projector, "Proyektor Kelas", isAdmin)}

        <div class="section-mini-title" style="margin-top:16px;">Jadwal Terkait di Ruang Ini</div>
        ${roomSchedules.length > 0 ? roomSchedules.map(s => `
          <div class="mini-schedule-item">
            <div>
              <strong>${escapeHtml(s.course)}</strong>
              <div style="font-size:12px; color:var(--text-secondary)">${escapeHtml(s.lecturer)}</div>
            </div>
            <span class="tabular mini-time">${escapeHtml(s.startTime)} - ${escapeHtml(s.endTime)}</span>
          </div>
        `).join("") : `
          <div style="font-size:12.5px; color:var(--text-secondary); padding:8px 0;">
            Belum ada jadwal terdaftar pada ruang ini.
          </div>
        `}

        ${!isAdmin ? `
          <div class="alert alert-info" style="margin-top:16px;">
            ${ICONS.info}
            <span>Mode Dosen: Pengaturan fasilitas dinonaktifkan (Read-Only).</span>
          </div>
        ` : `
          <div style="margin-top:18px;">
            <button class="btn btn-outline btn-sm btn-full" onclick="navigateTo('simulation')">
              ${ICONS.simulation}
              <span>Simulasikan Okupansi Ruang Ini</span>
            </button>
          </div>
        `}
      </div>
    </div>
  `;
}

function renderRoom2DCard(room) {
  const st = getRoomStatus(room);
  const isSelected = room.id === state.selectedRoomId;
  const totalDots = 16;
  const filledDots = Math.min(totalDots, Math.round((room.currentOccupancy / room.capacity) * totalDots));

  let dotsHtml = "";
  for (let i = 0; i < totalDots; i++) {
    const cls = i < filledDots ? (st.code === "over" ? "over" : "filled") : "";
    dotsHtml += `<span class="seat-dot ${cls}"></span>`;
  }

  return `
    <div class="room-2d ${st.cardClass} ${isSelected ? "selected" : ""}" onclick="selectRoom2D('${escapeHtml(room.id)}')">
      <div class="room-2d-top">
        <span class="room-2d-name">${escapeHtml(room.id)}</span>
        <span class="status-pill ${st.pillClass} tabular">${room.currentOccupancy}/${room.capacity}</span>
      </div>
      <div class="room-interior">
        <div class="whiteboard-2d"></div>
        <div class="seats-2d">${dotsHtml}</div>
      </div>
      <div class="room-2d-title">${escapeHtml(room.name)}</div>
      <div class="fac-inline">
        <span class="fac-chip ${room.facilities.lamp ? "on" : ""}">${ICONS.lamp} ${room.facilities.lamp ? "ON" : "OFF"}</span>
        <span class="fac-chip ${room.facilities.ac ? "on" : ""}">${ICONS.ac} ${room.facilities.ac ? "ON" : "OFF"}</span>
        <span class="fac-chip ${room.facilities.projector ? "on" : ""}">${ICONS.projector} ${room.facilities.projector ? "ON" : "OFF"}</span>
      </div>
    </div>
  `;
}

function renderFacilityRow(room, key, icon, label, isAdmin) {
  const isOn = room.facilities[key];
  return `
    <div class="facility-control-row">
      <span class="facility-label">${icon}<span>${label}</span></span>
      ${isAdmin ? `
        <button type="button" class="switch-btn ${isOn ? "on" : ""}" aria-label="Toggle ${label}" onclick="toggleFacility('${escapeHtml(room.id)}', '${key}')">
          <span class="switch-knob"></span>
        </button>
      ` : `
        <span class="status-pill ${isOn ? "status-occupied" : "status-empty"}">${isOn ? "ON" : "OFF"}</span>
      `}
    </div>
  `;
}

function selectRoom2D(roomId) {
  state.selectedRoomId = roomId;
  renderPage();
}

function toggleFacility(roomId, key) {
  if (state.currentUser.role !== "Administrator") return;
  const room = state.rooms.find(r => r.id === roomId);
  if (room) {
    room.facilities[key] = !room.facilities[key];
    renderPage();
  }
}

// ==================== 3. SIMULASI OKUPANSI (UC-07) ====================
function viewSimulation() {
  const selected = state.rooms.find(r => r.id === state.selectedRoomId) || state.rooms[0];

  return `
    <div class="dt-layout">
      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Simulator Okupansi Virtual</h3>
            <p class="card-subtitle">Uji skenario jumlah mahasiswa tanpa perangkat IoT fisik</p>
          </div>
        </div>

        <form id="sim-form" class="form-stack">
          <div class="form-group">
            <label for="sim-room">Pilih Ruang Kelas</label>
            <select id="sim-room">
              ${state.rooms.map(r => `
                <option value="${escapeHtml(r.id)}" ${r.id === selected.id ? "selected" : ""}>
                  ${escapeHtml(r.name)} (Kapasitas ${r.capacity} kursi)
                </option>
              `).join("")}
            </select>
          </div>

          <div class="form-group">
            <label for="sim-count">Jumlah Mahasiswa Simulasi</label>
            <div class="range-wrap">
              <input type="range" id="sim-range" min="0" max="${selected.capacity + 25}" value="${selected.currentOccupancy}" />
              <input type="number" id="sim-count" min="0" max="200" value="${selected.currentOccupancy}" style="width:86px" required />
            </div>
            <div class="preset-row">
              <button type="button" class="btn btn-outline btn-xs" onclick="setSimPreset(0)">Kosong (0)</button>
              <button type="button" class="btn btn-outline btn-xs" onclick="setSimPreset(0.5)">50%</button>
              <button type="button" class="btn btn-outline btn-xs" onclick="setSimPreset(1)">Penuh (100%)</button>
              <button type="button" class="btn btn-outline btn-xs" onclick="setSimPreset(1.2)">Over-Capacity</button>
            </div>
          </div>

          <label class="checkbox-row">
            <input type="checkbox" id="sim-auto-facility" checked />
            <span>Otomatis aktifkan Lampu, AC & Proyektor jika terisi (&gt; 0)</span>
          </label>

          <button type="submit" class="btn btn-primary">Jalankan Simulasi</button>
        </form>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Hasil Simulasi Virtual</h3>
            <p class="card-subtitle">Kalkulasi status kapasitas ruangan</p>
          </div>
        </div>
        ${state.lastSimulation ? `
          <div class="alert ${state.lastSimulation.alertClass}" style="margin-bottom:16px;">
            ${state.lastSimulation.code === "over" ? ICONS.alert : ICONS.check}
            <div>
              <strong>${escapeHtml(state.lastSimulation.roomName)}</strong><br>
              Okupansi: <strong class="tabular">${state.lastSimulation.percent}%</strong> (${state.lastSimulation.count}/${state.lastSimulation.capacity} kursi)<br>
              Status: <strong>${state.lastSimulation.statusLabel}</strong>
            </div>
          </div>
          <p style="font-size:13px; color:var(--text-secondary); margin-bottom:14px;">
            Perubahan ini langsung tersinkronisasi ke <strong>Denah Digital Twin 2D</strong> dan <strong>Dashboard Utama</strong>.
          </p>
          <button class="btn btn-outline btn-sm" onclick="navigateTo('digital-twin')">
            ${ICONS.twin}
            <span>Lihat pada Digital Twin 2D</span>
          </button>
        ` : `
          <div class="empty-state">
            Pilih ruangan dan atur jumlah mahasiswa, lalu klik <strong>Jalankan Simulasi</strong> untuk melihat hasil analisis kapasitas.
          </div>
        `}
      </div>
    </div>
  `;
}

function setSimPreset(ratio) {
  const roomId = document.getElementById("sim-room").value;
  const room = state.rooms.find(r => r.id === roomId);
  if (!room) return;
  const val = Math.round(room.capacity * ratio);
  document.getElementById("sim-count").value = val;
  document.getElementById("sim-range").value = val;
}

function attachSimulationEvents() {
  const roomSel = document.getElementById("sim-room");
  const countEl = document.getElementById("sim-count");
  const rangeEl = document.getElementById("sim-range");

  roomSel.addEventListener("change", function () {
    const room = state.rooms.find(r => r.id === roomSel.value);
    if (!room) return;
    rangeEl.max = room.capacity + 25;
    rangeEl.value = room.currentOccupancy;
    countEl.value = room.currentOccupancy;
  });

  rangeEl.addEventListener("input", () => { countEl.value = rangeEl.value; });
  countEl.addEventListener("input", () => { rangeEl.value = countEl.value; });

  document.getElementById("sim-form").addEventListener("submit", function (e) {
    e.preventDefault();
    const roomId = roomSel.value;
    const count = Math.max(0, parseInt(countEl.value, 10) || 0);
    const autoFac = document.getElementById("sim-auto-facility").checked;

    const room = state.rooms.find(r => r.id === roomId);
    room.currentOccupancy = count;
    state.selectedRoomId = roomId;

    if (autoFac) {
      const turnOn = count > 0;
      room.facilities = { lamp: turnOn, ac: turnOn, projector: turnOn };
    }

    const percent = Math.round((count / room.capacity) * 100);
    const st = getRoomStatus(room);

    state.lastSimulation = {
      roomName: room.name,
      count,
      capacity: room.capacity,
      percent,
      code: st.code,
      statusLabel: st.label,
      alertClass: st.code === "over" ? "alert-danger" : (st.code === "occupied" ? "alert-success" : "alert-info")
    };
    renderPage();
  });
}

// ==================== 4. JADWAL & VALIDASI KONFLIK UC-09 ====================
function viewSchedule() {
  const isAdmin = state.currentUser.role === "Administrator";
  const lecturers = state.users.filter(u => u.role === "Dosen");

  return `
    ${isAdmin ? `
      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Tambah Jadwal Kuliah (UC-03)</h3>
            <p class="card-subtitle">Validasi konflik ruangan dan dosen berjalan otomatis (UC-09)</p>
          </div>
          <button type="button" class="btn btn-outline btn-xs" onclick="navigateTo('management')">
            Kelola Mata Kuliah / Dosen →
          </button>
        </div>

        <form id="schedule-form" class="form-stack">
          <div class="form-grid">
            <div class="form-group">
              <label for="sch-course">Mata Kuliah</label>
              <select id="sch-course" required>
                ${state.courses.map(c => `
                  <option value="${escapeHtml(c.name)}">${escapeHtml(c.code)} — ${escapeHtml(c.name)} (${c.sks} SKS)</option>
                `).join("")}
              </select>
            </div>
            <div class="form-group">
              <label for="sch-lecturer">Dosen Pengampu</label>
              <select id="sch-lecturer" required>
                ${lecturers.map(d => `<option value="${escapeHtml(d.name)}">${escapeHtml(d.name)}</option>`).join("")}
              </select>
            </div>
            <div class="form-group">
              <label for="sch-room">Ruangan</label>
              <select id="sch-room" required>
                ${state.rooms.map(r => `<option value="${escapeHtml(r.id)}">${escapeHtml(r.name)} (${r.capacity} kursi)</option>`).join("")}
              </select>
            </div>
            <div class="form-group">
              <label for="sch-date">Tanggal</label>
              <input type="date" id="sch-date" value="2026-12-07" required />
            </div>
            <div class="form-group">
              <label for="sch-start">Jam Mulai</label>
              <input type="time" id="sch-start" value="08:00" required />
            </div>
            <div class="form-group">
              <label for="sch-end">Jam Selesai</label>
              <input type="time" id="sch-end" value="10:00" required />
            </div>
          </div>

          <div id="conflict-banner" class="alert alert-danger hidden"></div>

          <div>
            <button type="submit" id="btn-save-schedule" class="btn btn-primary">Simpan Jadwal</button>
          </div>
        </form>
      </div>
    ` : ""}

    <div class="card">
      <div class="card-header">
        <div>
          <h3 class="card-title">Daftar Jadwal & Ketersediaan Ruang (UC-05)</h3>
          <p class="card-subtitle">Cari mata kuliah, dosen, atau filter berdasarkan ruangan</p>
        </div>
        <div class="filter-bar">
          <input type="text" id="filter-sch-query" placeholder="Cari mata kuliah atau dosen..." value="${escapeHtml(state.scheduleFilterQuery)}" />
          <select id="filter-sch-room">
            <option value="ALL">Semua Ruangan</option>
            ${state.rooms.map(r => `
              <option value="${escapeHtml(r.id)}" ${state.scheduleFilterRoom === r.id ? "selected" : ""}>${escapeHtml(r.name)}</option>
            `).join("")}
          </select>
        </div>
      </div>

      <div class="table-responsive">
        <table>
          <thead>
            <tr>
              <th>Tanggal</th>
              <th>Waktu</th>
              <th>Mata Kuliah</th>
              <th>Dosen</th>
              <th>Ruang & Kapasitas</th>
              ${isAdmin ? "<th>Aksi</th>" : ""}
            </tr>
          </thead>
          <tbody id="schedule-tbody">
            ${renderScheduleRows()}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderScheduleRows() {
  const isAdmin = state.currentUser.role === "Administrator";
  const q = state.scheduleFilterQuery.trim().toLowerCase();
  const roomFilter = state.scheduleFilterRoom;

  const filtered = state.schedules.filter(s => {
    const matchRoom = roomFilter === "ALL" || s.roomId === roomFilter;
    const matchQuery = !q || s.course.toLowerCase().includes(q) || s.lecturer.toLowerCase().includes(q);
    return matchRoom && matchQuery;
  });

  if (filtered.length === 0) {
    return `<tr><td colspan="${isAdmin ? 6 : 5}" class="empty-state">Tidak ada jadwal yang sesuai dengan filter.</td></tr>`;
  }

  return filtered.map(s => {
    const room = state.rooms.find(r => r.id === s.roomId);
    return `
      <tr>
        <td class="tabular">${escapeHtml(s.date)}</td>
        <td class="tabular"><strong>${escapeHtml(s.startTime)} - ${escapeHtml(s.endTime)}</strong></td>
        <td><strong>${escapeHtml(s.course)}</strong></td>
        <td>${escapeHtml(s.lecturer)}</td>
        <td>${room ? `${escapeHtml(room.name)} (${room.capacity} kursi)` : escapeHtml(s.roomId)}</td>
        ${isAdmin ? `<td><button class="btn btn-danger btn-xs" onclick="deleteSchedule(${s.id})">Hapus</button></td>` : ""}
      </tr>
    `;
  }).join("");
}

function checkScheduleConflict() {
  const roomId = document.getElementById("sch-room").value;
  const lecturer = document.getElementById("sch-lecturer").value;
  const date = document.getElementById("sch-date").value;
  const start = document.getElementById("sch-start").value;
  const end = document.getElementById("sch-end").value;

  const banner = document.getElementById("conflict-banner");
  const saveBtn = document.getElementById("btn-save-schedule");

  if (!start || !end || start >= end) {
    banner.innerHTML = `${ICONS.alert}<span><strong>Jam tidak valid:</strong> Jam selesai harus lebih besar dari jam mulai.</span>`;
    banner.classList.remove("hidden");
    saveBtn.disabled = true;
    return true;
  }

  const conflict = state.schedules.find(s => {
    if (s.date !== date) return false;
    const isOverlap = start < s.endTime && end > s.startTime;
    if (!isOverlap) return false;
    return s.roomId === roomId || s.lecturer === lecturer;
  });

  if (conflict) {
    const reason = conflict.roomId === roomId ? "Ruangan sudah terpakai" : "Dosen memiliki jadwal lain";
    banner.innerHTML = `${ICONS.alert}<span><strong>Jadwal Bentrok (UC-09):</strong> ${reason} pada ${conflict.date} (${conflict.startTime}–${conflict.endTime}) untuk <em>${escapeHtml(conflict.course)}</em>. Tombol Simpan dinonaktifkan.</span>`;
    banner.classList.remove("hidden");
    saveBtn.disabled = true;
    return true;
  }

  banner.classList.add("hidden");
  saveBtn.disabled = false;
  return false;
}

function attachScheduleEvents() {
  const filterQueryEl = document.getElementById("filter-sch-query");
  const filterRoomEl = document.getElementById("filter-sch-room");
  const tbodyEl = document.getElementById("schedule-tbody");

  filterQueryEl.addEventListener("input", function () {
    state.scheduleFilterQuery = this.value;
    tbodyEl.innerHTML = renderScheduleRows();
  });

  filterRoomEl.addEventListener("change", function () {
    state.scheduleFilterRoom = this.value;
    tbodyEl.innerHTML = renderScheduleRows();
  });

  if (state.currentUser.role !== "Administrator") return;

  ["sch-room", "sch-lecturer", "sch-date", "sch-start", "sch-end"].forEach(id => {
    document.getElementById(id).addEventListener("change", checkScheduleConflict);
    document.getElementById(id).addEventListener("input", checkScheduleConflict);
  });

  checkScheduleConflict();

  document.getElementById("schedule-form").addEventListener("submit", function (e) {
    e.preventDefault();
    if (checkScheduleConflict()) return;

    state.schedules.push({
      id: Date.now(),
      course: document.getElementById("sch-course").value,
      lecturer: document.getElementById("sch-lecturer").value,
      roomId: document.getElementById("sch-room").value,
      date: document.getElementById("sch-date").value,
      startTime: document.getElementById("sch-start").value,
      endTime: document.getElementById("sch-end").value
    });
    renderPage();
  });
}

function deleteSchedule(id) {
  state.schedules = state.schedules.filter(s => s.id !== id);
  renderPage();
}

// ==================== 5. KELOLA RUANG, DOSEN & MATA KULIAH (UC-02, UC-04) ====================
function viewManagement() {
  const editRoom = state.editingRoomId ? state.rooms.find(r => r.id === state.editingRoomId) : null;
  const editUser = state.editingUserId ? state.users.find(u => u.id === state.editingUserId) : null;
  const editCourse = state.editingCourseCode ? state.courses.find(c => c.code === state.editingCourseCode) : null;

  return `
    <div class="segmented-tabs">
      <button class="seg-tab ${state.manageTab === "rooms" ? "active" : ""}" onclick="switchManageTab('rooms')">
        ${ICONS.building}
        <span>Data Ruang (${state.rooms.length})</span>
      </button>
      <button class="seg-tab ${state.manageTab === "users" ? "active" : ""}" onclick="switchManageTab('users')">
        ${ICONS.users}
        <span>Akun & Dosen (${state.users.length})</span>
      </button>
      <button class="seg-tab ${state.manageTab === "courses" ? "active" : ""}" onclick="switchManageTab('courses')">
        ${ICONS.book}
        <span>Mata Kuliah (${state.courses.length})</span>
      </button>
    </div>

    ${state.manageTab === "rooms" ? `
      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">${editRoom ? `Edit Ruang: ${escapeHtml(editRoom.id)}` : "Tambah Ruang Kelas Baru (UC-02)"}</h3>
            <p class="card-subtitle">Data ruang otomatis tersinkronisasi ke denah Digital Twin 2D</p>
          </div>
          ${editRoom ? `<button type="button" class="btn btn-outline btn-xs" onclick="cancelEdit()">Batal Edit</button>` : ""}
        </div>
        <form id="room-form" class="form-grid">
          <div class="form-group">
            <label for="rm-id">Kode Ruang</label>
            <input type="text" id="rm-id" placeholder="Misal: R305" value="${editRoom ? escapeHtml(editRoom.id) : ""}" ${editRoom ? "readonly style='background:#F8FAFC'" : ""} required />
          </div>
          <div class="form-group">
            <label for="rm-name">Nama Ruang</label>
            <input type="text" id="rm-name" placeholder="Misal: Ruang 305 (Multimedia)" value="${editRoom ? escapeHtml(editRoom.name) : ""}" required />
          </div>
          <div class="form-group">
            <label for="rm-floor">Lokasi / Lantai</label>
            <input type="text" id="rm-floor" placeholder="Misal: Lantai 3 - Tengah" value="${editRoom ? escapeHtml(editRoom.floor) : ""}" required />
          </div>
          <div class="form-group">
            <label for="rm-cap">Kapasitas Kursi</label>
            <input type="number" id="rm-cap" min="5" value="${editRoom ? editRoom.capacity : 40}" required />
          </div>
          <div class="form-group" style="justify-content:flex-end;">
            <button type="submit" class="btn btn-primary">${editRoom ? "Simpan Perubahan" : "Tambah Ruang"}</button>
          </div>
        </form>
      </div>

      <div class="card">
        <div class="card-header"><h3 class="card-title">Daftar Ruang Kelas (${state.rooms.length})</h3></div>
        <div class="table-responsive">
          <table>
            <thead>
              <tr><th>Kode</th><th>Nama</th><th>Lokasi</th><th>Kapasitas</th><th>Aksi</th></tr>
            </thead>
            <tbody>
              ${state.rooms.map(r => `
                <tr>
                  <td><strong>${escapeHtml(r.id)}</strong></td>
                  <td>${escapeHtml(r.name)}</td>
                  <td>${escapeHtml(r.floor)}</td>
                  <td class="tabular">${r.capacity} kursi</td>
                  <td>
                    <div style="display:flex; gap:6px;">
                      <button class="btn btn-outline btn-xs" onclick="startEditRoom('${escapeHtml(r.id)}')">Edit</button>
                      <button class="btn btn-danger btn-xs" onclick="deleteRoom('${escapeHtml(r.id)}')">Hapus</button>
                    </div>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    ` : state.manageTab === "users" ? `
      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">${editUser ? `Edit Akun: ${escapeHtml(editUser.name)}` : "Tambah Akun / Dosen (UC-04)"}</h3>
            <p class="card-subtitle">Dosen yang ditambahkan otomatis muncul pada pilihan jadwal kuliah</p>
          </div>
          ${editUser ? `<button type="button" class="btn btn-outline btn-xs" onclick="cancelEdit()">Batal Edit</button>` : ""}
        </div>
        <form id="user-form" class="form-grid">
          <div class="form-group">
            <label for="usr-name">Nama Lengkap & Gelar</label>
            <input type="text" id="usr-name" placeholder="Contoh: Dr. Andi Pratama, M.Kom" value="${editUser ? escapeHtml(editUser.name) : ""}" required />
          </div>
          <div class="form-group">
            <label for="usr-email">Email</label>
            <input type="email" id="usr-email" placeholder="nama@kampus.ac.id" value="${editUser ? escapeHtml(editUser.email) : ""}" required />
          </div>
          <div class="form-group">
            <label for="usr-pass">Kata Sandi</label>
            <input type="text" id="usr-pass" value="${editUser ? escapeHtml(editUser.password) : "123"}" required />
          </div>
          <div class="form-group">
            <label for="usr-role">Role (Hak Akses)</label>
            <select id="usr-role">
              <option value="Dosen" ${!editUser || editUser.role === "Dosen" ? "selected" : ""}>Dosen (Read-Only)</option>
              <option value="Administrator" ${editUser && editUser.role === "Administrator" ? "selected" : ""}>Administrator (Full Access)</option>
            </select>
          </div>
          <div class="form-group" style="justify-content:flex-end;">
            <button type="submit" class="btn btn-primary">${editUser ? "Simpan Perubahan" : "Buat Akun"}</button>
          </div>
        </form>
      </div>

      <div class="card">
        <div class="card-header"><h3 class="card-title">Daftar Akun & Dosen (${state.users.length})</h3></div>
        <div class="table-responsive">
          <table>
            <thead>
              <tr><th>Nama</th><th>Email</th><th>Role</th><th>Aksi</th></tr>
            </thead>
            <tbody>
              ${state.users.map(u => `
                <tr>
                  <td><strong>${escapeHtml(u.name)}</strong></td>
                  <td>${escapeHtml(u.email)}</td>
                  <td><span class="role-badge pill ${u.role === "Administrator" ? "admin" : "dosen"}">${u.role}</span></td>
                  <td>
                    <div style="display:flex; gap:6px; align-items:center;">
                      <button class="btn btn-outline btn-xs" onclick="startEditUser(${u.id})">Edit</button>
                      ${u.id !== state.currentUser.id
                        ? `<button class="btn btn-danger btn-xs" onclick="deleteUser(${u.id})">Hapus</button>`
                        : `<small style="color:var(--text-secondary);">Aktif</small>`}
                    </div>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    ` : `
      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">${editCourse ? `Edit Mata Kuliah: ${escapeHtml(editCourse.code)}` : "Tambah Mata Kuliah Baru"}</h3>
            <p class="card-subtitle">Mata kuliah yang ditambahkan otomatis tersedia di formulir jadwal kuliah</p>
          </div>
          ${editCourse ? `<button type="button" class="btn btn-outline btn-xs" onclick="cancelEdit()">Batal Edit</button>` : ""}
        </div>
        <form id="course-form" class="form-grid">
          <div class="form-group">
            <label for="crs-code">Kode MK</label>
            <input type="text" id="crs-code" placeholder="Misal: IF307" value="${editCourse ? escapeHtml(editCourse.code) : ""}" ${editCourse ? "readonly style='background:#F8FAFC'" : ""} required />
          </div>
          <div class="form-group">
            <label for="crs-name">Nama Mata Kuliah</label>
            <input type="text" id="crs-name" placeholder="Misal: Keamanan Siber" value="${editCourse ? escapeHtml(editCourse.name) : ""}" required />
          </div>
          <div class="form-group">
            <label for="crs-sks">Jumlah SKS</label>
            <input type="number" id="crs-sks" min="1" max="6" value="${editCourse ? editCourse.sks : 3}" required />
          </div>
          <div class="form-group" style="justify-content:flex-end;">
            <button type="submit" class="btn btn-primary">${editCourse ? "Simpan Perubahan" : "Tambah Mata Kuliah"}</button>
          </div>
        </form>
      </div>

      <div class="card">
        <div class="card-header"><h3 class="card-title">Daftar Mata Kuliah (${state.courses.length})</h3></div>
        <div class="table-responsive">
          <table>
            <thead>
              <tr><th>Kode MK</th><th>Nama Mata Kuliah</th><th>SKS</th><th>Aksi</th></tr>
            </thead>
            <tbody>
              ${state.courses.map(c => `
                <tr>
                  <td><strong>${escapeHtml(c.code)}</strong></td>
                  <td>${escapeHtml(c.name)}</td>
                  <td class="tabular">${c.sks} SKS</td>
                  <td>
                    <div style="display:flex; gap:6px;">
                      <button class="btn btn-outline btn-xs" onclick="startEditCourse('${escapeHtml(c.code)}')">Edit</button>
                      <button class="btn btn-danger btn-xs" onclick="deleteCourse('${escapeHtml(c.code)}')">Hapus</button>
                    </div>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}
  `;
}

function switchManageTab(tab) {
  state.manageTab = tab;
  state.editingRoomId = null;
  state.editingUserId = null;
  state.editingCourseCode = null;
  renderPage();
}

function cancelEdit() {
  state.editingRoomId = null;
  state.editingUserId = null;
  state.editingCourseCode = null;
  renderPage();
}

function startEditRoom(id) {
  state.editingRoomId = id;
  renderPage();
}

function startEditUser(id) {
  state.editingUserId = id;
  renderPage();
}

function startEditCourse(code) {
  state.editingCourseCode = code;
  renderPage();
}

function attachManagementEvents() {
  const roomForm = document.getElementById("room-form");
  if (roomForm) {
    roomForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const id = document.getElementById("rm-id").value.trim().toUpperCase();
      const name = document.getElementById("rm-name").value.trim();
      const floor = document.getElementById("rm-floor").value.trim();
      const capacity = parseInt(document.getElementById("rm-cap").value, 10);

      if (state.editingRoomId) {
        const target = state.rooms.find(r => r.id === state.editingRoomId);
        if (target) {
          target.name = name;
          target.floor = floor;
          target.capacity = capacity;
        }
        state.editingRoomId = null;
      } else {
        if (state.rooms.some(r => r.id.toUpperCase() === id)) {
          return alert(`Kode ruang "${id}" sudah terdaftar.`);
        }
        state.rooms.push({
          id,
          name,
          floor,
          capacity,
          currentOccupancy: 0,
          facilities: { lamp: false, ac: false, projector: false }
        });
      }
      renderPage();
    });
  }

  const userForm = document.getElementById("user-form");
  if (userForm) {
    userForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("usr-name").value.trim();
      const email = document.getElementById("usr-email").value.trim();
      const password = document.getElementById("usr-pass").value;
      const role = document.getElementById("usr-role").value;

      if (state.editingUserId) {
        const target = state.users.find(u => u.id === state.editingUserId);
        if (target) {
          const oldName = target.name;
          target.name = name;
          target.email = email;
          target.password = password;
          target.role = role;
          state.schedules.forEach(s => {
            if (s.lecturer === oldName) s.lecturer = name;
          });
          if (state.currentUser.id === target.id) {
            state.currentUser = target;
            renderShellHeader();
          }
        }
        state.editingUserId = null;
      } else {
        if (state.users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
          return alert(`Email "${email}" sudah terdaftar.`);
        }
        state.users.push({ id: Date.now(), name, email, password, role });
      }
      renderPage();
    });
  }

  const courseForm = document.getElementById("course-form");
  if (courseForm) {
    courseForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const code = document.getElementById("crs-code").value.trim().toUpperCase();
      const name = document.getElementById("crs-name").value.trim();
      const sks = parseInt(document.getElementById("crs-sks").value, 10);

      if (state.editingCourseCode) {
        const target = state.courses.find(c => c.code === state.editingCourseCode);
        if (target) {
          const oldName = target.name;
          target.name = name;
          target.sks = sks;
          state.schedules.forEach(s => {
            if (s.course === oldName) s.course = name;
          });
        }
        state.editingCourseCode = null;
      } else {
        if (state.courses.some(c => c.code.toUpperCase() === code)) {
          return alert(`Kode mata kuliah "${code}" sudah terdaftar.`);
        }
        state.courses.push({ code, name, sks });
      }
      renderPage();
    });
  }
}

function deleteRoom(id) {
  if (state.rooms.length <= 1) return alert("Minimal harus ada 1 ruang kelas.");
  state.rooms = state.rooms.filter(r => r.id !== id);
  if (state.selectedRoomId === id) state.selectedRoomId = state.rooms[0].id;
  if (state.editingRoomId === id) state.editingRoomId = null;
  renderPage();
}

function deleteUser(id) {
  state.users = state.users.filter(u => u.id !== id);
  if (state.editingUserId === id) state.editingUserId = null;
  renderPage();
}

function deleteCourse(code) {
  if (state.courses.length <= 1) return alert("Minimal harus ada 1 mata kuliah.");
  state.courses = state.courses.filter(c => c.code !== code);
  if (state.editingCourseCode === code) state.editingCourseCode = null;
  renderPage();
}

// ==================== 6. ANALITIK UTILISASI (UC-08) ====================
function setAnalyticsPeriod(period) {
  state.analyticsPeriod = period;
  renderPage();
}

function viewAnalytics() {
  const avgOcc = Math.round(
    state.rooms.reduce((sum, r) => sum + (r.currentOccupancy / r.capacity) * 100, 0) / state.rooms.length
  );
  const periodLabels = { today: "Hari Ini", week: "Minggu Ini", month: "Bulan Ini" };

  return `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
      <div style="font-size:13px; color:var(--text-secondary);">
        Menampilkan ringkasan utilisasi ruang untuk periode <strong>${periodLabels[state.analyticsPeriod]}</strong>
      </div>
      <div class="segmented-tabs">
        <button class="seg-tab ${state.analyticsPeriod === "today" ? "active" : ""}" onclick="setAnalyticsPeriod('today')">Hari Ini</button>
        <button class="seg-tab ${state.analyticsPeriod === "week" ? "active" : ""}" onclick="setAnalyticsPeriod('week')">Minggu Ini</button>
        <button class="seg-tab ${state.analyticsPeriod === "month" ? "active" : ""}" onclick="setAnalyticsPeriod('month')">Bulan Ini</button>
      </div>
    </div>

    <div class="stats-grid">
      <div class="stat-card secondary">
        <div class="stat-top">
          <span class="stat-label">Rata-rata Okupansi Ruang</span>
          <div class="stat-icon">${ICONS.analytics}</div>
        </div>
        <div class="stat-value">${avgOcc}%</div>
        <div class="stat-meta">Berdasarkan data simulasi aktif</div>
      </div>

      <div class="stat-card">
        <div class="stat-top">
          <span class="stat-label">Total Jadwal Terdaftar</span>
          <div class="stat-icon">${ICONS.schedule}</div>
        </div>
        <div class="stat-value">${state.schedules.length}</div>
        <div class="stat-meta">${state.courses.length} mata kuliah aktif</div>
      </div>

      <div class="stat-card success">
        <div class="stat-top">
          <span class="stat-label">Jam Tersibuk (Peak Hour)</span>
          <div class="stat-icon">${ICONS.check}</div>
        </div>
        <div class="stat-value" style="font-size:22px;">09:00 - 11:00</div>
        <div class="stat-meta">Utilisasi puncak mencapai 92%</div>
      </div>
    </div>

    <div class="dt-layout">
      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Tingkat Keterisian per Ruang (%)</h3>
            <p class="card-subtitle">Dihitung otomatis dari data okupansi virtual</p>
          </div>
        </div>
        ${state.rooms.map(r => {
          const rawPct = Math.round((r.currentOccupancy / r.capacity) * 100);
          const pct = Math.min(100, rawPct);
          return `
            <div class="bar-row">
              <span><strong>${escapeHtml(r.id)}</strong></span>
              <div class="bar-track"><div class="bar-fill ${rawPct > 100 ? "peak" : ""}" style="width:${pct}%"></div></div>
              <strong class="tabular" style="text-align:right">${rawPct}%</strong>
            </div>
          `;
        }).join("")}
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Distribusi Jam Sibuk (Peak Hours)</h3>
            <p class="card-subtitle">Estimasi beban penggunaan ruang harian</p>
          </div>
        </div>
        ${INITIAL_ANALYTICS.peakHours.map(h => `
          <div class="bar-row">
            <span class="tabular">${h.label}</span>
            <div class="bar-track"><div class="bar-fill ${h.percent >= 85 ? "peak" : ""}" style="width:${h.percent}%"></div></div>
            <strong class="tabular" style="text-align:right">${h.percent}%</strong>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}
