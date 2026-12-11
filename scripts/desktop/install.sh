#!/usr/bin/env bash
# "MBM Website" on this computer, without the Terminal.
#
# Installs, for the current user only (no sudo):
#   - the website in Docker on http://localhost:3800/ (port from MBM_WEB_PORT in .env),
#     started again by Docker after every restart of the computer;
#   - an "MBM Website" icon in the apps menu and on the desktop that starts the
#     website if needed and opens it, with "Update MBM Website" and
#     "Check for updates now" in its right-click menu;
#   - an hourly check: when GitHub has a newer version, a pop-up appears and the
#     icon's name changes to "MBM Website · update ready".
# Only this computer can open it (127.0.0.1). Nothing is put online.
# Undo everything with: bash scripts/desktop/uninstall.sh
set -euo pipefail
# shellcheck source=scripts/desktop/common.sh
. "$(dirname "${BASH_SOURCE[0]}")/common.sh"

fail() { echo "STOP: $*" >&2; exit 1; }

case "$REPO" in *[[:space:]]*) fail "the folder path contains a space; move the website folder to a path without spaces" ;; esac
command -v docker >/dev/null || fail "Docker is not installed"
docker compose version >/dev/null 2>&1 || fail "Docker Compose v2 is missing (the 'docker compose' command)"
docker info >/dev/null 2>&1 || fail "your user cannot use Docker without sudo. One-time fix: sudo usermod -aG docker $USER   then log out and log in again, and run this installer again"
command -v systemctl >/dev/null || fail "systemctl not found (this needs a Linux desktop with systemd)"
command -v curl >/dev/null || fail "curl is not installed (sudo apt install curl)"
command -v git >/dev/null || fail "git is not installed"
[ -f "$ICON" ] || fail "missing $ICON"
[ -f "$REPO/docker-compose.yml" ] || fail "run this from the mbm-technologies-website folder"

# Settings file: create it once, with port 3800.
if [ ! -f "$REPO/.env" ]; then
  cp "$REPO/.env.example" "$REPO/.env"
  echo "== created .env (port 3800)"
fi
grep -q '^MBM_WEB_PORT=' "$REPO/.env" || echo "MBM_WEB_PORT=3800" >> "$REPO/.env"
PORT="$(web_port)"
URL="$(site_url)"

# Is the port free? (Our own container may already be on it.)
if ! docker ps --format '{{.Names}}' | grep -qx mbm-technologies; then
  if (exec 3<>"/dev/tcp/127.0.0.1/$PORT") 2>/dev/null; then
    fail "port $PORT is already used by another program. Choose another one: set MBM_WEB_PORT=3810 in $REPO/.env and run this installer again"
  fi
fi

if ! systemctl is-enabled --quiet docker 2>/dev/null; then
  echo "NOTE: the Docker service is not set to start with the computer, so the website will not come back by itself after a restart. One-time fix: sudo systemctl enable docker"
fi

echo "== building and starting the website ($URL); the first build takes a few minutes"
compose up --build -d
wait_for_site || fail "the website did not answer on $URL; see: cd $REPO && docker compose logs website"

echo "== icon"
mkdir -p "$APP_DIR"
cat > "$APP_DIR/$DESKTOP_NAME" <<ENTRY
[Desktop Entry]
Type=Application
Version=1.0
Name=$APP_NAME
GenericName=Company website
Comment=Open the MBM Technologies website ($URL, this computer only)
Exec=bash "$REPO/scripts/desktop/open.sh"
Icon=$ICON
Terminal=false
Categories=Development;WebDevelopment;
StartupNotify=false
Actions=update;check;

[Desktop Action update]
Name=Update MBM Website
Exec=bash "$REPO/scripts/desktop/update.sh"

[Desktop Action check]
Name=Check for updates now
Exec=bash "$REPO/scripts/desktop/check-update.sh" --tell
ENTRY
chmod 755 "$APP_DIR/$DESKTOP_NAME"
DESK="$(desktop_dir)"
if [ -n "$DESK" ] && [ -d "$DESK" ] && [ "$DESK" != "$HOME" ]; then
  cp "$APP_DIR/$DESKTOP_NAME" "$DESK/$DESKTOP_NAME"
  chmod 755 "$DESK/$DESKTOP_NAME"
  echo "   on the desktop: $DESK/$DESKTOP_NAME"
fi
set_icon_name "$APP_NAME"

echo "== hourly update check"
mkdir -p "$UNIT_DIR"
cat > "$UNIT_DIR/$TIMER.service" <<UNIT
[Unit]
Description=MBM Website: is a newer version on GitHub?

[Service]
Type=oneshot
Environment=PATH=$PATH
Environment=DBUS_SESSION_BUS_ADDRESS=unix:path=/run/user/%U/bus
ExecStart=/usr/bin/env bash $REPO/scripts/desktop/check-update.sh
Nice=15
UNIT
cat > "$UNIT_DIR/$TIMER.timer" <<UNIT
[Unit]
Description=MBM Website: check GitHub for a newer version every hour

[Timer]
OnBootSec=3min
OnUnitActiveSec=1h
Persistent=true

[Install]
WantedBy=timers.target
UNIT
systemctl --user daemon-reload
systemctl --user enable --now "$TIMER.timer"

echo "MBM WEBSITE OK: $URL (icon: $APP_NAME; Docker starts it again after a restart; update check every hour)"
