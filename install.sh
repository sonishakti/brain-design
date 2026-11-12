#!/bin/sh
# Plugs the design brain into Claude Code on this machine. Safe to run twice.
#   ./install.sh                    everything below
#   ./install.sh --no-third-party   skip step 3
#   1. Loads the design desk mod from this folder (CLAUDE_CODE_PLUGIN_DIRS in ~/.claude/settings.json).
#   2. Links the brain's own skills into ~/.claude/skills and ~/.agents/skills (Codex, Cursor and other agents read it).
#   3. Installs the third-party skills in skills/third-party.tsv from their source (npx skills add); never copies them.
#      Adds the MCP servers in setup/mcp.tsv and the plugins in setup/plugins.tsv at user scope (claude CLI).
#   4. Turns on the privacy guard that checks every push.
#   5. Adds the brain to ~/.claude/CLAUDE.md: imports rules/deliverables.md and points at AGENTS.md, for every project.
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

THIRD=1
for arg in "$@"; do [ "$arg" = "--no-third-party" ] && THIRD=0; done

mkdir -p "$HOME/.agents/skills"
for dir in "$HOME/.claude/skills" "$HOME/.agents/skills"; do
  for skill in "$BRAIN"/skills/*/; do
    name="$(basename "$skill")"
    if [ -e "$dir/$name" ] && [ ! -L "$dir/$name" ]; then
      echo "Skipped skill $name: a folder with that name already exists in $dir"
    else
      ln -sfn "$skill" "$dir/$name"
    fi
  done
done
echo "Skills linked into ~/.claude/skills and ~/.agents/skills"

# Third-party skills, installed from their source. A failure is reported, never fatal.
if [ "$THIRD" = 1 ] && command -v npx >/dev/null 2>&1; then
  grep -v -E '^(#|$)' "$BRAIN/skills/third-party.tsv" | while IFS="$(printf '\t')" read -r source names; do
    missing=""
    for n in $names; do [ -e "$HOME/.claude/skills/$n" ] || [ -e "$HOME/.agents/skills/$n" ] || missing="$missing $n"; done
    [ -z "$missing" ] && continue
    if [ "$source" = "unknown" ]; then echo "No recorded source, install by hand:$missing"; continue; fi
    flags=""; for n in $missing; do flags="$flags -s $n"; done
    npx -y skills add "$source" -g -y -a claude-code cursor codex $flags >/dev/null 2>&1 \
      && echo "Installed from $source:$missing" \
      || echo "Could not install from $source:$missing (run: npx skills add $source -g -a claude-code cursor codex$flags)"
  done
elif [ "$THIRD" = 1 ]; then
  echo "npx not found: third-party skills skipped (list in skills/third-party.tsv)"
fi

# MCP servers and plugins, through the claude CLI. A failure is reported, never fatal.
if [ "$THIRD" = 1 ] && command -v claude >/dev/null 2>&1; then
  grep -v -E '^(#|$)' "$BRAIN/setup/mcp.tsv" | while IFS="$(printf '\t')" read -r name command; do
    if claude mcp get "$name" >/dev/null 2>&1; then continue; fi
    # shellcheck disable=SC2086
    claude mcp add --scope user "$name" -- $command >/dev/null 2>&1 && echo "MCP server added: $name" || echo "Could not add MCP server $name (run: claude mcp add --scope user $name -- $command)"
  done
  grep -v -E '^(#|$)' "$BRAIN/setup/plugins.tsv" | while IFS="$(printf '\t')" read -r market plugin; do
    claude plugin marketplace add "$market" >/dev/null 2>&1 || true
    claude plugin install "$plugin" --scope user >/dev/null 2>&1 && echo "Plugin ready: $plugin" || echo "Could not install plugin $plugin (run: claude plugin install $plugin --scope user)"
  done
elif [ "$THIRD" = 1 ]; then
  echo "claude CLI not found: MCP servers and plugins skipped (lists in setup/)"
fi

# The privacy guard: a check before every push, and a private word list that never leaves this machine.
git -C "$BRAIN" config core.hooksPath .githooks
if [ ! -f "$BRAIN/.private-words" ]; then
  printf '# Words that must never reach GitHub: company, product and people names. One per line.\n' > "$BRAIN/.private-words"
  echo "Created $BRAIN/.private-words: add your private names to it"
fi
echo "Privacy guard on: every push is checked first"
# The brain's rules, for every project: the deliverable formats imported, AGENTS.md read before design work.
GLOBAL="$HOME/.claude/CLAUDE.md"
IMPORT="@$(printf '%s' "$BRAIN" | sed 's/ /\\ /g')/rules/deliverables.md"
LINE="Design rules: read $BRAIN/AGENTS.md before any design or UI work, and use the skills in $BRAIN/skills/ when one matches the task."
if [ -f "$GLOBAL" ] && grep -q "rules/deliverables.md" "$GLOBAL"; then
  echo "Brain rules already in $GLOBAL"
else
  [ -f "$GLOBAL" ] && cp "$GLOBAL" "$GLOBAL.bak-design-brain"
  if [ -f "$GLOBAL" ] && grep -q "$BRAIN/AGENTS.md" "$GLOBAL"; then
    printf '\n%s\n' "$IMPORT" >> "$GLOBAL"
  else
    printf '\n## Design brain\n\n%s\n%s\n' "$IMPORT" "$LINE" >> "$GLOBAL"
  fi
  echo "Brain rules added to $GLOBAL"
fi
# Codex reads ~/.codex/AGENTS.md: the same two pointers, added once.
CODEX="$HOME/.codex/AGENTS.md"
mkdir -p "$HOME/.codex"
if ! grep -q "$BRAIN/rules/deliverables.md" "$CODEX" 2>/dev/null; then
  printf '\n## Design brain\n\nRead %s every session, and %s before any design or UI work. Skills: %s.\n' "$BRAIN/rules/deliverables.md" "$BRAIN/AGENTS.md" "$BRAIN/skills/" >> "$CODEX"
  echo "Brain pointers added to $CODEX"
fi
echo
echo "Done. Start Claude Code in any project and type /desk."
