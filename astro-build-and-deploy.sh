#!/usr/bin/env bash
set -uo pipefail

ASTRO_DIR="$HOME/Documents/cacoch-astro"
PORTAL_DIR="$HOME/Documents/superportia-ops/portal"
OUT_DIR="$PORTAL_DIR/astro-cacoch"
LOG="$ASTRO_DIR/build-deploy.log"

echo "[$(date '+%H:%M:%S')] Building Astro 7..." | tee -a "$LOG"

cd "$ASTRO_DIR" || { echo "ERROR: $ASTRO_DIR not found"; exit 1; }
npm run build 2>&1 | tee -a "$LOG"
BUILD_RC=$?

if [ $BUILD_RC -ne 0 ]; then
  echo "BUILD FAILED (exit $BUILD_RC)" | tee -a "$LOG"
  exit $BUILD_RC
fi

echo "Build OK. Deploying to portal..." | tee -a "$LOG"
rm -rf "$OUT_DIR" 2>/dev/null

# Handle different build output locations
if [ -d "$ASTRO_DIR/dist/client" ]; then
  cp -a "$ASTRO_DIR/dist/client" "$OUT_DIR"
elif [ -d "$ASTRO_DIR/dist" ]; then
  cp -a "$ASTRO_DIR/dist" "$OUT_DIR"
else
  echo "ERROR: No dist directory found" | tee -a "$LOG"
  exit 1
fi

PAGES=$(find "$OUT_DIR" -name '*.html' | wc -l)
echo "✅ Deployed $PAGES pages" | tee -a "$LOG"
echo "   URL: https://hitl.superportia.dev/portal/astro-cacoch/" | tee -a "$LOG"
echo "Done. $(date '+%H:%M:%S')" | tee -a "$LOG"
