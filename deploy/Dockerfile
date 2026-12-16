# Multi-stage Production Dockerfile for Insan Harapan Indonesia (VPS Cloud)
# Build from root folder:
#   docker build -f deploy/Dockerfile -t insanharapan-vps .

FROM node:22-alpine AS base
RUN apk add --no-cache libc6-compat openssl
WORKDIR /app

FROM base AS deps
COPY package.json package-lock.json* ./
COPY prisma ./prisma
RUN npm ci
RUN npx prisma generate

FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN npx prisma generate
# Pre-initialize a seeded template SQLite DB for zero-config first Docker boot
RUN mkdir -p /app/prisma-init && \
    cp prisma/schema.prisma /app/prisma-init/schema.prisma && \
    DATABASE_URL="file:/app/prisma-init/init.db" npx prisma db push --skip-generate && \
    DATABASE_URL="file:/app/prisma-init/init.db" npm run db:seed
RUN npm run build

FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME=0.0.0.0
ENV DATABASE_URL="file:/app/prisma/dev.db"
ENV UPLOAD_DIR="/app/storage/uploads"
ENV COOKIE_SECURE="auto"

RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/prisma-init ./prisma-init
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=deps --chown=nextjs:nodejs /app/node_modules/.prisma ./node_modules/.prisma
COPY --from=deps --chown=nextjs:nodejs /app/node_modules/@prisma ./node_modules/@prisma
COPY --from=builder --chown=nextjs:nodejs /app/deploy/docker-entrypoint.sh ./docker-entrypoint.sh

RUN chmod +x /app/docker-entrypoint.sh && \
    mkdir -p /app/storage/uploads /app/prisma && \
    chown -R nextjs:nodejs /app/storage /app/prisma /app/prisma-init

USER nextjs
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://127.0.0.1:3000/api/health || exit 1

ENTRYPOINT ["/app/docker-entrypoint.sh"]
