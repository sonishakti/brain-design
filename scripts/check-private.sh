#!/bin/sh
# Stops private content from leaving this machine. Exit 1 on any hit.
#   scripts/check-private.sh            checks the working tree
#   scripts/check-private.sh <commit>   checks that commit's files
# Looks for: home-folder paths, emails other than no-reply ones, common token shapes, and every
# word in .private-words (one per line, never committed: company, product and people names).
set -e
ROOT="$(git -C "$(dirname "$0")/.." rev-parse --show-toplevel)"
cd "$ROOT"
TARGET="${1:-}"
PATTERNS='/Users/[A-Za-z]|/home/[a-z]+/|gh[opsu]_[A-Za-z0-9]{20,}|sk-[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|xox[bp]-[A-Za-z0-9-]{10,}'
EMAILS='[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[a-z]{2,}'
found=0

scan() { # $1: extra git grep flags, $2: pattern
  if [ -n "$TARGET" ]; then git grep -n -I $1 -E "$2" "$TARGET" -- . ':!scripts/check-private.sh' || true
  else git grep -n -I --untracked --exclude-standard $1 -E "$2" -- . ':!scripts/check-private.sh' || true; fi
}

hits="$(scan '' "$PATTERNS")"
mail="$(scan '-o' "$EMAILS" | grep -v -i -E 'noreply|example\.(com|org)' || true)"
words=""
if [ -f .private-words ]; then
  while IFS= read -r word; do
    [ -z "$word" ] && continue
    case "$word" in \#*) continue ;; esac
    w="$(scan '-i -w' "$word")"
    [ -n "$w" ] && words="$words$w
"
  done < .private-words
fi
for block in "$hits" "$mail" "$words"; do
  if [ -n "$(printf '%s' "$block" | tr -d '[:space:]')" ]; then printf '%s\n' "$block"; found=1; fi
done
if [ "$found" -ne 0 ]; then
  echo
  echo "Private content found above. Remove it, or move it to projects/ (ignored by git), then try again."
  exit 1
fi
echo "Privacy check passed."
