#!/bin/sh
# Adds the design-drift hooks to Claude Code at user level (~/.claude/settings.json), so they cover
# every project and worktree on this machine. Safe to run twice; backs the file up first.
#   kits/drift/install-claude-hooks.sh           install or refresh
#   kits/drift/install-claude-hooks.sh --remove  take them out
# PostToolUse on Edit, Write and MultiEdit reports new drift in the edited file to the agent.
# PreToolUse on Bash runs only for commands that contain "push" and can stop a push with new errors.
# Both hand off to the repository's own kit; a repository without one is left alone.
set -e
KIT="$(cd "$(dirname "$0")" && pwd)"
SETTINGS="$HOME/.claude/settings.json"
mkdir -p "$HOME/.claude"
if [ -f "$SETTINGS" ]; then cp "$SETTINGS" "$SETTINGS.bak-design-drift"; else echo '{}' > "$SETTINGS"; fi
python3 - "$SETTINGS" "$KIT/claude-hook.mjs" "${1:-}" <<'PY'
import json, sys
path, dispatcher, flag = sys.argv[1], sys.argv[2], sys.argv[3]
with open(path) as f:
    settings = json.load(f)
hooks = settings.setdefault("hooks", {})
TAG = "# design-drift"
for event in ("PreToolUse", "PostToolUse"):
    kept = [e for e in hooks.get(event, []) if not any(TAG in h.get("command", "") for h in e.get("hooks", []))]
    if kept:
        hooks[event] = kept
    else:
        hooks.pop(event, None)
if flag != "--remove":
    hooks.setdefault("PostToolUse", []).append({
        "matcher": "Edit|Write|MultiEdit",
        "hooks": [{"type": "command", "command": f'node "{dispatcher}" post {TAG}', "timeout": 30}],
    })
    hooks.setdefault("PreToolUse", []).append({
        "matcher": "Bash",
        "hooks": [{"type": "command", "command": f'sh -c \'i=$(cat); case "$i" in *push*) printf %s "$i" | node "{dispatcher}" pre;; esac\' {TAG}', "timeout": 90}],
    })
if not hooks:
    settings.pop("hooks", None)
with open(path, "w") as f:
    json.dump(settings, f, indent=2)
    f.write("\n")
print(("Removed" if flag == "--remove" else "Installed"), "the design-drift hooks in", path)
PY
