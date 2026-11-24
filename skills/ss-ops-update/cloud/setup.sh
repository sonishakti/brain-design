#!/bin/bash
# Cloud environment setup script. Paste it once into the environment's settings (Claude Code on the web:
# environment selector, Setup script). It runs when the environment is built, before any session.
# On any other cloud machine (a codespace, another agent's cloud runner, CI) run it as that platform's
# start-up or post-create step: it is plain bash and assumes nothing else.
#
# It gives every cloud session what the laptop has: the deploy tool, the right commit author,
# and the rules, hooks and skills from your rules repo. Nothing here is a secret.
#
# Environment variables it reads (set them on the same screen):
#   BRAIN_REPO        owner/name of the rules repo whose install.sh sets up rules, hooks and skills
#   OWNER_GIT_NAME    the commit author name
#   OWNER_GIT_EMAIL   the commit author email the preview host accepts
#   DEPLOY_TOOLS      npm packages of the deploy tools to install, space separated (default: vercel; "" for none)
#   SHIP_CLOUD        set to 1 on a platform that is not Claude Code or Codespaces, so update knows it is a cloud machine
#   GH_TOKEN          only where GitHub's own tool (gh) is missing; keep it in the platform's secret store
# For a project whose link is deployed by command, also set what that project's row lists under
# cloud_env (a deploy token and its scope). Prefer the environment's network secret for the token.

# DEPLOY_TOOLS: the npm packages of the deploy tools your projects' rows list under `needs` (default: vercel).
for tool in ${DEPLOY_TOOLS-vercel}; do
  npm install -g "$tool" >/dev/null 2>&1 || echo "setup: could not install $tool"
done

[ -n "$OWNER_GIT_EMAIL" ] && git config --global user.email "$OWNER_GIT_EMAIL"
[ -n "$OWNER_GIT_NAME" ] && git config --global user.name "$OWNER_GIT_NAME"

if [ -n "$BRAIN_REPO" ]; then
  mkdir -p "$HOME/work"
  dest="$HOME/work/$(basename "$BRAIN_REPO")"
  if [ -d "$dest/.git" ] || git clone -q --depth 1 "https://github.com/$BRAIN_REPO.git" "$dest" 2>/dev/null; then
    DESIGN_BRAIN="$HOME/work/design-brain" "$dest/install.sh" --no-third-party \
      || echo "setup: the rules repo's install.sh failed"
  else
    echo "setup: could not clone $BRAIN_REPO here. Attach it to the session as a second repo and run its install.sh."
  fi
fi
exit 0
