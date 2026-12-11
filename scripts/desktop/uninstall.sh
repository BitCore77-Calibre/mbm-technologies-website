#!/usr/bin/env bash
# Removes what scripts/desktop/install.sh added: the icons, the hourly update
# check, and the running website container. The website folder and the saved
# form submissions (Docker volume mbm-technologies-data) are kept.
set -uo pipefail
# shellcheck source=scripts/desktop/common.sh
. "$(dirname "${BASH_SOURCE[0]}")/common.sh"

systemctl --user disable --now "${TIMER:?}.timer" 2>/dev/null || true
rm -f -- "${UNIT_DIR:?}/${TIMER:?}.service" "${UNIT_DIR:?}/${TIMER:?}.timer"
systemctl --user daemon-reload 2>/dev/null || true
while read -r f; do
  case "$f" in */"${DESKTOP_NAME:?}") rm -f -- "$f" ;; esac
done < <(icon_files)
if command -v update-desktop-database >/dev/null; then update-desktop-database "$APP_DIR" >/dev/null 2>&1 || true; fi
compose down 2>/dev/null || true
echo "MBM WEBSITE REMOVED (icons, update check, container). The folder and saved submissions are kept."
