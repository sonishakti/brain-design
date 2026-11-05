#!/usr/bin/env bash
# Fails when our own commits change files outside the allow-list. Brand-agnostic.
# Usage: scope-guard.sh [<commit>] [<since>]   (default HEAD; <since> = the remote tip already checked)
# Checks the files our commits change between origin/$UPSTREAM_BRANCH and <commit>; merges and other
# people's commits are theirs and are not checked. Config: the file `git config design-ops.config` names.
set -euo pipefail
root="$(git rev-parse --show-toplevel)"
conf="$(git config --get design-ops.config)"
# shellcheck disable=SC1090
source "$root/$conf"
target="${1:-HEAD}"
since="${2:-}"
patterns=()
while IFS= read -r line; do
  [[ -z "$line" || "$line" == \#* ]] && continue
  patterns+=("$line")
done < "$root/$SCOPE_ALLOW"
blocked=()
while IFS= read -r f; do
  [[ -z "$f" ]] && continue
  ok=0
  for p in "${patterns[@]}"; do
    # shellcheck disable=SC2053
    if [[ "$f" == $p ]]; then ok=1; break; fi
  done
  [[ $ok == 0 ]] && blocked+=("$f")
done < <(for a in $AUTHOR_EMAILS; do
           git log --no-merges --author="$a" --format= --name-only "$target" --not "origin/$UPSTREAM_BRANCH" ${since:+"$since"}
         done | sort -u)
if (( ${#blocked[@]} )); then
  echo "scope-guard: BLOCKED. These files sit outside the design scope:" >&2
  printf '  %s\n' "${blocked[@]}" >&2
  echo "Ask the owner before widening the scope; the allow-list is $SCOPE_ALLOW." >&2
  exit 1
fi
echo "scope-guard: ok, every change is inside the design scope."
