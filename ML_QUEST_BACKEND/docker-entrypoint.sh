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

echo "Starting Auth Service on :3001..."
PORT=3001 node /app/services/auth-service/dist/index.js &
PIDS+=($!)

echo "Starting Problems Service on :3002..."
PORT=3002 node /app/services/problems-service/dist/index.js &
PIDS+=($!)

echo "Starting Submission Service on :3003..."
PORT=3003 SUBMISSION_PORT=3003 node /app/services/submission-service/dist/index.js &
PIDS+=($!)

echo "Starting Analysis Service on :3004..."
PORT=3004 node /app/services/analysis-service/dist/index.js &
PIDS+=($!)

echo "Starting Judge Worker..."
node /app/services/submission-service/dist/workers/judge.worker.js &
PIDS+=($!)

echo "Starting ML Worker..."
node /app/services/submission-service/dist/ml/ml.worker.js &
PIDS+=($!)

echo "Starting Nginx API Gateway on :${PORT}..."
exec nginx -g "daemon off;"
