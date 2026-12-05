/* ==========================================================
   SuaraKita — components.js
   Ikon SVG + komponen yang dipakai berulang di banyak halaman
   (navbar, footer, sidebar, topbar). Edit di sini sekali,
   berlaku di semua halaman.
   ========================================================== */
SK.icons = {
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  calendar: '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
  eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
  share: '<path d="m15 14 5-5-5-5"/><path d="M20 9H9.5A5.5 5.5 0 0 0 4 14.5 5.5 5.5 0 0 0 9.5 20H13"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  plusSquare: '<rect width="18" height="18" x="3" y="3" rx="3"/><path d="M8 12h8"/><path d="M12 8v8"/>',
  grid: '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
  fileText: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
  settings: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  checkCheck: '<path d="M18 6 7 17l-5-5"/><path d="m22 10-7.5 7.5L13 16"/>',
  mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
  shieldCheck: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  lock: '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  idCard: '<path d="M16 10h2"/><path d="M16 14h2"/><path d="M6.17 15a3 3 0 0 1 5.66 0"/><circle cx="9" cy="11" r="2"/><rect x="2" y="5" width="20" height="14" rx="2"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
  send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
  sprout: '<path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/>',
  rocket: '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',
  arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  chevLeft: '<path d="m15 18-6-6 6-6"/>',
  chevRight: '<path d="m9 18 6-6-6-6"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
  menu: '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>',
  user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  sort: '<path d="M21 6H3"/><path d="M15 12H3"/><path d="M17 18H3"/>',
  barChart: '<path d="M12 20V10"/><path d="M18 20V4"/><path d="M6 20v-4"/>',
  briefcase: '<rect width="20" height="14" x="2" y="7" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
  edit: '<path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"/>',
  pen: '<path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  pointer: '<path d="m9 9 5 12 1.8-5.2L21 14Z"/><path d="m7.2 2.2.8 2.8"/><path d="m2.2 7.2 2.8.8"/><path d="M11 5.1 9.5 6.5"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
};
SK.icon = (name, cls = "") => `<svg class="icon ${cls}" viewBox="0 0 24 24" aria-hidden="true">${SK.icons[name] || ""}</svg>`;

SK.logo = (light = false) =>
  `<a class="logo${light ? " light" : ""}" href="${SK.base}index.html" aria-label="SuaraKita">SuaraKita<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="12" cy="12" r="3.2" fill="currentColor"/></svg></a>`;

SK.toast = (msg) => {
  let t = document.querySelector(".toast");
  if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(SK._toastTimer);
  SK._toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
};

/* ---------- Navbar & footer (halaman publik) ---------- */
SK.renderNavbar = (el) => {
  const active = document.body.dataset.nav;
  const links = [
    ["beranda", "index.html", "Beranda"],
    ["lacak", "lacak-laporan.html", "Lacak Laporan"],
    ["berita", "berita.html", "Informasi & Berita"],
    ["cara", "cara-kerja.html", "Cara Kerja"],
  ];
  const loggedIn = !!SK.getSession();
  const actions = loggedIn
    ? `<a class="btn btn-primary" href="dashboard/dashboard.html">Dashboard</a>`
    : `<a class="btn" href="masuk.html">Masuk</a><a class="btn btn-primary" href="daftar.html">Daftar</a>`;
  el.className = "navbar";
  el.innerHTML = `
    <div class="container">
      ${SK.logo()}
      <ul class="nav-links">
        ${links.map(([k, href, label]) => `<li><a href="${href}" class="${k === active ? "active" : ""}">${label.replace("&", "&amp;")}</a></li>`).join("")}
      </ul>
      <div class="nav-actions">${actions}</div>
      <button class="nav-toggle" aria-label="Buka menu" aria-expanded="false">${SK.icon("menu")}</button>
    </div>`;
  el.querySelector(".nav-toggle").addEventListener("click", (e) => {
    const open = el.classList.toggle("open");
    e.currentTarget.setAttribute("aria-expanded", open);
  });
};

SK.renderFooter = (el) => {
  el.className = "footer";
  el.innerHTML = `
    <div class="container">
      <div>${SK.logo(true)}</div>
      <div>
        <h4>Navigasi</h4>
        <ul>
          <li><a href="index.html">Beranda</a></li>
          <li><a href="lacak-laporan.html">Lacak Laporan</a></li>
          <li><a href="berita.html">Informasi &amp; Berita</a></li>
          <li><a href="cara-kerja.html">Cara Kerja</a></li>
          <li><a href="masuk.html">Login</a></li>
        </ul>
      </div>
      <div class="emergency">
        <h4>Kontak Darurat</h4>
        <ul>
          <li><a href="tel:110">Polisi</a></li>
          <li><a href="tel:119">Ambulans</a></li>
          <li><a href="tel:113">Pemadam Kebakaran</a></li>
        </ul>
      </div>
      <div>
        <h4>Kontak SuaraKita</h4>
        <ul>
          <li><a href="mailto:suarakita@kontak.com">suarakita@kontak.com</a></li>
          <li>surakita.com</li>
        </ul>
      </div>
    </div>`;
};

/* ---------- Sidebar & topbar (area dashboard) ---------- */
SK.renderSidebar = (el) => {
  const active = document.body.dataset.nav;
  const item = (k, href, icon, label) => `<a href="${href}" class="${k === active ? "active" : ""}">${SK.icon(icon)}${label}</a>`;
  el.className = "sidebar";
  el.innerHTML = `
    ${SK.logo(true)}
    <div class="side-label">Menu utama</div>
    <nav class="side-nav" aria-label="Menu dashboard">
      ${item("dashboard", "dashboard.html", "grid", "Dashboard")}
      ${item("buat", "buat-laporan.html", "plus", "Buat Laporan")}
      ${item("laporan", "laporan-saya.html", "fileText", "Laporan Saya")}
      ${item("lacak", "lacak-laporan.html", "search", "Lacak Laporan")}
    </nav>
    <div class="side-label">Akun</div>
    <nav class="side-nav" aria-label="Menu akun">
      ${item("notif", "notifikasi.html", "bell", "Notifikasi")}
      ${item("profil", "profil.html", "user", "Profil &amp; Pengaturan")}
    </nav>`;
};

SK.renderTopbar = (el) => {
  const u = SK.currentUser();
  const hasUnread = SK.getNotifs().some((n) => n.unread);
  el.className = "topbar";
  el.innerHTML = `
    <button class="side-toggle" aria-label="Buka menu">${SK.icon("menu")}</button>
    <form class="top-search" id="topSearch" role="search">
      ${SK.icon("search")}
      <input type="search" name="q" placeholder="Cari laporan, berita, atau bantuan..." aria-label="Cari">
    </form>
    <div class="top-right">
      <a class="icon-btn" href="notifikasi.html" aria-label="Notifikasi">${SK.icon("bell")}${hasUnread ? '<span class="dot"></span>' : ""}</a>
      <div class="user-chip">
        <div class="avatar">${SK.esc(SK.initials(u.name))}</div>
        <div><strong>${SK.esc(u.name)}</strong><small>Warga</small></div>
      </div>
    </div>`;
  el.querySelector(".side-toggle").addEventListener("click", () => document.getElementById("sidebar").classList.toggle("open"));
  el.querySelector("#topSearch").addEventListener("submit", (e) => {
    e.preventDefault();
    const q = e.target.q.value.trim();
    if (!q) return;
    location.href = /^#?IDL-/i.test(q) ? `lacak-laporan.html?id=${encodeURIComponent(q)}` : `laporan-saya.html?q=${encodeURIComponent(q)}`;
  });
};

/* ---------- Kartu berita (dipakai di beranda, berita, dashboard) ---------- */
SK.newsCard = (n) => `
  <a class="news-card" href="${SK.base}detail-berita.html?id=${n.id}">
    <div class="thumb"><img src="${SK.base}${n.img}" alt="" loading="lazy"><span class="badge">${SK.esc(n.type)}</span></div>
    <div class="body">
      <h3>${SK.esc(n.title)}</h3>
      <div class="meta">${SK.icon("calendar")}<span>${SK.esc(n.date)}</span></div>
    </div>
  </a>`;
