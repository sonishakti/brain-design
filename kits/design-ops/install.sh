#!/bin/sh
# Installs the design branch guard in a repository. Safe to run twice.
#   kits/design-ops/install.sh <repository> <config path inside the repository>
# Copies pre-push and scope-guard.sh into the repository's git folder (shared by every worktree, never
# committed), records the config path, and sets core.hooksPath only when none is set; otherwise it
# prints what to do, so an existing guard is never replaced without the owner's word.
set -e
KIT="$(cd "$(dirname "$0")" && pwd)"
REPO="$1"; CONF="$2"
[ -n "$REPO" ] && [ -n "$CONF" ] || { echo "usage: install.sh <repository> <config path inside it>"; exit 1; }
[ -f "$REPO/$CONF" ] || { echo "No config at $REPO/$CONF. Start from $KIT/design-ops.conf.example."; exit 1; }
COMMON="$(cd "$REPO" && cd "$(git rev-parse --git-common-dir)" && pwd)"
HOOKS="$COMMON/design-ops-hooks"
mkdir -p "$HOOKS"
cp "$KIT/pre-push" "$KIT/scope-guard.sh" "$HOOKS/"
chmod +x "$HOOKS/pre-push" "$HOOKS/scope-guard.sh"
git -C "$REPO" config design-ops.config "$CONF"
CURRENT="$(git -C "$REPO" config --get core.hooksPath || true)"
if [ -z "$CURRENT" ]; then
  git -C "$REPO" config core.hooksPath "$HOOKS"
  echo "Guard installed: core.hooksPath is $HOOKS"
elif [ "$CURRENT" = "$HOOKS" ]; then
  echo "Guard refreshed in $HOOKS"
else
  echo "This repository already uses hooks from $CURRENT. The guard is ready in $HOOKS; to switch, with the owner's word:"
  echo "  git -C \"$REPO\" config core.hooksPath \"$HOOKS\""
fi
