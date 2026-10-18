#!/bin/sh
# Plugs the design brain into Claude Code on this machine. Safe to run twice.
#   1. Loads the design desk mod from this folder (CLAUDE_CODE_PLUGIN_DIRS in ~/.claude/settings.json).
#   2. Links the brain's skills into ~/.claude/skills.
#   3. Turns on the privacy guard that checks every push.
#   4. Adds one line to ~/.claude/CLAUDE.md so every project reads the brain's rules.
# It backs up settings.json and CLAUDE.md first, and changes nothing else.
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

# The privacy guard: a check before every push, and a private word list that never leaves this machine.
git -C "$BRAIN" config core.hooksPath .githooks
if [ ! -f "$BRAIN/.private-words" ]; then
  printf '# Words that must never reach GitHub: company, product and people names. One per line.\n' > "$BRAIN/.private-words"
  echo "Created $BRAIN/.private-words: add your private names to it"
fi
echo "Privacy guard on: every push is checked first"
# The brain's rules, for every project: one line in the user's own instructions, added once.
GLOBAL="$HOME/.claude/CLAUDE.md"
LINE="Design rules: read $BRAIN/AGENTS.md before any design or UI work, and use the skills in $BRAIN/skills/ when one matches the task."
if [ -f "$GLOBAL" ] && grep -q "$BRAIN/AGENTS.md" "$GLOBAL"; then
  echo "Brain rules already in $GLOBAL"
else
  [ -f "$GLOBAL" ] && cp "$GLOBAL" "$GLOBAL.bak-design-brain"
  printf '\n## Design brain\n\n%s\n' "$LINE" >> "$GLOBAL"
  echo "Brain rules added to $GLOBAL"
fi
echo
echo "Done. Start Claude Code in any project and type /desk."
