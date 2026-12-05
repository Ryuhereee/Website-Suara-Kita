# SuaraKita

Website layanan pengaduan dan informasi digital Kota Depok — "Satu Suara untuk kemajuan kota Kita."
Dibuat dengan **HTML, CSS, dan JavaScript murni** (tanpa framework, tanpa build), jadi bisa langsung di-host di GitHub Pages.

## Halaman

| Publik | Dashboard warga (`/dashboard`) |
| --- | --- |
| `index.html` — Beranda | `dashboard.html` — Ringkasan |
| `lacak-laporan.html` — Pelacak laporan | `buat-laporan.html` — Form laporan baru |
| `berita.html` — Daftar berita | `laporan-saya.html` — Riwayat laporan |
| `detail-berita.html?id=1` — Detail berita | `lacak-laporan.html` — Pelacak laporan |
| `cara-kerja.html` — Cara kerja | `notifikasi.html` — Notifikasi |
| `masuk.html` / `daftar.html` — Akun | `profil.html` — Profil & pengaturan |

## Struktur folder

```
suarakita/
├── index.html, berita.html, ...   halaman publik
├── dashboard/                     halaman setelah login
├── css/
│   ├── style.css                  token desain + halaman publik
│   └── dashboard.css              layout & komponen dashboard
├── js/
│   ├── data.js                    data contoh (berita, laporan, notifikasi)
│   ├── components.js              ikon, navbar, footer, sidebar, topbar
│   └── app.js                     logika tiap halaman
└── assets/img/                    foto
```

## Menjalankan di komputer

Cukup klik dua kali `index.html`, atau jalankan server lokal agar lebih mirip aslinya:

```bash
python -m http.server 8000
# buka http://localhost:8000
```

## Upload ke GitHub & aktifkan GitHub Pages

1. Buat repositori baru di GitHub (misal `suarakita`).
2. Upload **isi** folder ini (bukan folder pembungkusnya) — `index.html` harus ada di root repositori.
3. Buka **Settings → Pages**.
4. Pada *Source*, pilih **Deploy from a branch**, branch `main`, folder `/ (root)`, lalu **Save**.
5. Tunggu 1–2 menit. Situs tersedia di `https://USERNAME.github.io/suarakita/`.

## Yang perlu diketahui

- **Ini front-end saja (demo).** Login, daftar, dan laporan disimpan di `localStorage` browser masing-masing; tidak ada server. Kata sandi **tidak** disimpan, dan login hanya memvalidasi format. Untuk produksi, sambungkan ke backend/autentikasi sungguhan (Firebase, Supabase, dll.).
- **Mengubah data:** berita, laporan contoh, dan notifikasi ada di `js/data.js`. Isi lengkap berita selain "Gerakan Depok Bersih" masih berupa placeholder.
- **Foto** dipotong dari ekspor desain Figma (resolusi rendah). Untuk hasil tajam, ganti file di `assets/img/` dengan foto aslinya, terutama `hero-depok.jpg`, `hero-berita.jpg`, `login-bg.jpg`, dan `daftar-bg.jpg`.
- **Peta** di form laporan adalah ilustrasi dengan pin yang bisa digeser. Untuk peta sungguhan bisa diganti dengan [Leaflet](https://leafletjs.com/).
- Font memakai **Poppins** dari Google Fonts (butuh koneksi internet).
