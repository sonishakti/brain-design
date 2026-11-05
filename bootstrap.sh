#!/bin/sh
# Sets up a new laptop for design work in Claude Code and Codex. Safe to run twice.
#   ./bootstrap.sh                              the brain for Claude Code (install.sh) and for Codex
#   ./bootstrap.sh --hooks                      also the design-drift hooks for Claude Code (user level)
#   ./bootstrap.sh --guard <repository> <config path inside it>   also the design branch guard
# Claude Code: install.sh loads the desk mod, links the skills, turns on the privacy guard and adds the
# rules line to ~/.claude/CLAUDE.md; this script adds one more line there, pointing at kits/README.md.
# Codex: links the skills into ~/.agents/skills and adds the same pointers to ~/.codex/AGENTS.md.
set -e
BRAIN="$(cd "$(dirname "$0")" && pwd)"
"$BRAIN/install.sh"

RULES="Design rules: read $BRAIN/AGENTS.md before any design or UI work, and use the skills in $BRAIN/skills/ when one matches the task."
KITS="Design system programs (several sessions, one spec, drift checks): follow $BRAIN/kits/README.md."

# Claude Code: the kits line, right under the brain's rules line.
GLOBAL="$HOME/.claude/CLAUDE.md"
if ! grep -q "$BRAIN/kits/README.md" "$GLOBAL" 2>/dev/null; then
  cp "$GLOBAL" "$GLOBAL.bak-design-brain"
  python3 - "$GLOBAL" "$BRAIN/AGENTS.md" "$KITS" <<'PY'
import sys
path, anchor, line = sys.argv[1:4]
lines = open(path).read().split("\n")
at = next((i for i, l in enumerate(lines) if anchor in l), None)
if at is None:
    lines += ["", line]
else:
    lines.insert(at + 1, line)
open(path, "w").write("\n".join(lines))
PY
  echo "Kits pointer added to $GLOBAL"
fi

# Codex: skills and the two pointers.
mkdir -p "$HOME/.agents/skills" "$HOME/.codex"
for skill in "$BRAIN"/skills/*/; do
  name="$(basename "$skill")"
  if [ -e "$HOME/.agents/skills/$name" ] && [ ! -L "$HOME/.agents/skills/$name" ]; then
    echo "Skipped Codex skill $name: a folder with that name already exists"
  else
    ln -sfn "$skill" "$HOME/.agents/skills/$name"
  fi
done
CODEX="$HOME/.codex/AGENTS.md"
if ! grep -q "$BRAIN/AGENTS.md" "$CODEX" 2>/dev/null; then
  printf '\n## Design brain\n\n%s\n%s\n' "$RULES" "$KITS" >> "$CODEX"
  echo "Brain pointers added to $CODEX"
fi
echo "Codex: skills linked into $HOME/.agents/skills"

case "${1:-}" in
  --hooks) "$BRAIN/kits/drift/install-claude-hooks.sh" ;;
  --guard) "$BRAIN/kits/design-ops/install.sh" "$2" "$3" ;;
esac
echo
echo "Done. In a design project, read docs/design/ds/README.md first."
