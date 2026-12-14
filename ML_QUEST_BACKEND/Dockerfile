# ─── Stage 1: Builder ─────────────────────────────────────────────────────────
FROM node:20-bookworm-slim AS builder

RUN apt-get update && apt-get install -y --no-install-recommends \
    python3 make g++ \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY package.json package-lock.json tsconfig.base.json ./
COPY shared/package.json ./shared/
COPY services/auth-service/package.json ./services/auth-service/
COPY services/problems-service/package.json ./services/problems-service/
COPY services/submission-service/package.json ./services/submission-service/
COPY services/analysis-service/package.json ./services/analysis-service/

RUN npm ci

COPY shared ./shared
COPY services ./services

# Build @ml-quest/shared and auth-service with tsc
RUN npm run build -w shared && npm run build -w services/auth-service

# Transpile remaining services & workers cleanly with esbuild
RUN npx --yes esbuild $(find services/problems-service/src -name "*.ts") \
      --outdir=services/problems-service/dist --platform=node --format=cjs --target=node20 && \
    npx --yes esbuild $(find services/submission-service/src -name "*.ts") \
      --outdir=services/submission-service/dist --platform=node --format=cjs --target=node20 && \
    npx --yes esbuild $(find services/analysis-service/src -name "*.ts") \
      --outdir=services/analysis-service/dist --platform=node --format=cjs --target=node20

# ─── Stage 2: Production Runner ───────────────────────────────────────────────
FROM node:20-bookworm-slim AS runner

# Install Nginx reverse proxy + compilers/ML libs for judge-worker & ml-worker
RUN apt-get update && apt-get install -y --no-install-recommends \
    nginx \
    redis-server \
    gettext-base \
    curl \
    python3 \
    python3-numpy \
    python3-pandas \
    python3-sklearn \
    g++ \
    gcc \
    golang-go \
    default-jdk-headless \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Create execution and testcase directories
RUN mkdir -p /tmp/ml-quest /app/data/testcases && chmod 777 /tmp/ml-quest

COPY --from=builder /app/package.json /app/package-lock.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/shared ./shared
COPY --from=builder /app/services ./services

COPY nginx.conf.template /etc/nginx/templates/default.conf.template
COPY docker-entrypoint.sh /app/docker-entrypoint.sh
COPY seed-problems.js /app/seed-problems.js
RUN chmod +x /app/docker-entrypoint.sh

ENV NODE_ENV=production
ENV PORT=10000

EXPOSE 10000

HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD curl -fsS "http://127.0.0.1:${PORT}/health" || exit 1

CMD ["/app/docker-entrypoint.sh"]
