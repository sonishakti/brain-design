#!/bin/sh
# Saves and pushes the design brain in one step:
#   scripts/save.sh "what changed"
# Checks privacy, validates and tests the desk, commits everything, takes in changes from other
# machines, then pushes. Stops at the first problem and changes nothing on GitHub.
set -e
ROOT="$(git -C "$(dirname "$0")/.." rev-parse --show-toplevel)"
cd "$ROOT"
MESSAGE="${1:-Update the design brain}"
scripts/check-private.sh
if command -v claude >/dev/null 2>&1; then
  (cd plugins/design-desk && claude plugin validate . >/dev/null && claude plugin test . >/tmp/design-brain-test.txt 2>&1) || { tail -20 /tmp/design-brain-test.txt; echo "The desk failed its checks. Nothing was saved."; exit 1; }
  echo "Desk checks passed."
fi
git add -A
if git diff --cached --quiet; then echo "Nothing new to save."; else git commit -q -m "$MESSAGE"; echo "Saved: $MESSAGE"; fi
git pull -q --rebase
git push -q
echo "Pushed to $(git remote get-url origin)"
