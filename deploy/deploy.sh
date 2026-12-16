#!/usr/bin/env bash
set -euo pipefail

# ==============================================================================
# Automated 1-Command Deployment Script — Insan Harapan Indonesia (VPS Cloud)
# Usage: bash deploy/deploy.sh
# ==============================================================================

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
APP_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"

echo "==> Memulai Deployment Insan Harapan Indonesia (VPS Cloud)..."
cd "$APP_DIR"

# 1. Auto-create .env with secure random JWT_SECRET if missing
if [ ! -f ".env" ]; then
  echo "==> File .env belum ditemukan. Membuat .env otomatis dari .env.example..."
  cp .env.example .env
  RANDOM_SECRET="$(node -e "console.log(require('crypto').randomBytes(32).toString('hex'))")"
  node -e "
    const fs = require('fs');
    let content = fs.readFileSync('.env', 'utf8');
    content = content.replace(/JWT_SECRET=.*/, 'JWT_SECRET=\"${RANDOM_SECRET}\"');
    fs.writeFileSync('.env', content);
  "
  echo "==> File .env berhasil dibuat dengan JWT_SECRET acak yang aman."
fi

# Load .env variables into current shell
set -a
# shellcheck disable=SC1091
source .env
set +a

# Ensure persistent directories exist
mkdir -p storage/uploads prisma

# Resolve relative SQLite path consistently to APP_DIR/prisma/dev.db
if [[ "${DATABASE_URL:-file:./dev.db}" == file:./* ]]; then
  REL_DB="${DATABASE_URL#file:./}"
  export DATABASE_URL="file:${APP_DIR}/prisma/${REL_DB}"
fi

# 2. Install dependencies, initialize database & build Next.js standalone
if [ -f "package-lock.json" ]; then
  npm ci
else
  npm install
fi

npx prisma generate
npx prisma db push
npm run db:seed
npm run build

# 3. Copy static, public & Prisma schema assets into Next.js standalone output
mkdir -p .next/standalone/prisma
cp -r public .next/standalone/public
cp -r .next/static .next/standalone/.next/static
cp prisma/schema.prisma .next/standalone/prisma/schema.prisma

# 4. Ensure PM2 is installed and start/reload application
if ! command -v pm2 >/dev/null 2>&1; then
  echo "==> PM2 belum terpasang. Menginstal PM2..."
  npm install -g pm2 || sudo npm install -g pm2
fi

if pm2 describe insanharapan-vps >/dev/null 2>&1; then
  pm2 reload deploy/ecosystem.config.js --update-env
else
  pm2 start deploy/ecosystem.config.js
fi

pm2 save

echo ""
echo "=================================================================="
echo " DEPLOY BERHASIL! Insan Harapan Indonesia aktif di port ${PORT:-3000}"
echo " - Cek status server : pm2 status"
echo " - Cek log aplikasi  : pm2 logs insanharapan-vps"
echo " - Health check      : curl http://127.0.0.1:${PORT:-3000}/api/health"
echo " - Dashboard Admin   : /admin (lihat email & password di file .env)"
echo "=================================================================="
