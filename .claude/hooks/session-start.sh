#!/bin/bash
# Claude Code cloud sessions: install npm deps and point the Playwright test
# tools at the browser the container brings (the playwright npm version can
# expect a newer build than that, and its download is not on the default network list).
set -euo pipefail

if [ "${CLAUDE_CODE_REMOTE:-}" != "true" ]; then
  exit 0
fi

cd "$CLAUDE_PROJECT_DIR"
# (npm's own lines go to stderr: what this hook prints on stdout is put into the session's context)
# only with no node_modules, or one older than the lockfile (npm writes the file below last)
[ node_modules/.package-lock.json -nt package-lock.json ] || npm ci --no-audit --no-fund >&2

if [ -z "${CHROMIUM_PATH:-}" ] && [ -n "${CLAUDE_ENV_FILE:-}" ]; then
  # the image's own browser: Playwright's Chromium in the older ones, Chrome for Testing (CHROME_PATH) in the newer
  found=''
  for c in /opt/pw-browsers/chromium "${CHROME_PATH:-}" /usr/bin/google-chrome; do
    if [ -n "$c" ] && [ -f "$c" ] && [ -x "$c" ]; then found="$c"; break; fi
  done
  if [ -n "$found" ]; then
    echo "export CHROMIUM_PATH=\"$found\"" >> "$CLAUDE_ENV_FILE"
  else
    # No browser in this image. What a SessionStart hook prints goes into the session's context, so the
    # agent reads this before it starts a suite that opens a page, not minutes into one.
    echo 'my-3D2dge: this image has no Chromium and no Chrome where they are looked for, so CHROMIUM_PATH is not set. The suites that open a page need a browser: if Playwright has none of its own, "npx playwright install chromium" gets one, once, where the network lets it. The checks that need no browser run as they are (CLAUDE.md, Before merging).'
  fi
fi
