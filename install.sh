#!/bin/sh
# Plugs the design brain into Claude Code on this machine. Safe to run twice.
#   1. Loads the design desk mod from this folder (CLAUDE_CODE_PLUGIN_DIRS in ~/.claude/settings.json).
#   2. Links the brain's skills into ~/.claude/skills.
# It backs up settings.json first, and changes nothing else.
set -e
BRAIN="$(cd "$(dirname "$0")" && pwd)"
DESK="$BRAIN/plugins/design-desk"
SETTINGS="$HOME/.claude/settings.json"
mkdir -p "$HOME/.claude/skills"

if [ -f "$SETTINGS" ]; then cp "$SETTINGS" "$SETTINGS.bak-design-brain"; else echo '{}' > "$SETTINGS"; fi
python3 - "$SETTINGS" "$DESK" <<'PY'
import json, sys
path, desk = sys.argv[1], sys.argv[2]
with open(path) as f:
    settings = json.load(f)
env = settings.setdefault('env', {})
dirs = [d for d in env.get('CLAUDE_CODE_PLUGIN_DIRS', '').split(':') if d and d != desk]
env['CLAUDE_CODE_PLUGIN_DIRS'] = ':'.join(dirs + [desk])
with open(path, 'w') as f:
    json.dump(settings, f, indent=2)
print('Design desk added to', path)
PY

for skill in "$BRAIN"/skills/*/; do
  name="$(basename "$skill")"
  if [ -e "$HOME/.claude/skills/$name" ] && [ ! -L "$HOME/.claude/skills/$name" ]; then
    echo "Skipped skill $name: a folder with that name already exists"
  else
    ln -sfn "$skill" "$HOME/.claude/skills/$name"
  fi
done
echo "Skills linked into $HOME/.claude/skills"
echo
echo "Last step, in each project: add this line to its CLAUDE.md"
echo "  Read $BRAIN/AGENTS.md before any design or UI work."
echo "Then start Claude Code in the project and type /desk."
