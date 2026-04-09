#!/usr/bin/env bash
set -e

# ── Colors & Symbols ─────────────────────────────
BOLD='\033[1m'
DIM='\033[2m'
GREEN='\033[32m'
YELLOW='\033[33m'
CYAN='\033[36m'
RED='\033[31m'
RESET='\033[0m'
CHECK='✓'

# ── Load env ─────────────────────────────────────
[ -f .env.local ] && export $(grep -v '^#' .env.local | grep VERCEL_PROTECTION_BYPASS_SECRET | xargs)

SITE=""
MOBILE_OUT="public/audit"
DESKTOP_OUT="public/audit/desktop"
LOG="/tmp/unlighthouse-audit.log"
SERVER_PID=""

cleanup() {
  [ -n "$SERVER_PID" ] && kill "$SERVER_PID" 2>/dev/null || true
}
trap cleanup EXIT

while [[ $# -gt 0 ]]; do
  case $1 in
    --url) SITE="$2"; shift 2 ;;
    *) echo -e "${RED}Unknown option: $1${RESET}"; exit 1 ;;
  esac
done

# ── Header ───────────────────────────────────────
echo ""
echo -e "  ${BOLD}Mesh Pay — Lighthouse Audit${RESET}"
echo -e "  ───────────────────────────"

if [ -z "$SITE" ]; then
  PORT=4001
  SITE="http://localhost:$PORT"
  export NEXT_PUBLIC_SITE_URL="$SITE"
  echo -e "  Mode   ${YELLOW}Local Build${RESET}"
  echo -e "  Target ${CYAN}${SITE}${RESET}"
  echo ""

  echo -ne "  Building...${DIM}"
  NEXT_PUBLIC_SITE_URL="$SITE" pnpm build > "$LOG" 2>&1
  echo -e "${RESET} ${GREEN}${CHECK}${RESET}"

  echo -ne "  Starting server..."
  NEXT_PUBLIC_SITE_URL="$SITE" PORT=$PORT pnpm start >> "$LOG" 2>&1 &
  SERVER_PID=$!
  until curl -s -o /dev/null "$SITE" 2>/dev/null; do sleep 1; done
  echo -e " ${GREEN}${CHECK}${RESET}"
else
  echo -e "  Mode   ${CYAN}URL Scan${RESET}"
  echo -e "  Target ${CYAN}${SITE}${RESET}"
fi

# ── Discover pages from sitemap ──────────────────
echo ""
SITEMAP=$(curl -s "${SITE}/sitemap.xml")
PAGES=()
while IFS= read -r url; do
  [ -n "$url" ] && PAGES+=("$url")
done < <(echo "$SITEMAP" | sed -n 's/.*<loc>\(.*\)<\/loc>.*/\1/p')

PAGE_COUNT=${#PAGES[@]}
echo -e "  ${BOLD}Pages (${PAGE_COUNT}):${RESET}"
for url in "${PAGES[@]}"; do
  path="${url#"$SITE"}"
  [ -z "$path" ] && path="/"
  echo -e "    ${DIM}${path}${RESET}"
done

# ── Warm caches (SSR + image optimisation) ───────
echo ""
echo -ne "  Warming caches..."
for url in "${PAGES[@]}"; do
  # 1. Fetch page HTML to trigger SSR cache
  HTML=$(curl -s "$url")
  # 2. Extract /_next/image URLs from srcset and src attributes, fetch each to populate .next/cache/images
  #    Send AVIF accept header to match Chrome/Lighthouse browser requests
  echo "$HTML" | grep -oE '/_next/image\?[^"'"'"' ]+' | sort -u | while IFS= read -r img; do
    curl -s -H "Accept: image/avif,image/webp,image/apng,image/*,*/*;q=0.8" -o /dev/null "${SITE}${img}" &
  done
done
wait
# Second pass — ensures optimised images are fully cached
for url in "${PAGES[@]}"; do
  curl -s -o /dev/null "$url" &
done
wait
echo -e " ${GREEN}${CHECK}${RESET}"

# ── Progress bar ─────────────────────────────────
progress() {
  local n=$1 total=$2 label=$3 w=30
  [ "$total" -eq 0 ] && return
  local pct=$((n * 100 / total))
  local fill=$((n * w / total))
  local filled="" empty=""
  for ((i=0; i<fill; i++)); do filled+="█"; done
  for ((i=fill; i<w; i++)); do empty+="░"; done
  printf "\r    \033[32m%s\033[0m%s %d/%d  %3d%%  \033[2m%s\033[0m\033[K" \
    "$filled" "$empty" "$n" "$total" "$pct" "$label"
}

# ── Run a scan with progress ─────────────────────
scan() {
  local title=$1 out=$2 config=$3
  echo ""
  echo ""
  echo -e "  ${BOLD}${title}${RESET}"
  echo -e "  ───────────────────────────"

  rm -rf "${out}/reports"

  npx unlighthouse-ci \
    --site "$SITE" \
    --sitemaps /sitemap.xml \
    --build-static \
    --output-path "$out" \
    --config-file "$config" > "$LOG" 2>&1 &
  local pid=$!

  sleep 2
  while kill -0 "$pid" 2>/dev/null; do
    local done_n
    done_n=$(find "${out}/reports" -name "lighthouse.html" 2>/dev/null | wc -l | tr -d ' ')
    progress "$done_n" "$PAGE_COUNT" ""
    sleep 3
  done

  wait "$pid" || { echo -e "\n    ${RED}Scan failed. See ${LOG}${RESET}"; return 1; }
  progress "$PAGE_COUNT" "$PAGE_COUNT" "Complete"
  echo ""
}

# ── Run both scans ───────────────────────────────
scan "Mobile (360px)" "$MOBILE_OUT" "services/unlighthouse/mobile.config.ts"
scan "Desktop (1440px)" "$DESKTOP_OUT" "services/unlighthouse/desktop.config.ts"

# ── Fix relative paths in HTML reports ───────────
if [[ "$OSTYPE" == "darwin"* ]]; then SED=(sed -i ''); else SED=(sed -i); fi
find "$MOBILE_OUT" -maxdepth 1 -name "*.html" -exec "${SED[@]}" 's|<head>|<head><base href="/audit/">|' {} +
find "$MOBILE_OUT/reports" -name "*.html" -exec "${SED[@]}" 's|<head>|<head><base href="/audit/">|' {} + 2>/dev/null || true
find "$DESKTOP_OUT" -name "*.html" -exec "${SED[@]}" 's|<head>|<head><base href="/audit/desktop/">|' {} +

# ── Done ─────────────────────────────────────────
echo ""
echo -e "  ${GREEN}${BOLD}${CHECK} Audit complete${RESET}"
echo ""
echo -e "    Mobile  ${CYAN}http://localhost:3000/audit${RESET}"
echo -e "    Desktop ${CYAN}http://localhost:3000/audit/desktop${RESET}"
echo ""
