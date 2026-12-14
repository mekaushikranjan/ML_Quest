#!/usr/bin/env bash
set -euo pipefail

export PORT="${PORT:-10000}"

# Render nginx config with the dynamic Render $PORT
rm -f /etc/nginx/sites-enabled/default
envsubst '${PORT}' < /etc/nginx/templates/default.conf.template > /etc/nginx/conf.d/default.conf

PIDS=()

cleanup() {
  echo "Shutting down ML Quest backend services..."
  for pid in "${PIDS[@]}"; do
    kill -TERM "$pid" 2>/dev/null || true
  done
  wait || true
  exit 0
}

trap cleanup SIGTERM SIGINT

# Start embedded Redis if no external REDIS_URL or REDIS_HOST is configured
REDIS_URL_VAL="${REDIS_URL:-}"
REDIS_HOST_VAL="${REDIS_HOST:-}"
IS_LOCAL_URL=false
if [ -z "$REDIS_URL_VAL" ] || [[ "$REDIS_URL_VAL" == *"localhost"* ]] || [[ "$REDIS_URL_VAL" == *"127.0.0.1"* ]]; then
  IS_LOCAL_URL=true
fi
IS_LOCAL_HOST=false
if [ -z "$REDIS_HOST_VAL" ] || [ "$REDIS_HOST_VAL" = "localhost" ] || [ "$REDIS_HOST_VAL" = "127.0.0.1" ]; then
  IS_LOCAL_HOST=true
fi

if [ "$IS_LOCAL_URL" = true ] && [ "$IS_LOCAL_HOST" = true ]; then
  echo "No external Redis configured; starting embedded Redis on 127.0.0.1:6379..."
  unset REDIS_URL
  export REDIS_HOST=127.0.0.1
  export REDIS_PORT=6379
  redis-server --bind 127.0.0.1 --port 6379 --protected-mode no --daemonize yes --save "" --appendonly no --logfile /tmp/redis.log
  until redis-cli -h 127.0.0.1 -p 6379 ping >/dev/null 2>&1; do
    sleep 0.2
  done
  echo "Embedded Redis is ready."
else
  echo "Using external Redis (${REDIS_HOST_VAL:-from REDIS_URL})."
fi

echo "Seeding DSA problems & restoring test case files..."
TEST_CASES_DIR=/app/data/testcases node /app/seed-problems.js || echo "Seed step skipped/failed (continuing startup)"

echo "Starting Auth Service on :13001..."
PORT=13001 node /app/services/auth-service/dist/index.js &
PIDS+=($!)

echo "Starting Problems Service on :13002..."
PORT=13002 node /app/services/problems-service/dist/index.js &
PIDS+=($!)

echo "Starting Submission Service on :13003..."
PORT=13003 SUBMISSION_PORT=13003 node /app/services/submission-service/dist/index.js &
PIDS+=($!)

echo "Starting Analysis Service on :13004..."
PORT=13004 node /app/services/analysis-service/dist/index.js &
PIDS+=($!)

echo "Starting Judge Worker..."
node /app/services/submission-service/dist/workers/judge.worker.js &
PIDS+=($!)

echo "Starting ML Worker..."
node /app/services/submission-service/dist/ml/ml.worker.js &
PIDS+=($!)

echo "Starting Nginx API Gateway on :${PORT}..."
exec nginx -g "daemon off;"
