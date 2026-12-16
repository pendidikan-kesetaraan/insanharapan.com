const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');

function loadDotEnv(filePath) {
  const envVars = {};
  if (!fs.existsSync(filePath)) return envVars;
  const lines = fs.readFileSync(filePath, 'utf8').split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIdx = line.indexOf('=');
    if (eqIdx === -1) continue;
    const key = line.slice(0, eqIdx).trim();
    let val = line.slice(eqIdx + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    envVars[key] = val;
  }
  return envVars;
}

const fileEnv = loadDotEnv(path.join(rootDir, '.env'));

// Resolve persistent paths outside .next/standalone so data survives rebuilds
const rawUploadDir = process.env.UPLOAD_DIR || fileEnv.UPLOAD_DIR || './storage/uploads';
const resolvedUploadDir = path.isAbsolute(rawUploadDir)
  ? rawUploadDir
  : path.resolve(rootDir, rawUploadDir);

let resolvedDbUrl = process.env.DATABASE_URL || fileEnv.DATABASE_URL || 'file:./dev.db';
if (resolvedDbUrl.startsWith('file:./') || resolvedDbUrl.startsWith('file:../')) {
  const relDbPath = resolvedDbUrl.slice('file:'.length);
  resolvedDbUrl = `file:${path.resolve(rootDir, 'prisma', relDbPath)}`;
}

module.exports = {
  apps: [
    {
      name: 'insanharapan-vps',
      script: '.next/standalone/server.js',
      cwd: rootDir,
      instances: 1,
      exec_mode: 'fork',
      autorestart: true,
      watch: false,
      max_memory_restart: '512M',
      env: {
        ...fileEnv,
        NODE_ENV: 'production',
        PORT: Number(process.env.PORT || fileEnv.PORT || 3000),
        HOSTNAME: process.env.HOSTNAME || fileEnv.HOSTNAME || '127.0.0.1',
        DATABASE_URL: resolvedDbUrl,
        UPLOAD_DIR: resolvedUploadDir,
      },
    },
  ],
};
