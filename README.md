# Insan Harapan Indonesia — Platform Web Luxury, Portal Pendaftaran Siswa & Full Visual Admin CMS

Platform **Modern Academic Luxury**, High-Converting, SEO-Optimized, dan Fully Responsive (Desktop, Tablet, Mobile) untuk **Insan Harapan Indonesia** (Kelas Belajar Online Kejar Paket A, B, dan C) — tersedia dalam **2 Versi Produksi Siap Deploy**:

1. **`versions/github-deploy`** — Siap *push* ke GitHub & *live* otomatis di **GitHub Pages / Vercel / Cloudflare Pages** (Static Export + dukungan opsional Supabase Cloud + mode *Zero-Config Persistence* menggunakan LocalStorage & IndexedDB).
2. **`versions/vps-cloud`** — Siap *deploy* ke **VPS Cloud Ubuntu** (Next.js App Router `standalone`, Prisma ORM SQLite/PostgreSQL, REST API Routes penuh, penyimpanan upload file di disk server `/storage/uploads`, Autentikasi Admin JWT/Bcrypt, lengkap dengan `Dockerfile`, `docker-compose.yml`, PM2, dan `nginx.conf`).

---

## Fitur Utama di Kedua Versi

- **Konten 100% Akurat dari `https://insanharapan.com/`:** Seluruh teks Hero, Siapa Kami, Program Yang Kami Tawarkan, Paket A/B/C, Persyaratan (Tab Interaktif), 4 Fasilitas + Jenjang Ijazah, 3 Testimoni Asli (Nurul 20 Tahun, Dewi 22 Tahun, Bagas 25 Tahun tanpa duplikasi), Biaya Investasi Pendidikan (`Rp8.750.000` → `Rp3.950.000*` Gelombang 1), FAQ, Legal (`Kebijakan Privacy` & `Terms & Condition`), Alamat Depok, dan WhatsApp `08973301052`.
- **Halaman Pendaftaran Online (`/daftar`) & Portal Profil Siswa (`/portal-siswa`):**
  - Upload & ganti **Foto Profil (Pas Foto Formal)**.
  - **17 Field Biodata Tervalidasi:** Nama Lengkap, Gender (`L`/`P`), Jenjang Paket (`Paket A`/`B`/`C`), Tempat Lahir, Tanggal Lahir (`dd/mm/yyyy`), **Umur Read-Only Otomatis Real-Time (`... Tahun ... Bulan ... Hari`)**, Alamat Lengkap, Dropdown 4-Tingkat Wilayah Indonesia (**Provinsi → Kota/Kabupaten → Kecamatan → Kelurahan/Desa**), NIK 16 digit, Nama Ibu Kandung, Ijazah Terakhir (`SD`/`SMP`), Tahun Lulus (`1990–2026`), Nomor WhatsApp, dan Email.
  - **6 Slot Upload Dokumen Persyaratan Kondisional:** Akte Kelahiran (Wajib), Kartu Keluarga (Wajib), **Ijazah SD (otomatis WAJIB jika memilih Paket B atau Paket C)**, **Ijazah SMP (otomatis WAJIB jika memilih Paket C)**, Pas Foto 3x4 (Wajib), dan Bukti Pembayaran.
  - **Hover Preview Otomatis & Fullscreen Lightbox:** Arahkan kursor (*hover*) pada nama/thumbnail file (baik di halaman Siswa maupun Dashboard Admin) untuk langsung menampilkan popup preview gambar & PDF di depan layar; klik untuk tampilan penuh (*Lightbox* dengan Zoom, Rotate, Download, Prev/Next).
- **Dashboard Admin Full Visual & Content CMS (`/admin`):**
  - **Kustomisasi Warna SEMUA Elemen Tanpa Terkecuali:** Background halaman/section, Header/Navbar & tombol menu, Hero, Cardbox, Glass Card (warna + opacity + blur), Header Card, Footer Card, Tab, FAQ, Input Form, Floating WhatsApp, dan Footer + **Live Preview Desktop / Tablet / Mobile**.
  - **Edit Teks & Header:** Ubah judul header, menu navigasi, seluruh teks section, harga, FAQ, halaman Legal, dan SEO/Tracking (GA4 & Meta Pixel).
  - **Media & Image Manager:** Tambah/hapus gambar dan pasang ke slot mana pun (Logo, Hero, Siapa Kami, Kartu Paket A/B/C, OG Image).
  - **Manajemen Artikel & Blog Edukasi:** CRUD lengkap dengan Rich Formatting Toolbar & Live Preview.
  - **CRM Pendaftar & Verifikasi Berkas:** Filter, Export CSV, detail 17 biodata + Umur Real-Time + Hover Preview & Lightbox, ubah status verifikasi, catatan siswa, dan WhatsApp 1-klik.
  - **Export/Import JSON Konfigurasi** untuk sinkronisasi tampilan antar versi GitHub & VPS Cloud.

> **Kredensial Login Admin Default (segera ganti di `.env` sebelum produksi):**
> - Email: `admin@insanharapan.com`
> - Password: `InsanHarapan2026!`

---

## Panduan Push ke GitHub & Deploy Versi 1 (GitHub Pages / Vercel)

### 1. Push ke Repositori GitHub
```bash
git add .
git commit -m "feat: luxury landing page, student portal & full visual admin CMS (GitHub + VPS)"
git push -u origin main
```

### 2. Deploy Otomatis ke GitHub Pages
Workflow CI/CD sudah tersedia di `.github/workflows/deploy-github-pages.yml`.
1. Buka repositori GitHub → **Settings** → **Pages** → pada *Build and deployment* pilih **Source: GitHub Actions**.
2. Jika menggunakan URL default `https://<org>.github.io/<repo>/`, tambahkan Repository Variable `NEXT_PUBLIC_BASE_PATH` = `/<repo>`. Jika memakai custom domain (`insanharapan.com`), biarkan kosong.
3. Setiap kali `git push` ke `main`, situs otomatis ter-build dan live di GitHub Pages!

### 3. (Opsional) Hubungkan Supabase Cloud pada Versi GitHub
Salin `versions/github-deploy/.env.example` menjadi `.env.local`, jalankan SQL dari `versions/github-deploy/supabase-schema.sql` di Supabase Dashboard, buat bucket `site-media` & `student-documents`, lalu isi `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

---

## Panduan Deploy Versi 2 (VPS Cloud Ubuntu)

### Opsi A — Deploy via Docker Compose (Direkomendasikan)
```bash
git clone https://github.com/pendidikan-kesetaraan/insanharapan.com.git
cd insanharapan.com/versions/vps-cloud

cp .env.example .env
nano .env # Ubah JWT_SECRET & ADMIN_INITIAL_PASSWORD

# Jalankan container
docker compose -f deploy/docker-compose.yml up -d --build

# Inisialisasi schema & akun admin awal
docker exec -it insanharapan-app npx prisma db push
```

### Opsi B — Deploy via PM2 + Nginx + SSL (Tanpa Docker)
```bash
cd insanharapan.com/versions/vps-cloud
cp .env.example .env
nano .env # Ubah JWT_SECRET & ADMIN_INITIAL_PASSWORD

# Jalankan script otomatis (install, prisma generate, db push, seed, build, pm2 start)
chmod +x deploy/deploy.sh
bash deploy/deploy.sh
```

### Pasang Reverse Proxy Nginx & HTTPS Gratis (Certbot)
```bash
sudo cp deploy/nginx.conf /etc/nginx/sites-available/insanharapan.com
sudo ln -s /etc/nginx/sites-available/insanharapan.com /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx

# Aktifkan SSL HTTPS otomatis
sudo certbot --nginx -d insanharapan.com -d www.insanharapan.com
```
