<div align="center">

<img src="assets/readme/hero.gif" width="100%" alt="Arsip Proyek — halaman web berisi daftar proyek portofolio Muhammad Sukran: web, Android, bot Telegram, dan cyber security">

<br>

![proyek](https://img.shields.io/badge/proyek-10-6d55e8?style=flat-square&labelColor=0d0e17)
![framework](https://img.shields.io/badge/framework-tanpa_(vanilla_JS)-ff7a1a?style=flat-square&labelColor=0d0e17)
![host](https://img.shields.io/badge/host-Cloudflare_Pages-F38020?style=flat-square&logo=cloudflare&logoColor=white&labelColor=0d0e17)
![host](https://img.shields.io/badge/host-Netlify-00C7B7?style=flat-square&logo=netlify&logoColor=white&labelColor=0d0e17)
![database](https://img.shields.io/badge/database-Cloudflare_D1-22b59a?style=flat-square&logo=cloudflare&logoColor=white&labelColor=0d0e17)

</div>

**Halaman web berisi daftar proyek portofolio yang saya kerjakan.** Web app, aplikasi Android, bot Telegram, sampai tools cyber security saya kumpulkan dalam satu halaman interaktif. Tiap proyek tampil sebagai "episode" lengkap dengan preview, status, tahun, dan teknologi yang dipakai.

<br>

<img src="assets/readme/section-01.svg" width="100%" alt="Bab 01 — Proyek: 10 proyek, 4 kategori, 2024 sampai 2026">

<img src="assets/readme/showcase.svg" width="100%" alt="Sembilan kartu proyek: SI-Kasang Kulim Zoo, Sistem E-ticketing, Transfer File Device, Tur Mode Pes, SmartBin IoT, Telegram Bot Platform, Test Speed 2, Tracking IP, dan Spy-Web">

Proyek web bisa langsung di-preview di dalam halaman (tampilan desktop dan mobile). Proyek berbentuk repo seperti bot, tools, dan aplikasi Android tampil dalam mode ringkasan berisi penjelasan dan daftar fitur. Chip filter memisahkan kategori Web, Android, Platform, dan Cyber Security.

<br>

<img src="assets/readme/section-02.svg" width="100%" alt="Bab 02 — Teknologi yang saya pakai di semua proyek">

<img src="assets/readme/stack.svg" width="100%" alt="Teknologi per kategori. Frontend: Vue.js, React, Vite, HTML5, CSS3, JavaScript. Backend dan cloud: Node.js, Python, Firebase, Docker, Terraform, Oracle Cloud. Mobile dan IoT: Kotlin, Android, ESP32, MQTT. Realtime dan bot: WebRTC, Socket.IO, Telegram Bot, FFmpeg, yt-dlp. Security: OSINT, Pentest, Bash, Geolocation API. Halaman ini: HTML, CSS, vanilla JS, Cloudflare Pages, Cloudflare D1, Web Crypto">

Halaman portofolionya sendiri dibangun **tanpa framework dan tanpa build step**: HTML semantik, CSS modern (`grid`, `clamp()`, custom properties, `<dialog>`), dan vanilla JavaScript (`IntersectionObserver`, `ResizeObserver`, `<canvas>`). Backend-nya cukup satu Cloudflare Pages Function dan database Cloudflare D1.

<br>

<img src="assets/readme/section-03.svg" width="100%" alt="Bab 03 — Privasi: penghitung pengunjung tanpa menyimpan IP">

<img src="assets/readme/architecture.svg" width="100%" alt="Alur penghitung: Browser mengirim POST ke /api/visitors, Pages Function memeriksa cookie dan menyaring bot lalu menghitung hash SHA-256 dari salt, IP, dan User-Agent, kemudian Cloudflare D1 menyimpan dengan INSERT OR IGNORE dan mengembalikan total pengunjung unik">

Halaman ini menghitung pengunjung unik tanpa menyimpan alamat IP. `_worker.js` hanya menyimpan hash `SHA-256` dari `salt + IP + User-Agent`. Bot seperti Googlebot, preview WhatsApp/Telegram, `curl`, dan browser headless tidak ikut dihitung, dan kunjungan ulang dari perangkat yang sama diabaikan lewat cookie dan `INSERT OR IGNORE`. Angkanya tidak reset walau situs di-upload ulang karena tersimpan di D1.

<br>

<img src="assets/readme/section-04.svg" width="100%" alt="Bab 04 — Deploy ke Cloudflare Pages dan D1 tanpa build step">

```bash
# 1. Buat database D1
npx wrangler d1 create porto-visitors

# 2. Jalankan di lokal
npx wrangler pages dev .
```

Lalu atur di dashboard Cloudflare Pages:

| Pengaturan | Nilai |
|---|---|
| Framework preset | `None` (build command dikosongkan) |
| D1 binding | Variable `DB` → database `porto-visitors` |
| Environment variable (opsional) | `SALT` → string acak agar hash lebih aman |

Tabel `visitors` dibuat otomatis saat request pertama ke `/api/visitors`.

```
.
├── index.html      # UI + data proyek (array PROJECTS) + logika front-end
├── _worker.js      # Pages Function: endpoint /api/visitors + file statis
├── img/            # Screenshot proyek
└── assets/readme/  # Aset visual README (SVG sumber + GIF hero)
```

<br>

<img src="assets/readme/section-05.svg" width="100%" alt="Bab 05 — Tambah proyek: cukup tambah satu objek di PROJECTS">

Semua data proyek ada di array `PROJECTS` dalam `index.html`. Untuk menambah karya, tambahkan satu objek:

```js
{
  type: "github",              // "github" = mode ringkasan; hapus untuk preview iframe
  category: "Web",             // dipakai untuk chip filter
  title: "Nama Proyek",
  desc: "Deskripsi singkat satu kalimat.",
  url: "https://link-proyek.com",
  image: "img/screenshot.png", // opsional, jadi sampul kartu
  status: "live",              // live | wip | draft
  year: 2026,
  tags: ["React", "Node"],     // teknologi yang dipakai
}
```

<br>

<img src="assets/readme/section-06.svg" width="100%" alt="Bab 06 — Kontak: email, Instagram, Discord">

<p align="center">
  <a href="mailto:mhdsukran8@gmail.com" title="Email: mhdsukran8@gmail.com"><img src="https://skillicons.dev/icons?i=gmail&theme=dark" width="64" height="64" alt="Email"></a>
  &nbsp;&nbsp;&nbsp;
  <a href="https://instagram.com/mhd.sukran_" title="Instagram: @mhd.sukran_"><img src="https://skillicons.dev/icons?i=instagram" width="64" height="64" alt="Instagram"></a>
  &nbsp;&nbsp;&nbsp;
  <a href="https://discord.gg/QErN8fT9" title="Discord server"><img src="https://skillicons.dev/icons?i=discord" width="64" height="64" alt="Discord"></a>
</p>

<p align="center">
  <sub><code>mhdsukran8@gmail.com</code> &nbsp;·&nbsp; <code>@mhd.sukran_</code> &nbsp;·&nbsp; <code>discord.gg/QErN8fT9</code></sub>
</p>

<p align="center"><sub>作品集 · Muhammad Sukran</sub></p>
