#!/bin/bash
# Claude Code cloud sessions: install npm deps and point the Playwright test
# tools at the container's pre-installed Chromium (the playwright npm version
# can expect a newer browser build than the image ships).
set -euo pipefail

if [ "${CLAUDE_CODE_REMOTE:-}" != "true" ]; then
  exit 0
fi

cd "$CLAUDE_PROJECT_DIR"
# (npm's own lines go to stderr: what this hook prints on stdout is put into the session's context)
# only with no node_modules, or one older than the lockfile (npm writes the file below last)
[ node_modules/.package-lock.json -nt package-lock.json ] || npm ci --no-audit --no-fund >&2

if [ -z "${CHROMIUM_PATH:-}" ] && [ -n "${CLAUDE_ENV_FILE:-}" ]; then
  if [ -f /opt/pw-browsers/chromium ] && [ -x /opt/pw-browsers/chromium ]; then
    echo 'export CHROMIUM_PATH=/opt/pw-browsers/chromium' >> "$CLAUDE_ENV_FILE"
  else
    # No pre-installed Chromium in this image. What a SessionStart hook prints goes into the session's context, so the
    # agent reads this before it starts a suite that opens a page, not minutes into one.
    echo 'my-3D2dge: this image has no Chromium at /opt/pw-browsers/chromium, so CHROMIUM_PATH is not set. The suites that open a page need a browser: if Playwright has none of its own, "npx playwright install chromium" gets one, once. The checks that need no browser run as they are (CLAUDE.md, Before merging).'
  fi
fi
