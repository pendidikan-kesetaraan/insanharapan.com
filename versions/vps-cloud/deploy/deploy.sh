#!/usr/bin/env bash
set -euo pipefail

# Automated Deployment Script for Ubuntu VPS (PM2 Mode)
# Usage: bash deploy/deploy.sh

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
APP_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"

echo "==> Deploying Insan Harapan Indonesia (VPS Cloud)..."
cd "$APP_DIR"

if [ ! -f ".env" ]; then
  echo "ERROR: File .env belum dibuat! Salin dari .env.example terlebih dahulu."
  exit 1
fi

npm ci
npx prisma generate
npx prisma db push
npm run db:seed
npm run build

# Copy static & public assets for Next.js standalone server
cp -r public .next/standalone/public
cp -r .next/static .next/standalone/.next/static

mkdir -p storage/uploads

if pm2 describe insanharapan-vps >/dev/null 2>&1; then
  pm2 reload deploy/ecosystem.config.js --update-env
else
  pm2 start deploy/ecosystem.config.js
fi

pm2 save
echo "==> Deploy selesai! Cek status: pm2 status"
