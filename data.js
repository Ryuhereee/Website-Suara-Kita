/* ==========================================================
   SuaraKita — data.js
   Data contoh (dummy) + helper. Ganti dengan API/backend
   kalau nanti sudah ada server sungguhan.
   ========================================================== */
window.SK = window.SK || {};

/* ---------- Helper umum ---------- */
SK.base = document.body.dataset.base || "";           // "" untuk halaman root, "../" untuk /dashboard
SK.asset = (p) => (p && p.startsWith("data:") ? p : SK.base + p);
SK.esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const BULAN = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
const BLN = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
const pad = (n) => String(n).padStart(2, "0");
SK.fmtLong = (d) => `${d.getDate()} ${BULAN[d.getMonth()]} ${d.getFullYear()}`;
SK.fmtTime = (d) => `${d.getDate()} ${BLN[d.getMonth()]} ${d.getFullYear()}, ${pad(d.getHours())}:${pad(d.getMinutes())}`;

/* localStorage aman (tidak error kalau diblokir browser) */
SK.store = {
  get(key, fallback = null) {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch { return fallback; }
  },
  set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* abaikan */ } },
  remove(key) { try { localStorage.removeItem(key); } catch { /* abaikan */ } },
};

/* ---------- Berita ---------- */
const PLACEHOLDER_BODY = [
  "Isi lengkap berita ini belum ditambahkan. Buka file js/data.js, cari berita ini, lalu isi bagian body dengan paragraf-paragraf berita Anda."
];
SK.NEWS = [
  {
    id: 1, title: "Gerakan Depok Bersih: Ajak Warga Jaga Lingkungan Bersama", type: "Berita", cat: "Lingkungan",
    date: "10 Januari 2026", views: "1.250x", author: "Admin SuaraKita",
    img: "assets/img/news-depokbersih.jpg",
    excerpt: "Pemerintah Kota Depok menggelar Gerakan Depok Bersih sebagai upaya meningkatkan kesadaran masyarakat terhadap kebersihan....",
    tags: ["DepokBersih", "Lingkungan", "KotaDepok", "GerakanWarga"],
    body: [
      "<strong>Depok –</strong> Kepedulian terhadap kebersihan lingkungan menjadi salah satu langkah penting dalam menciptakan kota yang sehat dan nyaman.<br>Melalui kegiatan Gerakan Depok Bersih, masyarakat diajak untuk berpartisipasi aktif dalam menjaga kebersihan lingkungan sekitar.<br>Kegiatan ini melibatkan warga dalam berbagai aktivitas, mulai dari membersihkan fasilitas umum, mengumpulkan sampah, hingga merawat ruang terbuka hijau. Selain menjaga kebersihan, kegiatan ini juga bertujuan meningkatkan kesadaran masyarakat akan pentingnya menjaga lingkungan secara berkelanjutan.",
      "Keberhasilan menjaga kebersihan lingkungan tidak hanya bergantung pada petugas kebersihan, tetapi juga membutuhkan keterlibatan seluruh lapisan masyarakat.<br>Warga dapat memulai dari langkah sederhana, seperti membuang sampah pada tempatnya, mengurangi penggunaan plastik sekali pakai, serta melakukan pemilahan sampah organik dan anorganik.<br>Melalui kerja sama dan kepedulian bersama, lingkungan yang bersih dan nyaman dapat diwujudkan secara bertahap.",
      "Menjaga kebersihan merupakan tanggung jawab bersama. Partisipasi kecil yang dilakukan secara konsisten dapat memberikan dampak positif bagi lingkungan dan kualitas hidup masyarakat.<br>Mari bersama-sama menciptakan Kota Depok yang lebih bersih, sehat, nyaman, dan berkelanjutan.",
    ],
  },
  { id: 2, title: "DPUPR Depok Tata Jaringan Utilitas Lewat Program SERIUS dan SIMETRIS", type: "Berita", cat: "Infrastruktur", date: "5 November 2026", views: "76x", author: "Admin SuaraKita", img: "assets/img/thumb-dpupr.jpg", tags: ["Infrastruktur", "KotaDepok"], body: PLACEHOLDER_BODY },
  { id: 3, title: "Tim Hoki Indoor Putra Kota Bandung Raih Medali Emas Porprov Jabar 2026", type: "Berita", cat: "Pengumuman", date: "7 November 2026", views: "76x", author: "Admin SuaraKita", img: "assets/img/thumb-hoki-putra.jpg", tags: ["Porprov", "Olahraga"], body: PLACEHOLDER_BODY },
  { id: 4, title: "Tim Hoki Indoor Putri Kota Bandung Kunci Emas Porprov Jabar 2026", type: "Berita", cat: "Pengumuman", date: "5 November 2026", views: "76x", author: "Admin SuaraKita", img: "assets/img/thumb-hoki-putri.jpg", tags: ["Porprov", "Olahraga"], body: PLACEHOLDER_BODY },
  { id: 5, title: "Tinjau Progres Pembangunan RKAI, Wali Kota Depok: Sesuai Rencana", type: "Berita", cat: "Infrastruktur", date: "Selasa, 18 Agt 2026, 14:42 WIB", views: "310x", author: "Admin SuaraKita", img: "assets/img/news-rkai.jpg", tags: ["Infrastruktur", "KotaDepok"], body: PLACEHOLDER_BODY },
  { id: 6, title: "Depok Kids Run Festival 2026", type: "Informasi", cat: "Pengumuman", date: "01 Nov 2026 - 01 Sep 2026", views: "540x", author: "Admin SuaraKita", img: "assets/img/news-kidsrun.jpg", tags: ["Event", "KotaDepok"], body: PLACEHOLDER_BODY },
  { id: 7, title: "Wali Kota Depok Supian Suri Realisasikan Underpass Citayam, Tiga Pemerintah Teken Kesepakatan", type: "Berita", cat: "Infrastruktur", date: "Kamis, 5 Feb 2026, 19:41 WIB", views: "820x", author: "Admin SuaraKita", img: "assets/img/news-underpass.jpg", tags: ["Underpass", "KotaDepok"], body: PLACEHOLDER_BODY },
  { id: 8, title: "Dua Raperda Dibahas, Fraksi PKS Dorong Depok Jadi Kota Sehat dan Ramah Keluarga", type: "Berita", cat: "Pelayanan", date: "Sabtu, 14 Nov 2026, 12:00 WIB", views: "190x", author: "Admin SuaraKita", img: "assets/img/news-raperda.jpg", tags: ["Raperda", "KotaDepok"], body: PLACEHOLDER_BODY },
  { id: 9, title: "Jadwal Kereta padat di stasiun KRL Depok Baru", type: "Berita", cat: "Pelayanan", date: "Jumat, 13 Nov 2026, 09:00 WIB", views: "260x", author: "Admin SuaraKita", img: "assets/img/news-krl.jpg", tags: ["KRL", "Transportasi"], body: PLACEHOLDER_BODY },
  { id: 10, title: "Wali Kota Depok Supian Suri Realisasikan Underpass Citayam, Tiga Pemerintah Teken Kesepakatan", type: "Informasi", cat: "Pengumuman", date: "Kamis, 3 November 2026", views: "150x", author: "Admin SuaraKita", img: "assets/img/news-skyline.jpg", tags: ["Underpass", "KotaDepok"], body: PLACEHOLDER_BODY },
];
SK.FEATURED_IDS = [1];        // Berita utama (carousel). Tambah id lain di sini kalau punya foto besar untuk tiap berita.
SK.SIDE_IDS = [2, 3, 4];      // Daftar kecil di sebelah berita utama
SK.newsById = (id) => SK.NEWS.find((n) => n.id === Number(id));

/* ---------- Laporan ---------- */
SK.SEED_REPORTS = [
  {
    id: "IDL-12345678-001", title: "Jalan berlubang di Jl. Margonda", subject: "Fasilitas Umum: Jalan Rusak", category: "Infrastruktur",
    desc: "Jalan berlubang di Jl. Margonda Raya yang membahayakan pengendara.", status: "diproses", unit: "Dinas PU",
    createdLong: "14 November 2026", updated: "15 November 2026, 10:00", img: "assets/img/report-jalan.jpg",
    steps: { created: "14 Nov 2026, 09:00", verified: "14 Nov 2026, 12:00", handling: "15 Nov 2026, 10:00", done: null },
    log: [
      "14 Nov 2026, 13:00 - Laporan telah diteruskan ke Dinas Pekerjaan Umum (PU) untuk perbaikan jalan.",
      "14 Nov 2026, 12:00 - Laporan telah diverifikasi oleh Admin.",
      "14 Nov 2026, 09:00 - Laporan dibuat oleh Pengguna.",
    ],
  },
  {
    id: "IDL-12345678-002", title: "Lampu jalan tidak menyala di Jl. GDC", subject: "Penerangan Jalan: Lampu Mati", category: "Penerangan Umum",
    desc: "Lampu jalan di Jl. GDC tidak menyala sehingga area menjadi gelap pada malam hari.", status: "menunggu", unit: null,
    createdLong: "14 November 2026", updated: null,
    steps: { created: "14 Nov 2026, 09:30", verified: null, handling: null, done: null },
  },
  {
    id: "IDL-12345678-003", title: "Sampah menumpuk dekat taman", subject: "Lingkungan: Sampah Menumpuk", category: "Lingkungan",
    desc: "Tumpukan sampah di dekat taman kota mulai menimbulkan bau tidak sedap.", status: "selesai", unit: "Dinas Lingkungan Hidup",
    createdLong: "13 November 2026", updated: "14 November 2026, 9:00",
    steps: { created: "13 Nov 2026, 08:00", verified: "13 Nov 2026, 10:00", handling: "13 Nov 2026, 13:00", done: "14 Nov 2026, 09:00" },
  },
  {
    id: "IDL-12345678-004", title: "Penerangan kurang di Jl. Gunadarma E", subject: "Penerangan Jalan: Kurang Terang", category: "Penerangan",
    desc: "Adanya kekurangan penerangan di Jalan sehingga membuat Jalan gelap.", status: "selesai", unit: "Dinas Perhubungan",
    createdLong: "15 November 2026", updated: "17 November 2026, 12:00",
    steps: { created: "15 Nov 2026, 09:00", verified: "15 Nov 2026, 11:00", handling: "16 Nov 2026, 10:00", done: "17 Nov 2026, 12:00" },
  },
];

SK.getReports = () => [...SK.store.get("sk_reports", []), ...SK.SEED_REPORTS];
SK.findReport = (raw) => {
  const id = String(raw || "").trim().replace(/^#/, "").toUpperCase();
  return SK.getReports().find((r) => r.id.toUpperCase() === id) || null;
};
SK.saveReport = (r) => SK.store.set("sk_reports", [r, ...SK.store.get("sk_reports", [])]);
SK.newReportId = () => {
  const d = new Date();
  const seq = SK.store.get("sk_reports", []).length + 1;
  return `IDL-${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${String(seq).padStart(3, "0")}`;
};
SK.statusMeta = {
  menunggu: { label: "Menunggu Verifikasi", table: "Menunggu Verifikasi", cls: "s-menunggu", pill: "wait" },
  diproses: { label: "Diproses", table: "Dalam proses", cls: "s-diproses", pill: "proses" },
  selesai: { label: "Selesai", table: "Selesai", cls: "s-selesai", pill: "done" },
};

/* ---------- Notifikasi ---------- */
SK.SEED_NOTIFS = [
  { id: 1, icon: "settings", tone: "blue", title: "Laporan sedang ditangani", text: "#IDL-12345678-002 Telah diteruskan ke tim lapangan untuk pengecekan lokasi.", time: "Hari ini - 13:00", unread: true },
  { id: 2, icon: "check", tone: "green", title: "Laporan terverifikasi", text: "#IDL-12345678-002 Dinyatakan valid oleh Admin.", time: "Hari ini - 11:00", unread: true },
  { id: 3, icon: "fileText", tone: "orange", title: "Informasi pelayanan baru", text: "Jadwal pelayanan Administrasi pekan ini telah diperbarui.", time: "12 November 2026 - 11:00", unread: false },
];
SK.getNotifs = () => {
  const readIds = SK.store.get("sk_notif_read", []);
  return SK.SEED_NOTIFS.map((n) => ({ ...n, unread: n.unread && !readIds.includes(n.id) }));
};

/* ---------- Akun (DEMO — tanpa backend) ----------
   Catatan: ini hanya simulasi di browser. Kata sandi TIDAK disimpan.
   Untuk produksi, ganti dengan autentikasi server (Firebase, Supabase, dsb.). */
SK.DEMO_USER = { name: "Trisna Rayi", email: "trisnarayip@gmail.com", phone: "+62 823 2129 4437", wilayah: "Kalibaru, Depok" };
SK.getSession = () => SK.store.get("sk_session", null);
SK.currentUser = () => SK.getSession() || SK.DEMO_USER;
SK.initials = (name) => (name || "?").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("");
