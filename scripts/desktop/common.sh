#!/usr/bin/env bash
# Shared settings for the "MBM Website" desktop icon scripts.
# Sourced by install.sh, open.sh, update.sh, check-update.sh and uninstall.sh.
# shellcheck disable=SC2034  # these settings are used by the scripts that source this file

REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
CONFIG_HOME="${XDG_CONFIG_HOME:-$HOME/.config}"
DATA_HOME="${XDG_DATA_HOME:-$HOME/.local/share}"
STATE_DIR="${XDG_STATE_HOME:-$HOME/.local/state}/mbm-website"
UNIT_DIR="$CONFIG_HOME/systemd/user"
APP_DIR="$DATA_HOME/applications"
DESKTOP_NAME="mbm-website.desktop"
TIMER="mbm-website-update-check"
ICON="$REPO/public/icon-512.png"
APP_NAME="MBM Website"
APP_NAME_UPDATE="MBM Website · update ready"
LOG="$STATE_DIR/desktop.log"
mkdir -p "$STATE_DIR"

# Port: MBM_WEB_PORT from .env, else 3800 (ports 3000-3031 and 3900 are used by other CALIBRE apps).
web_port() {
  local p=""
  [ -f "$REPO/.env" ] && p="$(sed -n 's/^MBM_WEB_PORT=\([0-9]\{2,5\}\)[[:space:]]*$/\1/p' "$REPO/.env" | tail -1)"
  echo "${p:-3800}"
}
site_url() { echo "http://localhost:$(web_port)/"; }

desktop_dir() {
  if command -v xdg-user-dir >/dev/null; then xdg-user-dir DESKTOP; else echo "$HOME/Desktop"; fi
}

# Every copy of the icon: apps menu, and the desktop when the desktop shows icons.
icon_files() {
  echo "$APP_DIR/$DESKTOP_NAME"
  local d
  d="$(desktop_dir)"
  if [ -n "$d" ] && [ "$d" != "$HOME" ]; then echo "$d/$DESKTOP_NAME"; fi
}

# Show or clear the "update ready" notice on the icon itself.
set_icon_name() {
  local name="$1" f
  while read -r f; do
    [ -f "$f" ] || continue
    # Only the icon's own name (the [Desktop Entry] section), never the right-click item names.
    sed -i "/^\[Desktop Entry\]/,/^\[/ s/^Name=.*/Name=$name/" "$f"
    if command -v gio >/dev/null; then gio set "$f" metadata::trusted true 2>/dev/null || true; fi
  done < <(icon_files)
  if command -v update-desktop-database >/dev/null; then update-desktop-database "$APP_DIR" >/dev/null 2>&1 || true; fi
}

notify() {
  echo "$(date '+%Y-%m-%d %H:%M:%S') $1" >> "$LOG"
  if command -v notify-send >/dev/null; then notify-send -i "$ICON" "$APP_NAME" "$1" 2>/dev/null || true; fi
}

compose() { (cd "$REPO" && docker compose "$@"); }

# Waits until the website answers (up to about 3 minutes; the first build is slow).
wait_for_site() {
  local url
  url="$(site_url)healthz"
  for _ in $(seq 1 90); do
    curl -fsS -o /dev/null --max-time 3 "$url" 2>/dev/null && return 0
    sleep 2
  done
  return 1
}
