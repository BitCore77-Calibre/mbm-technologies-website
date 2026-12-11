#!/usr/bin/env bash
# "Update MBM Website" (right-click on the icon): brings this folder up to date
# with GitHub's main, if it is on main and has no unsaved changes, then rebuilds
# and restarts the website. It never discards anything: on another branch, or
# with unsaved changes, it only rebuilds what is there.
set -uo pipefail
# shellcheck source=scripts/desktop/common.sh
. "$(dirname "${BASH_SOURCE[0]}")/common.sh"

{
  echo "== update $(date '+%Y-%m-%d %H:%M:%S')"
  cd "$REPO" || exit 1
  notify "Updating… (this can take a few minutes)"
  BRANCH="$(git rev-parse --abbrev-ref HEAD 2>/dev/null || echo '?')"
  if [ "$BRANCH" = "main" ] && [ -z "$(git status --porcelain --untracked-files=no)" ]; then
    if GIT_TERMINAL_PROMPT=0 git pull --ff-only origin main; then NOTE="updated to the newest version ($(git rev-parse --short HEAD))"
    else NOTE="could not reach GitHub (offline?); rebuilt what is here"; fi
  else
    NOTE="on branch $BRANCH or with unsaved changes: not updated from GitHub, only rebuilt"
  fi
  if compose up --build -d && wait_for_site; then
    bash "$REPO/scripts/desktop/check-update.sh" --quiet || true
    notify "Done: $NOTE."
  else
    notify "The update FAILED; the website may be stopped. Details: $LOG"
    exit 1
  fi
} >> "$LOG" 2>&1
