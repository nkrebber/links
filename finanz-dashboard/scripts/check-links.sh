#!/usr/bin/env bash
# Prüft alle Links (href) im Dashboard auf HTTP-Status.
# Aufruf aus dem Ordner dashboard/:  bash scripts/check-links.sh
# Hinweis: SEC, BLS (empsit) und Dataroma blocken automatisierte Abrufe
# (403/409); im Browser funktionieren die Links trotzdem.
set -u
cd "$(dirname "$0")/.."
grep -o 'href: "[^"]*"' originalquellen-dashboard.tsx | sed 's/href: "//;s/"$//' |
while read -r url; do
  # --http1.1: FRED bricht HTTP/2-Verbindungen hinter manchen Proxys ab.
  code=$(curl -sS --http1.1 -m 45 -L -o /dev/null -w '%{http_code}' \
    -A 'Mozilla/5.0 (X11; Linux x86_64) link-check' "$url" 2>/dev/null)
  printf '%s  %s\n' "${code:-ERR}" "$url"
done
