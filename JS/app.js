/* ==========================================================
   SuaraKita — app.js
   Logika per halaman. Halaman dikenali dari <body data-page="...">
   ========================================================== */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const page = document.body.dataset.page;

  /* ---------- Komponen bersama ---------- */
  const nav = $("#site-nav"); if (nav) SK.renderNavbar(nav);
  const foot = $("#site-footer"); if (foot) SK.renderFooter(foot);
  const side = $("#sidebar"); if (side) SK.renderSidebar(side);
  const top = $("#topbar"); if (top) SK.renderTopbar(top);

  /* Ikon statis di HTML: <i data-icon="nama"></i> diganti jadi SVG */
  const hydrateIcons = (root = document) => $$("[data-icon]", root).forEach((el) => { el.outerHTML = SK.icon(el.dataset.icon); });
  hydrateIcons();

  /* ---------- Kartu hasil pelacakan ---------- */
  function reportCard(r) {
    const meta = SK.statusMeta[r.status];
    const s = r.steps || {};
    const defs = [
      { name: "Membuat Laporan", icon: "edit", time: s.created },
      { name: "Verifikasi Laporan", icon: "shieldCheck", time: s.verified },
      { name: "Penanganan", icon: "users", time: s.handling },
      { name: "Selesai", icon: "shieldCheck", time: s.done },
    ];
    const activeIdx = r.status === "menunggu" ? 1 : r.status === "diproses" ? 2 : 4;
    const steps = defs.map((d, i) => {
      const state = i < activeIdx ? "done" : i === activeIdx ? "active" : "pending";
      let sub = "";
      if (state === "done") sub = `<small>Selesai - ${SK.esc(d.time)}</small>`;
      if (state === "active" && i === 1) sub = `<small class="now">Menunggu verifikasi petugas</small>`;
      if (state === "active" && i === 2) sub = `<small class="now">Sedang ditangani oleh ${SK.esc(r.unit || "petugas")}</small><small>Aktif - ${SK.esc(d.time)}</small>`;
      return `<div class="tl-item ${state}">
        <div class="tl-dot">${SK.icon(state === "done" ? "check" : d.icon)}</div>
        <strong>${d.name}</strong>${sub}</div>`;
    }).join("");

    let log = r.log;
    if (!log) {
      log = [];
      if (s.done) log.push(`${s.done} - Laporan dinyatakan selesai${r.unit ? " oleh " + r.unit : ""}.`);
      if (s.handling) log.push(`${s.handling} - Laporan diteruskan ke ${r.unit || "petugas"} untuk ditindaklanjuti.`);
      if (s.verified) log.push(`${s.verified} - Laporan telah diverifikasi oleh Admin.`);
      log.push(`${s.created} - Laporan dibuat oleh Pengguna.`);
    }
    return `<article class="result-card" aria-live="polite">
      <div class="result-top">
        <div><h3>ID Laporan : ${SK.esc(r.id)}</h3><p>Dibuat pada: ${SK.esc(r.createdLong)}</p></div>
        <span class="status-pill ${meta.cls}">${meta.label}</span>
      </div>
      <div class="result-sum">
        <div><h4>${SK.esc(r.subject || r.title)}</h4><p>${SK.esc(r.desc)}</p></div>
        ${r.img ? `<img src="${SK.asset(r.img)}" alt="Foto laporan">` : ""}
      </div>
      <div class="timeline">${steps}</div>
      <div class="history"><h4>Riwayat Aktivitas</h4><ul>${log.map((l) => `<li>${SK.esc(l)}</li>`).join("")}</ul></div>
    </article>`;
  }

  /* ---------- Pelacak (publik & dashboard) ---------- */
  function initTracker() {
    const form = $("#trackForm"), input = $("#trackInput"), out = $("#trackResult");
    const steps = $("#trackSteps");
    const run = (raw) => {
      const q = raw.trim();
      if (steps) steps.hidden = !!q;
      if (!q) { out.innerHTML = `<p class="empty-state">Masukkan ID laporan terlebih dahulu.</p>`; return; }
      const r = SK.findReport(q);
      out.innerHTML = r ? reportCard(r) : `<p class="empty-state">Laporan dengan ID <strong>${SK.esc(q)}</strong> tidak ditemukan. Periksa kembali ID laporan Anda.</p>`;
    };
    form.addEventListener("submit", (e) => { e.preventDefault(); run(input.value); });
    const pre = new URLSearchParams(location.search).get("id");
    if (pre) { input.value = pre; run(pre); }
  }

  /* ---------- Beranda ---------- */
  function initHome() {
    $("#newsHome").innerHTML = [5, 6, 7].map((id) => SK.newsCard(SK.newsById(id))).join("");
  }

  /* ---------- Berita ---------- */
  function initBerita() {
    const PER_PAGE = 6;
    const hidden = new Set([...SK.FEATURED_IDS, ...SK.SIDE_IDS]);
    const pool = SK.NEWS.filter((n) => !hidden.has(n.id));
    const state = { cat: "Semua", q: "", page: 1 };

    /* berita utama + dots */
    const feat = SK.FEATURED_IDS.map(SK.newsById);
    let fi = 0, timer;
    const drawFeatured = () => {
      const n = feat[fi];
      $("#featured").innerHTML = `
        <img src="${n.img}" alt="">
        <span class="tag">${SK.icon("rocket")} Berita Utama</span>
        <div class="inner">
          <h2>${SK.esc(n.title)}</h2>
          <div class="meta"><span>${SK.icon("calendar")}${SK.esc(n.date)}</span><span>${SK.icon("eye")}${SK.esc(n.views)} Dilihat</span></div>
          <p>${SK.esc(n.excerpt || "")}</p>
          <a class="btn" href="detail-berita.html?id=${n.id}">Baca Selengkapnya ${SK.icon("arrowRight")}</a>
        </div>
        ${feat.length > 1 ? `<div class="dots">${feat.map((_, i) => `<button class="${i === fi ? "on" : ""}" data-i="${i}" aria-label="Berita utama ${i + 1}"></button>`).join("")}</div>` : ""}`;
      $$("#featured .dots button").forEach((b) => b.addEventListener("click", () => { fi = +b.dataset.i; drawFeatured(); }));
    };
    drawFeatured();
    if (feat.length > 1) timer = setInterval(() => { fi = (fi + 1) % feat.length; drawFeatured(); }, 6000);

    /* daftar samping */
    $("#sideList").innerHTML = SK.SIDE_IDS.map(SK.newsById).map((n) => `
      <a class="side-item" href="detail-berita.html?id=${n.id}">
        <img src="${n.img}" alt="" loading="lazy">
        <div class="t"><h3>${SK.esc(n.title)}</h3>
          <div class="meta"><span>${SK.icon("calendar")}${SK.esc(n.date)}</span><span>${SK.icon("eye")}${SK.esc(n.views)} Dilihat</span><span class="share">${SK.icon("share")}</span></div>
        </div></a>`).join("");

    /* filter + pencarian + paginasi */
    const draw = () => {
      const q = state.q.toLowerCase();
      const list = pool.filter((n) => (state.cat === "Semua" || n.cat === state.cat) && n.title.toLowerCase().includes(q));
      const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
      state.page = Math.min(state.page, pages);
      const slice = list.slice((state.page - 1) * PER_PAGE, state.page * PER_PAGE);
      $("#newsGrid").innerHTML = slice.length ? slice.map(SK.newsCard).join("") : `<p class="empty-state" style="grid-column:1/-1">Tidak ada berita yang cocok.</p>`;
      const pg = $("#pagination");
      if (pages < 2) { pg.innerHTML = ""; return; }
      let h = `<button data-p="${state.page - 1}" ${state.page === 1 ? "disabled" : ""} aria-label="Sebelumnya">${SK.icon("chevLeft")}</button>`;
      for (let i = 1; i <= pages; i++) h += `<button data-p="${i}" class="${i === state.page ? "on" : ""}">${i}</button>`;
      h += `<button data-p="${state.page + 1}" ${state.page === pages ? "disabled" : ""} aria-label="Berikutnya">${SK.icon("chevRight")}</button>`;
      pg.innerHTML = h;
    };
    $("#pagination").addEventListener("click", (e) => {
      const b = e.target.closest("button[data-p]"); if (!b || b.disabled) return;
      state.page = +b.dataset.p; draw(); $("#newsGrid").scrollIntoView({ behavior: "smooth", block: "start" });
    });
    $$(".chip").forEach((c) => c.addEventListener("click", () => {
      $$(".chip").forEach((x) => x.classList.remove("on")); c.classList.add("on");
      state.cat = c.dataset.cat; state.page = 1; draw();
    }));
    $("#newsSearch").addEventListener("input", (e) => { state.q = e.target.value; state.page = 1; draw(); });
    draw();
  }

  /* ---------- Detail berita ---------- */
  function initDetail() {
    const id = new URLSearchParams(location.search).get("id") || 1;
    const n = SK.newsById(id) || SK.newsById(1);
    document.title = `${n.title} — SuaraKita`;
    const catIcon = n.cat === "Lingkungan" ? "sprout" : "fileText";
    $("#article").innerHTML = `
      <span class="cat">${SK.icon(catIcon)} ${SK.esc(n.cat)}</span>
      <h1>${SK.esc(n.title)}</h1>
      <div class="meta-row">
        <span>${SK.icon("calendar")}${SK.esc(n.date)}</span>
        <span>${SK.icon("user")}${SK.esc(n.author)}</span>
        <span>${SK.icon("eye")}${SK.esc(n.views)} Dilihat</span>
        <button class="btn-share" id="shareBtn">Bagikan ${SK.icon("share")}</button>
      </div>
      <div class="cover"><img src="${n.img}" alt="${SK.esc(n.title)}"></div>
      <div class="content">${n.body.map((p) => `<p>${p}</p>`).join("")}</div>
      <div class="tags"><strong>Tagar :</strong>${(n.tags || []).map((t) => `<span>#${SK.esc(t)}</span>`).join("")}</div>`;
    $("#crumbTitle").textContent = n.title;
    $("#related").innerHTML = SK.SIDE_IDS.map(SK.newsById).filter((x) => x.id !== n.id).concat(n.id !== 1 ? [SK.newsById(1)] : []).slice(0, 3).map((x) => `
      <a class="side-item" href="detail-berita.html?id=${x.id}">
        <img src="${x.img}" alt="" loading="lazy">
        <div class="t"><h3>${SK.esc(x.title)}</h3>
          <div class="meta"><span>${SK.icon("calendar")}${SK.esc(x.date)}</span><span>${SK.icon("eye")}${SK.esc(x.views)} Dilihat</span><span class="share">${SK.icon("share")}</span></div>
        </div></a>`).join("");
    $("#shareBtn").addEventListener("click", async () => {
      try {
        if (navigator.share) await navigator.share({ title: n.title, url: location.href });
        else { await navigator.clipboard.writeText(location.href); SK.toast("Tautan berita disalin"); }
      } catch { /* dibatalkan */ }
    });
  }

  /* ---------- Validasi form sederhana ---------- */
  const setErr = (field, msg) => {
    field.classList.toggle("invalid", !!msg);
    const e = $(".err", field); if (e) e.textContent = msg || "";
    return !msg;
  };
  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const PHONE = /^(\+62|62|0)8\d{7,12}$/;
  const msgBox = (form, type, text) => { const m = $(".form-msg", form); m.className = `form-msg show ${type}`; m.textContent = text; };

  /* ---------- Masuk ---------- */
  function initLogin() {
    const form = $("#loginForm");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const id = form.identity.value.trim(), pw = form.password.value;
      const okId = setErr($("#f-identity"), !id ? "Email atau nomor telepon wajib diisi." : !(EMAIL.test(id) || PHONE.test(id.replace(/[\s-]/g, ""))) ? "Format email atau nomor telepon tidak valid." : "");
      const okPw = setErr($("#f-password"), !pw ? "Kata sandi wajib diisi." : pw.length < 6 ? "Kata sandi minimal 6 karakter." : "");
      if (!okId || !okPw) return;
      /* DEMO: tidak ada server. Cocokkan dengan akun yang didaftarkan di browser ini, kalau tidak ada pakai akun demo. */
      const users = SK.store.get("sk_users", []);
      const found = users.find((u) => u.email.toLowerCase() === id.toLowerCase() || u.phone.replace(/[\s-]/g, "") === id.replace(/[\s-]/g, ""));
      SK.store.set("sk_session", found || { ...SK.DEMO_USER, email: EMAIL.test(id) ? id : SK.DEMO_USER.email });
      msgBox(form, "ok", "Berhasil masuk. Mengalihkan ke dashboard...");
      setTimeout(() => (location.href = "dashboard/dashboard.html"), 700);
    });
  }

  /* ---------- Daftar ---------- */
  function initRegister() {
    const form = $("#registerForm");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const v = Object.fromEntries(new FormData(form));
      const ok = [
        setErr($("#f-name"), v.name.trim().length < 3 ? "Nama lengkap minimal 3 karakter." : ""),
        setErr($("#f-email"), !EMAIL.test(v.email.trim()) ? "Format email tidak valid." : ""),
        setErr($("#f-password"), v.password.length < 8 ? "Kata sandi minimal 8 karakter." : ""),
        setErr($("#f-phone"), !PHONE.test(v.phone.replace(/[\s-]/g, "")) ? "Nomor telepon tidak valid (contoh: 0812xxxxxxx)." : ""),
      ].every(Boolean);
      const agreed = form.agree.checked;
      if (!agreed) return msgBox(form, "error", "Anda harus menyetujui Syarat & Ketentuan serta Kebijakan Privasi.");
      if (!ok) return;
      const users = SK.store.get("sk_users", []);
      if (users.some((u) => u.email.toLowerCase() === v.email.trim().toLowerCase())) return setErr($("#f-email"), "Email ini sudah terdaftar.");
      users.push({ name: v.name.trim(), email: v.email.trim(), phone: v.phone.trim(), wilayah: "Depok" }); // kata sandi sengaja tidak disimpan (demo)
      SK.store.set("sk_users", users);
      msgBox(form, "ok", "Akun berhasil dibuat. Silakan masuk.");
      setTimeout(() => (location.href = "masuk.html"), 900);
    });
  }

  /* ---------- Dashboard: ringkasan ---------- */
  function initDashHome() {
    const u = SK.currentUser();
    $("#hello").textContent = `Halo, ${u.name}`;
    const rs = SK.getReports();
    const c = (s) => rs.filter((r) => r.status === s).length;
    $("#statTotal").textContent = rs.length;
    $("#statWait").textContent = c("menunggu");
    $("#statProc").textContent = c("diproses");
    $("#statDone").textContent = c("selesai");
    $("#recent").innerHTML = rs.slice(0, 3).map((r) => `
      <div class="recent-row">
        <div><h3>${SK.esc(r.title)}</h3><small>#${SK.esc(r.id)} - ${SK.esc(r.category)}</small></div>
        <div class="right"><span class="pill ${SK.statusMeta[r.status].pill}">${SK.statusMeta[r.status].label}</span>
          <a class="view-btn" href="lacak-laporan.html?id=${encodeURIComponent(r.id)}" aria-label="Lihat laporan">${SK.icon("eye")}</a></div>
      </div>`).join("");
    $("#dashNews").innerHTML = [5, 6, 7, 8].map((id) => SK.newsCard(SK.newsById(id))).join("");
  }

  /* ---------- Laporan saya ---------- */
  function initMyReports() {
    const body = $("#reportRows"), q = $("#qReport"), st = $("#fStatus");
    q.value = new URLSearchParams(location.search).get("q") || "";
    const draw = () => {
      const k = q.value.trim().toLowerCase();
      const list = SK.getReports().filter((r) => (st.value === "all" || r.status === st.value) && (r.title + " " + r.id).toLowerCase().includes(k));
      body.innerHTML = list.length ? list.map((r) => `
        <tr>
          <td><span class="t">${SK.esc(r.title)}</span><small>#${SK.esc(r.id)}</small></td>
          <td>${SK.esc(r.category)}</td>
          <td>${SK.esc(r.createdLong)}</td>
          <td><span class="pill ${SK.statusMeta[r.status].pill}">${SK.statusMeta[r.status].table}</span></td>
          <td>${SK.esc(r.updated || "-")}</td>
          <td>${r.status !== "menunggu" ? `<a class="view-btn" href="lacak-laporan.html?id=${encodeURIComponent(r.id)}" aria-label="Lihat laporan">${SK.icon("eye")}</a>` : ""}</td>
        </tr>`).join("") : `<tr class="empty"><td colspan="6">Tidak ada laporan yang cocok.</td></tr>`;
    };
    q.addEventListener("input", draw); st.addEventListener("change", draw); draw();
  }

  /* ---------- Buat laporan ---------- */
  function initCreate() {
    const form = $("#reportForm");
    const DRAFT = "sk_draft";
    const pinEl = $("#pin"), map = $("#map");
    const photos = [];             // {file, url}
    let pos = { x: 50, y: 50 };

    const placePin = () => { pinEl.style.left = pos.x + "%"; pinEl.style.top = pos.y + "%"; };
    const moveTo = (ev) => {
      const r = map.getBoundingClientRect();
      pos = { x: Math.min(98, Math.max(2, ((ev.clientX - r.left) / r.width) * 100)), y: Math.min(98, Math.max(8, ((ev.clientY - r.top) / r.height) * 100)) };
      placePin();
    };
    let dragging = false;
    map.addEventListener("pointerdown", (e) => { dragging = true; map.setPointerCapture(e.pointerId); moveTo(e); });
    map.addEventListener("pointermove", (e) => dragging && moveTo(e));
    map.addEventListener("pointerup", () => { dragging = false; saveDraft(); });
    placePin();

    /* foto */
    const drop = $("#drop"), fileIn = $("#photos"), prev = $("#previews");
    const drawPhotos = () => {
      prev.innerHTML = photos.map((p, i) => `<div class="p"><img src="${p.url}" alt="Foto ${i + 1}"><button type="button" data-i="${i}" aria-label="Hapus foto">×</button></div>`).join("");
    };
    const addFiles = (files) => {
      for (const f of files) {
        if (!/^image\/(jpeg|png)$/.test(f.type)) { SK.toast("Hanya file JPG/PNG yang diterima."); continue; }
        if (f.size > 5 * 1024 * 1024) { SK.toast(`${f.name} lebih dari 5 MB.`); continue; }
        if (photos.length >= 4) { SK.toast("Maksimal 4 foto."); break; }
        photos.push({ file: f, url: URL.createObjectURL(f) });
      }
      drawPhotos();
    };
    drop.addEventListener("click", () => fileIn.click());
    drop.addEventListener("keydown", (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), fileIn.click()));
    fileIn.addEventListener("change", () => { addFiles(fileIn.files); fileIn.value = ""; });
    ["dragover", "dragenter"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add("over"); }));
    ["dragleave", "drop"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove("over"); }));
    drop.addEventListener("drop", (e) => addFiles(e.dataTransfer.files));
    prev.addEventListener("click", (e) => { const b = e.target.closest("button[data-i]"); if (!b) return; URL.revokeObjectURL(photos[b.dataset.i].url); photos.splice(+b.dataset.i, 1); drawPhotos(); });

    /* draft */
    const data = () => ({ category: form.elements.category.value, priority: form.elements.priority.value, title: form.elements.title.value, desc: form.elements.desc.value, location: form.elements.location.value, pos });
    const saveDraft = () => { SK.store.set(DRAFT, data()); $("#autosave").textContent = "Draft tersimpan otomatis"; };
    const d = SK.store.get(DRAFT);
    if (d) { Object.entries({ category: d.category, priority: d.priority, title: d.title, desc: d.desc, location: d.location }).forEach(([k, v]) => v != null && (form.elements[k].value = v)); if (d.pos) { pos = d.pos; placePin(); } }
    form.addEventListener("input", saveDraft);
    $("#saveDraft").addEventListener("click", () => { saveDraft(); SK.toast("Draft disimpan"); });

    /* checklist samping */
    const checks = () => {
      $("#tipTitle").hidden = form.elements.title.value.trim().length < 5;
      $("#tipLoc").hidden = form.location.value.trim().length < 8;
    };
    form.addEventListener("input", checks); checks();

    /* kirim */
    const thumb = (file) => new Promise((res) => {
      const img = new Image();
      img.onload = () => {
        const c = document.createElement("canvas"), s = Math.min(1, 160 / Math.max(img.width, img.height));
        c.width = img.width * s; c.height = img.height * s;
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        res(c.toDataURL("image/jpeg", .7));
      };
      img.onerror = () => res(null);
      img.src = URL.createObjectURL(file);
    });
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const ok = [
        setErr($("#f-title"), form.elements.title.value.trim().length < 5 ? "Judul minimal 5 karakter." : ""),
        setErr($("#f-desc"), form.desc.value.trim().length < 15 ? "Deskripsi minimal 15 karakter." : ""),
        setErr($("#f-loc"), !form.location.value.trim() ? "Lokasi kejadian wajib diisi." : ""),
      ].every(Boolean);
      if (!ok) return;
      const now = new Date();
      const r = {
        id: SK.newReportId(), title: form.elements.title.value.trim(), subject: `${form.category.value}: ${form.elements.title.value.trim()}`,
        category: form.category.value, desc: form.desc.value.trim(), location: form.location.value.trim(), priority: form.priority.value,
        status: "menunggu", unit: null, createdLong: SK.fmtLong(now), updated: null,
        img: photos[0] ? await thumb(photos[0].file) : null,
        steps: { created: SK.fmtTime(now), verified: null, handling: null, done: null },
      };
      SK.saveReport(r); SK.store.remove(DRAFT);
      SK.toast(`Laporan terkirim: ${r.id}`);
      setTimeout(() => (location.href = `lacak-laporan.html?id=${encodeURIComponent(r.id)}`), 900);
    });
  }

  /* ---------- Notifikasi ---------- */
  function initNotif() {
    const draw = () => {
      $("#notifList").innerHTML = SK.getNotifs().map((n) => `
        <button class="notif ${n.unread ? "unread" : ""}" data-id="${n.id}">
          <span class="ico ${n.tone}">${SK.icon(n.icon)}</span>
          <span><strong>${SK.esc(n.title)}</strong><p>${SK.esc(n.text)}</p><small>${SK.esc(n.time)}</small></span>
        </button>`).join("");
    };
    const markRead = (ids) => SK.store.set("sk_notif_read", [...new Set([...SK.store.get("sk_notif_read", []), ...ids])]);
    $("#notifList").addEventListener("click", (e) => { const b = e.target.closest(".notif"); if (!b) return; markRead([+b.dataset.id]); draw(); SK.renderTopbar($("#topbar")); });
    $("#markAll").addEventListener("click", () => { markRead(SK.SEED_NOTIFS.map((n) => n.id)); draw(); SK.renderTopbar($("#topbar")); SK.toast("Semua notifikasi ditandai dibaca"); });
    draw();
  }

  /* ---------- Profil ---------- */
  function initProfile() {
    const u = SK.currentUser();
    const form = $("#profileForm");
    const fill = () => {
      $("#pName").textContent = u.name; $("#pEmail").textContent = u.email; $("#pAvatar").firstChild.textContent = SK.initials(u.name);
      ["name", "phone", "email", "wilayah"].forEach((k) => (form.elements[k].value = u[k] || ""));
    };
    fill();
    form.addEventListener("change", () => {
      const next = { ...u, ...Object.fromEntries(new FormData(form)) };
      if (!next.name.trim()) return SK.toast("Nama tidak boleh kosong.");
      SK.store.set("sk_session", next); Object.assign(u, next); fill(); SK.renderTopbar($("#topbar")); SK.toast("Perubahan disimpan");
    });
    const prefs = SK.store.get("sk_prefs", { status: true, news: true });
    $$("#prefs input").forEach((i) => { i.checked = prefs[i.name] !== false; i.addEventListener("change", () => { prefs[i.name] = i.checked; SK.store.set("sk_prefs", prefs); SK.toast("Preferensi disimpan"); }); });
    $("#btnPass").addEventListener("click", () => SK.toast("Fitur ubah kata sandi memerlukan server (belum tersedia di versi demo)."));
    $("#btnLogout").addEventListener("click", () => { SK.store.remove("sk_session"); location.href = "../masuk.html"; });
  }

  const init = { home: initHome, lacak: initTracker, "dash-lacak": initTracker, berita: initBerita, detail: initDetail, masuk: initLogin, daftar: initRegister, "dash-home": initDashHome, "laporan-saya": initMyReports, buat: initCreate, notif: initNotif, profil: initProfile };
  init[page]?.();
})();
