#!/bin/sh
set -e

# Generate runtime Angular config
mkdir -p /usr/share/nginx/html/assets/config

cat <<EOF > /usr/share/nginx/html/assets/config/env.js
window.__ENV__ = {
  ISSUER: "${ISSUER}",
  TOKEN_ENDPOINT: "${TOKEN_ENDPOINT}",
  REDIRECT_URI: "${REDIRECT_URI}",
  CLIENT_ID: "${CLIENT_ID}",
  SCOPE: "${SCOPE}",
  BACKEND_HOST: "${BACKEND_HOST}"
};
EOF

echo "[entrypoint] Starting Nginx..."
nginx &

echo "[entrypoint] Starting Spring Boot..."
exec java -jar /app/app.jar


