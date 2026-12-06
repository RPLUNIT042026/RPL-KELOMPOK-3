// ==================== STATE APLIKASI ====================
const state = {
  currentUser: null,
  activePage: "dashboard",
  selectedRoomId: "R301",
  manageTab: "rooms",
  users: JSON.parse(JSON.stringify(INITIAL_USERS)),
  rooms: JSON.parse(JSON.stringify(INITIAL_ROOMS)),
  schedules: JSON.parse(JSON.stringify(INITIAL_SCHEDULES)),
  lastSimulation: null
};

// Daftar Menu + Hak Akses RBAC (Sesuai Matriks Mockup & Use Case)
const MENU_ITEMS = [
  { id: "dashboard", label: "Dashboard Utama", icon: "🏠", roles: ["Administrator", "Dosen"] },
  { id: "digital-twin", label: "Digital Twin 2D", icon: "🗺️", roles: ["Administrator", "Dosen"] },
  { id: "simulation", label: "Simulasi Okupansi", icon: "🧪", roles: ["Administrator"] },
  { id: "schedule", label: "Jadwal & Ketersediaan", icon: "📅", roles: ["Administrator", "Dosen"] },
  { id: "management", label: "Kelola Ruang & Akun", icon: "⚙️", roles: ["Administrator"] },
  { id: "analytics", label: "Analitik Utilisasi", icon: "📊", roles: ["Administrator"] }
];

// Helper Keamanan Teks HTML
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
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
    errEl.textContent = "Email atau kata sandi tidak valid!";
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
  document.getElementById("app-shell").classList.add("hidden");
  document.getElementById("login-screen").classList.remove("hidden");
  document.getElementById("login-form").reset();
});

document.getElementById("menu-toggle").addEventListener("click", function () {
  document.getElementById("sidebar").classList.toggle("open");
});

function renderShellHeader() {
  const user = state.currentUser;
  document.getElementById("user-name").textContent = user.name;
  const badge = document.getElementById("user-role-badge");
  badge.textContent = user.role === "Dosen" ? "Dosen (Read-Only)" : "Administrator";
  badge.className = "role-badge " + (user.role === "Administrator" ? "admin" : "dosen");
}

function renderSidebar() {
  const nav = document.getElementById("sidebar-nav");
  const allowedMenus = MENU_ITEMS.filter(m => m.roles.includes(state.currentUser.role));

  nav.innerHTML = allowedMenus.map(m => `
    <button class="nav-item ${state.activePage === m.id ? "active" : ""}" onclick="navigateTo('${m.id}')">
      <span>${m.icon}</span>
      <span>${m.label}</span>
    </button>
  `).join("");
}

function navigateTo(pageId) {
  const menu = MENU_ITEMS.find(m => m.id === pageId);
  if (!menu || !menu.roles.includes(state.currentUser.role)) return;
  state.activePage = pageId;
  document.getElementById("sidebar").classList.remove("open");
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

  return `
    ${state.currentUser.role === "Dosen" ? `
      <div class="alert alert-info">
        Anda masuk sebagai <strong>Dosen (Mode Read-Only)</strong>. Anda dapat memantau ketersediaan ruang, jadwal kuliah, dan denah Digital Twin 2D.
      </div>
    ` : ""}

    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-label">Total Ruang Kelas</div>
        <div class="stat-value">${total}</div>
        <div class="stat-meta">Terhubung ke Digital Twin 2D</div>
      </div>
      <div class="stat-card success">
        <div class="stat-label">Ruang Kosong / Tersedia</div>
        <div class="stat-value">${empty}</div>
        <div class="stat-meta">Siap digunakan</div>
      </div>
      <div class="stat-card secondary">
        <div class="stat-label">Ruang Terisi</div>
        <div class="stat-value">${occupied}</div>
        <div class="stat-meta">Sedang berlangsung perkuliahan</div>
      </div>
      <div class="stat-card danger">
        <div class="stat-label">Peringatan Kapasitas</div>
        <div class="stat-value">${over}</div>
        <div class="stat-meta">Melebihi batas kursi</div>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <div>
          <h3 class="card-title">Ringkasan Kondisi Ruang Terkini</h3>
          <p class="card-subtitle">Status okupansi & fasilitas virtual saat ini</p>
        </div>
        <button class="btn btn-primary btn-sm" onclick="navigateTo('digital-twin')">Buka Denah Digital Twin 2D →</button>
      </div>
      <div class="table-responsive">
        <table>
          <thead>
            <tr>
              <th>Ruangan</th>
              <th>Okupansi</th>
              <th>Status</th>
              <th>Fasilitas Virtual</th>
            </tr>
          </thead>
          <tbody>
            ${state.rooms.map(r => {
              const st = getRoomStatus(r);
              return `
                <tr>
                  <td><strong>${escapeHtml(r.name)}</strong><br><small style="color:#64748B">${escapeHtml(r.floor)}</small></td>
                  <td>${r.currentOccupancy} / ${r.capacity} kursi</td>
                  <td><span class="status-pill ${st.pillClass}">${st.label}</span></td>
                  <td>
                    Lampu: <b>${r.facilities.lamp ? "ON" : "OFF"}</b> ·
                    AC: <b>${r.facilities.ac ? "ON" : "OFF"}</b> ·
                    Proyektor: <b>${r.facilities.projector ? "ON" : "OFF"}</b>
                  </td>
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

  return `
    <div class="dt-layout">
      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Denah Virtual Digital Twin 2D</h3>
            <p class="card-subtitle">Klik salah satu ruang kelas untuk memeriksa detail kursi & fasilitas virtual</p>
          </div>
        </div>

        <div class="floorplan-box">
          <div class="floorplan-grid">
            ${state.rooms.slice(0, 2).map(r => renderRoom2DCard(r)).join("")}
          </div>
          <div class="corridor-label">══════════ KORIDOR UTAMA LANTAI 3 ══════════</div>
          <div class="floorplan-grid">
            ${state.rooms.slice(2).map(r => renderRoom2DCard(r)).join("")}
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Inspeksi Ruang: ${escapeHtml(selected.name)}</h3>
            <p class="card-subtitle">${escapeHtml(selected.floor)}</p>
          </div>
          <span class="status-pill ${selStatus.pillClass}">${selStatus.label}</span>
        </div>

        <p style="font-size:13px; margin-bottom:12px;">
          Okupansi Virtual: <strong>${selected.currentOccupancy}</strong> dari <strong>${selected.capacity}</strong> kursi
          (${Math.round((selected.currentOccupancy / selected.capacity) * 100)}%)
        </p>

        ${selStatus.code === "over" ? `
          <div class="alert alert-warning" style="margin-bottom:14px;">
            ⚠️ Jumlah peserta melebihi kapasitas kursi! Pertimbangkan pemindahan ke ruang yang lebih besar.
          </div>
        ` : ""}

        <h4 style="font-size:14px; margin-bottom:8px;">Status Fasilitas Virtual (Non-IoT)</h4>
        ${renderFacilityRow(selected, "lamp", "💡 Lampu Ruangan", isAdmin)}
        ${renderFacilityRow(selected, "ac", "❄️ Pendingin Udara (AC)", isAdmin)}
        ${renderFacilityRow(selected, "projector", "📽️ Proyektor Kelas", isAdmin)}

        ${!isAdmin ? `
          <div class="alert alert-info" style="margin-top:14px;">
            Mode Dosen: Kontrol fasilitas virtual dinonaktifkan (Read-Only).
          </div>
        ` : `
          <div style="margin-top:16px;">
            <button class="btn btn-outline btn-sm btn-full" onclick="navigateTo('simulation')">
              🧪 Jalankan Simulasi Okupansi pada Ruang Ini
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
    <div class="room-2d ${st.cardClass} ${isSelected ? "selected" : ""}" onclick="selectRoom2D('${room.id}')">
      <div class="room-2d-top">
        <span class="room-2d-name">${escapeHtml(room.id)}</span>
        <span class="status-pill ${st.pillClass}">${room.currentOccupancy}/${room.capacity}</span>
      </div>
      <div class="room-interior">
        <div class="whiteboard-2d"></div>
        <div class="seats-2d">${dotsHtml}</div>
      </div>
      <div style="font-size:12px; font-weight:600; margin-bottom:6px;">${escapeHtml(room.name)}</div>
      <div class="facility-icons">
        <span class="fac-chip ${room.facilities.lamp ? "on" : ""}">💡 ${room.facilities.lamp ? "ON" : "OFF"}</span>
        <span class="fac-chip ${room.facilities.ac ? "on" : ""}">❄️ ${room.facilities.ac ? "ON" : "OFF"}</span>
        <span class="fac-chip ${room.facilities.projector ? "on" : ""}">📽️ ${room.facilities.projector ? "ON" : "OFF"}</span>
      </div>
    </div>
  `;
}

function renderFacilityRow(room, key, label, isAdmin) {
  const isOn = room.facilities[key];
  return `
    <div class="facility-control-row">
      <span style="font-size:13px; font-weight:500;">${label}</span>
      ${isAdmin ? `
        <button class="btn btn-sm ${isOn ? "btn-primary" : "btn-outline"}" onclick="toggleFacility('${room.id}', '${key}')">
          ${isOn ? "ON (Matikan)" : "OFF (Nyalakan)"}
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
            <h3 class="card-title">Simulator Okupansi & Sensor Virtual</h3>
            <p class="card-subtitle">Simulasi jumlah peserta kelas tanpa perangkat keras IoT fisik</p>
          </div>
        </div>

        <form id="sim-form" class="form-stack">
          <div class="form-group">
            <label for="sim-room">Pilih Ruang Kelas</label>
            <select id="sim-room">
              ${state.rooms.map(r => `
                <option value="${r.id}" ${r.id === selected.id ? "selected" : ""}>
                  ${escapeHtml(r.name)} (Kapasitas: ${r.capacity} kursi)
                </option>
              `).join("")}
            </select>
          </div>

          <div class="form-group">
            <label for="sim-count">Jumlah Mahasiswa Simulasi</label>
            <input type="number" id="sim-count" min="0" max="200" value="${selected.currentOccupancy}" required />
          </div>

          <div class="form-group">
            <label>
              <input type="checkbox" id="sim-auto-facility" checked />
              Otomatis nyalakan Lampu, AC & Proyektor jika ruang terisi (> 0)
            </label>
          </div>

          <button type="submit" class="btn btn-primary">Jalankan Simulasi</button>
        </form>
      </div>

      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Hasil Simulasi Virtual</h3>
        </div>
        ${state.lastSimulation ? `
          <div class="alert ${state.lastSimulation.alertClass}" style="margin-bottom:14px;">
            <strong>${escapeHtml(state.lastSimulation.roomName)}</strong><br>
            Persentase Okupansi: <strong>${state.lastSimulation.percent}%</strong> (${state.lastSimulation.count}/${state.lastSimulation.capacity} kursi)<br>
            Status Sistem: <strong>${state.lastSimulation.statusLabel}</strong>
          </div>
          <p style="font-size:13px; color:#64748B;">
            Data ini langsung memperbarui denah <strong>Digital Twin 2D</strong> dan ringkasan di <strong>Dashboard Utama</strong>.
          </p>
          <button class="btn btn-outline btn-sm" style="margin-top:12px;" onclick="navigateTo('digital-twin')">
            Lihat Perubahan di Digital Twin 2D →
          </button>
        ` : `
          <p style="font-size:13px; color:#64748B;">
            Pilih ruangan dan masukkan jumlah mahasiswa, lalu klik <strong>Jalankan Simulasi</strong> untuk melihat hasil kalkulasi okupansi.
          </p>
        `}
      </div>
    </div>
  `;
}

function attachSimulationEvents() {
  document.getElementById("sim-form").addEventListener("submit", function (e) {
    e.preventDefault();
    const roomId = document.getElementById("sim-room").value;
    const count = parseInt(document.getElementById("sim-count").value, 10) || 0;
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
            <p class="card-subtitle">Dilengkapi Validasi Konflik Jadwal Otomatis (UC-09)</p>
          </div>
        </div>

        <form id="schedule-form" class="form-stack">
          <div class="form-grid">
            <div class="form-group">
              <label for="sch-course">Mata Kuliah</label>
              <input type="text" id="sch-course" placeholder="Contoh: Pemrograman Web" required />
            </div>
            <div class="form-group">
              <label for="sch-lecturer">Dosen Pengampu</label>
              <select id="sch-lecturer">
                ${lecturers.map(d => `<option value="${escapeHtml(d.name)}">${escapeHtml(d.name)}</option>`).join("")}
              </select>
            </div>
            <div class="form-group">
              <label for="sch-room">Ruangan</label>
              <select id="sch-room">
                ${state.rooms.map(r => `<option value="${r.id}">${escapeHtml(r.name)} (${r.capacity} kursi)</option>`).join("")}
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

          <!-- Banner Peringatan Konflik (UC-09) -->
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
          <p class="card-subtitle">Menampilkan jadwal perkuliahan aktif</p>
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
          <tbody>
            ${state.schedules.map(s => {
              const room = state.rooms.find(r => r.id === s.roomId);
              return `
                <tr>
                  <td>${escapeHtml(s.date)}</td>
                  <td><strong>${escapeHtml(s.startTime)} - ${escapeHtml(s.endTime)}</strong></td>
                  <td>${escapeHtml(s.course)}</td>
                  <td>${escapeHtml(s.lecturer)}</td>
                  <td>${room ? `${escapeHtml(room.name)} (${room.capacity} kursi)` : s.roomId}</td>
                  ${isAdmin ? `<td><button class="btn btn-danger btn-sm" onclick="deleteSchedule(${s.id})">Hapus</button></td>` : ""}
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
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
    banner.innerHTML = "⛔ <strong>Jam tidak valid:</strong> Jam selesai harus lebih besar dari jam mulai.";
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
    const reason = conflict.roomId === roomId ? "Ruangan sudah dipakai" : "Dosen sudah memiliki jadwal lain";
    banner.innerHTML = `🚨 <strong>Jadwal Bentrok (UC-09):</strong> ${reason} pada ${conflict.date} (${conflict.startTime}–${conflict.endTime}) untuk mata kuliah <em>${escapeHtml(conflict.course)}</em>. Tombol Simpan dinonaktifkan.`;
    banner.classList.remove("hidden");
    saveBtn.disabled = true;
    return true;
  }

  banner.classList.add("hidden");
  saveBtn.disabled = false;
  return false;
}

function attachScheduleEvents() {
  if (state.currentUser.role !== "Administrator") return;

  ["sch-room", "sch-lecturer", "sch-date", "sch-start", "sch-end"].forEach(id => {
    document.getElementById(id).addEventListener("change", checkScheduleConflict);
  });

  // Cek awal saat form terbuka (karena default 08:00-10:00 R301 bentrok dengan RPL!)
  checkScheduleConflict();

  document.getElementById("schedule-form").addEventListener("submit", function (e) {
    e.preventDefault();
    if (checkScheduleConflict()) return;

    state.schedules.push({
      id: Date.now(),
      course: document.getElementById("sch-course").value.trim(),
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

// ==================== 5. KELOLA RUANG & AKUN (UC-02, UC-04) ====================
function viewManagement() {
  return `
    <div class="tabs">
      <button class="btn ${state.manageTab === "rooms" ? "btn-primary" : "btn-outline"}" onclick="switchManageTab('rooms')">
        🏫 Kelola Data Ruang (UC-02)
      </button>
      <button class="btn ${state.manageTab === "users" ? "btn-primary" : "btn-outline"}" onclick="switchManageTab('users')">
        👥 Kelola Akun & Hak Akses (UC-04)
      </button>
    </div>

    ${state.manageTab === "rooms" ? `
      <div class="card">
        <div class="card-header"><h3 class="card-title">Tambah Ruang Kelas Baru</h3></div>
        <form id="room-form" class="form-grid">
          <div class="form-group">
            <label>Kode Ruang</label>
            <input type="text" id="rm-id" placeholder="Misal: R305" required />
          </div>
          <div class="form-group">
            <label>Nama Ruang</label>
            <input type="text" id="rm-name" placeholder="Misal: Ruang 305 (Multimedia)" required />
          </div>
          <div class="form-group">
            <label>Lokasi / Lantai</label>
            <input type="text" id="rm-floor" placeholder="Misal: Lantai 3 - Tengah" required />
          </div>
          <div class="form-group">
            <label>Kapasitas Kursi</label>
            <input type="number" id="rm-cap" min="5" value="40" required />
          </div>
          <div class="form-group" style="justify-content:flex-end;">
            <button type="submit" class="btn btn-primary">Tambah Ruang</button>
          </div>
        </form>
      </div>

      <div class="card">
        <div class="card-header"><h3 class="card-title">Daftar Ruang Kelas</h3></div>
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
                  <td>${r.capacity} kursi</td>
                  <td><button class="btn btn-danger btn-sm" onclick="deleteRoom('${r.id}')">Hapus</button></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    ` : `
      <div class="card">
        <div class="card-header"><h3 class="card-title">Tambah Akun Pengguna</h3></div>
        <form id="user-form" class="form-grid">
          <div class="form-group">
            <label>Nama Lengkap</label>
            <input type="text" id="usr-name" required />
          </div>
          <div class="form-group">
            <label>Email</label>
            <input type="email" id="usr-email" required />
          </div>
          <div class="form-group">
            <label>Kata Sandi Awal</label>
            <input type="text" id="usr-pass" value="123" required />
          </div>
          <div class="form-group">
            <label>Role (Hak Akses)</label>
            <select id="usr-role">
              <option value="Dosen">Dosen (Read-Only)</option>
              <option value="Administrator">Administrator (Full Access)</option>
            </select>
          </div>
          <div class="form-group" style="justify-content:flex-end;">
            <button type="submit" class="btn btn-primary">Buat Akun</button>
          </div>
        </form>
      </div>

      <div class="card">
        <div class="card-header"><h3 class="card-title">Daftar Akun Sistem</h3></div>
        <div class="table-responsive">
          <table>
            <thead>
              <tr><th>Nama</th><th>Email</th><th>Role</th><th>Aksi</th></tr>
            </thead>
            <tbody>
              ${state.users.map(u => `
                <tr>
                  <td>${escapeHtml(u.name)}</td>
                  <td>${escapeHtml(u.email)}</td>
                  <td><span class="role-badge ${u.role === "Administrator" ? "admin" : "dosen"}">${u.role}</span></td>
                  <td>
                    ${u.id !== state.currentUser.id
                      ? `<button class="btn btn-danger btn-sm" onclick="deleteUser(${u.id})">Hapus</button>`
                      : `<small style="color:#64748B;">Sedang login</small>`}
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
  renderPage();
}

function attachManagementEvents() {
  const roomForm = document.getElementById("room-form");
  if (roomForm) {
    roomForm.addEventListener("submit", function (e) {
      e.preventDefault();
      state.rooms.push({
        id: document.getElementById("rm-id").value.trim().toUpperCase(),
        name: document.getElementById("rm-name").value.trim(),
        floor: document.getElementById("rm-floor").value.trim(),
        capacity: parseInt(document.getElementById("rm-cap").value, 10),
        currentOccupancy: 0,
        facilities: { lamp: false, ac: false, projector: false }
      });
      renderPage();
    });
  }

  const userForm = document.getElementById("user-form");
  if (userForm) {
    userForm.addEventListener("submit", function (e) {
      e.preventDefault();
      state.users.push({
        id: Date.now(),
        name: document.getElementById("usr-name").value.trim(),
        email: document.getElementById("usr-email").value.trim(),
        password: document.getElementById("usr-pass").value,
        role: document.getElementById("usr-role").value
      });
      renderPage();
    });
  }
}

function deleteRoom(id) {
  if (state.rooms.length <= 1) return alert("Minimal harus ada 1 ruang kelas!");
  state.rooms = state.rooms.filter(r => r.id !== id);
  if (state.selectedRoomId === id) state.selectedRoomId = state.rooms[0].id;
  renderPage();
}

function deleteUser(id) {
  state.users = state.users.filter(u => u.id !== id);
  renderPage();
}

// ==================== 6. ANALITIK UTILISASI (UC-08) ====================
function viewAnalytics() {
  const avgOcc = Math.round(
    state.rooms.reduce((sum, r) => sum + (r.currentOccupancy / r.capacity) * 100, 0) / state.rooms.length
  );

  return `
    <div class="stats-grid">
      <div class="stat-card secondary">
        <div class="stat-label">Rata-rata Okupansi Ruang</div>
        <div class="stat-value">${avgOcc}%</div>
        <div class="stat-meta">Berdasarkan data simulasi aktif</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Total Jadwal Terdaftar</div>
        <div class="stat-value">${state.schedules.length}</div>
        <div class="stat-meta">Sesi perkuliahan terjadwal</div>
      </div>
      <div class="stat-card success">
        <div class="stat-label">Jam Tersibuk (Peak Hour)</div>
        <div class="stat-value">09:00 - 11:00</div>
        <div class="stat-meta">Utilisasi mencapai 92%</div>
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
          const pct = Math.min(100, Math.round((r.currentOccupancy / r.capacity) * 100));
          return `
            <div class="bar-row">
              <span>${escapeHtml(r.id)}</span>
              <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
              <strong>${Math.round((r.currentOccupancy / r.capacity) * 100)}%</strong>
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
            <span>${h.label}</span>
            <div class="bar-track"><div class="bar-fill" style="width:${h.percent}%"></div></div>
            <strong>${h.percent}%</strong>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}
