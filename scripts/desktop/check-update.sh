#!/usr/bin/env bash
# Is a newer version of the website on GitHub? Run every hour by the
# mbm-website-update-check timer, and by "Check for updates now" on the icon.
# When main on GitHub is ahead of this folder: one pop-up per new version, and
# the icon's name becomes "MBM Website · update ready" until it is updated.
#   --tell   also say so when there is nothing new (used by the icon's menu item)
#   --quiet  no pop-ups (used right after an update)
set -uo pipefail
# shellcheck source=scripts/desktop/common.sh
. "$(dirname "${BASH_SOURCE[0]}")/common.sh"

MODE="${1:-}"
cd "$REPO" || exit 0
SEEN="$STATE_DIR/notified-commit"

BRANCH="$(git rev-parse --abbrev-ref HEAD 2>/dev/null || echo '?')"
if [ "$BRANCH" != "main" ]; then
  if [ "$MODE" = "--tell" ]; then notify "This copy is on branch $BRANCH, not main, so it is not checked for updates."; fi
  exit 0
fi
if ! GIT_TERMINAL_PROMPT=0 timeout 60 git fetch --quiet origin main 2>>"$LOG"; then
  if [ "$MODE" = "--tell" ]; then notify "Could not reach GitHub to check for updates."; fi
  exit 0
fi

LOCAL="$(git rev-parse HEAD)"
REMOTE="$(git rev-parse origin/main)"
if [ "$LOCAL" != "$REMOTE" ] && git merge-base --is-ancestor "$LOCAL" "$REMOTE"; then
  set_icon_name "$APP_NAME_UPDATE"
  COUNT="$(git rev-list --count "$LOCAL..$REMOTE")"
  if [ "$MODE" != "--quiet" ] && { [ "$MODE" = "--tell" ] || [ "$(cat "$SEEN" 2>/dev/null)" != "$REMOTE" ]; }; then
    notify "An update is ready ($COUNT change(s) on GitHub). Right-click the MBM Website icon → Update MBM Website."
    echo "$REMOTE" > "$SEEN"
  fi
else
  set_icon_name "$APP_NAME"
  if [ "$MODE" = "--tell" ]; then notify "You have the newest version ($(git rev-parse --short HEAD))."; fi
fi
exit 0
