#!/bin/sh
set -e

mkdir -p /app/storage/uploads /app/prisma

# Initialize persistent SQLite volume on first container boot
if [ ! -f "/app/prisma/schema.prisma" ] && [ -f "/app/prisma-init/schema.prisma" ]; then
  cp /app/prisma-init/schema.prisma /app/prisma/schema.prisma
fi

if [ ! -f "/app/prisma/dev.db" ] && [ -f "/app/prisma-init/init.db" ]; then
  echo "==> Menginisialisasi database awal SQLite ke volume /app/prisma/dev.db..."
  cp /app/prisma-init/init.db /app/prisma/dev.db
fi

exec node server.js
