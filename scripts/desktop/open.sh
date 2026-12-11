#!/usr/bin/env bash
# Click on the "MBM Website" icon: start the website if it is not running, then open it.
set -uo pipefail
# shellcheck source=scripts/desktop/common.sh
. "$(dirname "${BASH_SOURCE[0]}")/common.sh"

URL="$(site_url)"
if ! curl -fsS -o /dev/null --max-time 3 "${URL}healthz" 2>/dev/null; then
  notify "Starting the website…"
  if ! compose up -d >> "$LOG" 2>&1 || ! wait_for_site; then
    notify "The website could not start. Details: $LOG"
    exit 1
  fi
fi
xdg-open "$URL" >/dev/null 2>&1 &
