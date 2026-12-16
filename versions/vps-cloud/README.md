# Insan Harapan Indonesia — Paket Siap Publish VPS Cloud

Paket produksi penuh (**Full-Stack Next.js 15 Standalone + Prisma Database + Disk Storage + PM2/Docker + Nginx**) untuk **Insan Harapan Indonesia** (Kelas Belajar Online Kejar Paket A, B, dan C).

---

## Fitur Lengkap yang Sudah Aktif
- **Landing Page High-Converting & SEO-Ready:** Konten resmi Insan Harapan Indonesia, JSON-LD `EducationalOrganization`, OpenGraph, Sticky Navbar, Floating WhatsApp (`628973301052`), Interactive Program Tabs, dan Price Anchoring Gelombang 1 (`Rp8.750.000` -> `Rp3.950.000*`).
- **Formulir Pendaftaran Online 17 Field (`/daftar`) & Portal Siswa (`/portal-siswa`):**
  - Kalkulasi **Umur Real-Time** (`... Tahun ... Bulan ... Hari`).
  - Cascading Dropdown Wilayah Indonesia 4 tingkat (**Provinsi -> Kota/Kabupaten -> Kecamatan -> Kelurahan/Desa**).
  - Panduan Pembayaran **QRIS** (gambar QRIS diatur penuh dari Dashboard Admin).
  - Upload 6 Dokumen Persyaratan bersyarat otomatis + **Hover Preview Otomatis** & **Fullscreen Lightbox**.
- **Dashboard Super Admin & Visual Theme Studio (`/admin`):**
  - Autentikasi JWT HTTP-Only Cookie + Bcrypt (`POST /api/auth/login`).
  - **Side-by-Side Live Visual Preview** real-time (Beranda, Pendaftaran, Portal Siswa, Artikel).
  - **Font Studio 54 Elemen** (14 Google Fonts yang bisa diatur per elemen teks tanpa terkecuali).
  - **Theme Engine 36+ Token Warna** (Background, Glass Card, Cardbox, Header, Footer, Tombol).
  - **1-Click Ganti/Upload Foto** di semua bagian (Hero, Siapa Kami, Paket A/B/C, Avatar Testimoni, Logo, QRIS, Artikel, SEO).
  - Manajemen Pendaftar Siswa, Verifikasi Status, dan CRUD Artikel Edukasi (`/artikel`).

---

## Cara Publish Cepat ke VPS Cloud (Ubuntu 22.04 / 24.04 LTS)

### Langkah 1 — Upload & Ekstrak File ZIP di VPS
Upload `insanharapan-vps-cloud.zip` ke VPS Anda (via SFTP/FileZilla/SCP atau `wget`), lalu jalankan:

```bash
sudo apt update && sudo apt install -y unzip curl nginx certbot python3-certbot-nginx
sudo mkdir -p /var/www
sudo unzip insanharapan-vps-cloud.zip -d /var/www/
sudo chown -R $USER:$USER /var/www/insanharapan-vps-cloud
cd /var/www/insanharapan-vps-cloud
```

---

### Langkah 2 — Pilih Metode Menjalankan Server (Opsi A: PM2 atau Opsi B: Docker)

#### Opsi A (Direkomendasikan — Ringan & Cepat): Deploy 1 Perintah dengan Node.js 22 + PM2
1. Pastikan Node.js 20/22 sudah terpasang (jika belum):
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
   sudo apt install -y nodejs
   ```
2. *(Opsional)* Sesuaikan email & password awal Admin sebelum deploy:
   ```bash
   cp .env.example .env
   nano .env
   ```
   > Jika langkah ini dilewati, `deploy.sh` akan otomatis membuat `.env` dengan `JWT_SECRET` acak yang aman.
3. Jalankan skrip deploy otomatis:
   ```bash
   bash deploy/deploy.sh
   ```
   Skrip ini otomatis menginstal dependency, menyiapkan database SQLite (`prisma/dev.db`), melakukan seed konten & akun Admin, mem-build Next.js standalone, serta menjalankan `pm2` di port `3000`.
4. Aktifkan auto-start PM2 saat VPS reboot:
   ```bash
   pm2 startup
   pm2 save
   ```

#### Opsi B (Alternatif Kontainer): Deploy dengan Docker Compose
```bash
cp .env.example .env
# Edit JWT_SECRET, ADMIN_INITIAL_EMAIL, dan ADMIN_INITIAL_PASSWORD di .env
docker compose -f deploy/docker-compose.yml up -d --build
```
Database SQLite dan folder upload dokumen siswa otomatis tersimpan secara persisten di Docker Volume (`insanharapan_sqlite` & `insanharapan_uploads`).

---

### Langkah 3 — Hubungkan Domain & Pasang SSL HTTPS Gratis (Nginx + Certbot)

1. Salin konfigurasi Nginx yang sudah disediakan:
   ```bash
   sudo cp deploy/nginx.conf /etc/nginx/sites-available/insanharapan.com
   ```
   *(Jika menggunakan nama domain lain, sesuaikan baris `server_name` di `/etc/nginx/sites-available/insanharapan.com`)*
2. Aktifkan konfigurasi & reload Nginx:
   ```bash
   sudo ln -sf /etc/nginx/sites-available/insanharapan.com /etc/nginx/sites-enabled/insanharapan.com
   sudo rm -f /etc/nginx/sites-enabled/default
   sudo nginx -t && sudo systemctl reload nginx
   ```
3. Pasang sertifikat SSL HTTPS gratis Let's Encrypt (pastikan DNS A Record domain sudah mengarah ke IP VPS):
   ```bash
   sudo certbot --nginx -d insanharapan.com -d www.insanharapan.com
   ```

---

## Akses Halaman & Kredensial Awal Admin

- **Website Utama:** `https://domain-anda.com/`
- **Halaman Pendaftaran Siswa:** `https://domain-anda.com/daftar`
- **Portal Siswa:** `https://domain-anda.com/portal-siswa`
- **Dashboard Super Admin:** `https://domain-anda.com/admin`
  - **Email Awal Default:** `admin@insanharapan.com` *(atau sesuai `ADMIN_INITIAL_EMAIL` di `.env`)*
  - **Password Awal Default:** `InsanHarapan2026!` *(atau sesuai `ADMIN_INITIAL_PASSWORD` di `.env` — **segera ganti di `.env` sebelum publikasi**)*
- **Endpoint Health Check:** `https://domain-anda.com/api/health`

---

## Lokasi Penyimpanan Data Persisten (Untuk Backup Rutin)
- **Database Utama (SQLite):** `prisma/dev.db` *(atau PostgreSQL menggunakan `prisma/schema.postgresql.prisma`)*
- **File Upload Dokumen Siswa & Foto CMS:** `storage/uploads/`
