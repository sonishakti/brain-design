#!/usr/bin/env python3
"""update: push the design branch, get the preview link, make sure the pull request exists.

The same command on the laptop, over Remote Control and in a cloud session. Standard library only.

  update.py status                 what this project is and what "update" would do
  update.py run [--dry-run] [--branch] [--pr] [--title T] [--body-file F] [--no-deploy] [--no-pr]
  update.py doctor <folder> ...    one line per project under the folders: ready for the cloud or not

A project needs no setup when its host builds every push and the repo is your own.
Anything else is one row: `.ship.json` at the root of a repo you own, or the repo's entry in a
registry file `<rules repo>/ops/projects.json` for a repo someone else owns.
A row with `"push": {"mode": "on_ask"}` keeps branches and pull requests for the owner's word:
plain `run` only refreshes the row's `playground` link; `--branch` pushes the branch, `--pr` also
readies the pull request. Pass those two flags only when the owner asked for them.
Exit codes: 0 done, 2 refused, 3 done in part (the output says what is owed).
"""
import argparse
import fnmatch
import glob
import json
import os
import re
import shutil
import subprocess
import sys
import time

# A cloud machine has none of the laptop's sign-ins. SHIP_CLOUD=1 says so on any platform; the rest are
# markers some platforms set by themselves.
CLOUD = any(os.environ.get(k, "").lower() in ("1", "true") for k in ("SHIP_CLOUD", "CLAUDE_CODE_REMOTE", "CODESPACES"))
ALWAYS_PROTECTED = ["main", "master", "staging", "preprod", "production", "release/*"]
# The line a pull request ends with. SHIP_PR_FOOTER sets it for any agent; empty means none.
if "SHIP_PR_FOOTER" in os.environ:
    FOOTER = os.environ["SHIP_PR_FOOTER"]
elif os.environ.get("CLAUDECODE") or os.environ.get("CLAUDE_CODE_REMOTE"):
    FOOTER = "\U0001F916 Generated with [Claude Code](https://claude.com/claude-code)"
else:
    FOOTER = ""
FOOTER = ("\n\n" + FOOTER) if FOOTER else ""


def sh(cmd, cwd=None, shell=False):
    p = subprocess.run(cmd, cwd=cwd, shell=shell, text=True, stdout=subprocess.PIPE, stderr=subprocess.STDOUT)
    return p.returncode, p.stdout.strip()


def git(root, *args):
    return sh(["git", "-C", root] + list(args))


def api(path, method="GET", fields=None):
    """GitHub REST. Through gh when it is installed (REST only: a cloud session's proxy refuses gh's GraphQL
    commands, gh pr and gh issue); otherwise straight to the API with GH_TOKEN or GITHUB_TOKEN."""
    if shutil.which("gh"):
        cmd = ["gh", "api", path, "-X", method]
        for k, v in (fields or {}).items():
            cmd += ["-f", "%s=%s" % (k, v)]
        code, out = sh(cmd)
        try:
            return code == 0, json.loads(out)
        except ValueError:
            return False, out
    token = os.environ.get("GH_TOKEN") or os.environ.get("GITHUB_TOKEN")
    if not token:
        return False, "no GitHub sign-in here: install gh and sign in, or set GH_TOKEN"
    import urllib.error
    import urllib.request
    req = urllib.request.Request(
        "https://api.github.com/" + path, method=method,
        data=json.dumps(fields).encode() if fields else None,
        headers={"Authorization": "Bearer " + token, "Accept": "application/vnd.github+json", "User-Agent": "update"})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return True, json.loads(r.read().decode() or "null")
    except urllib.error.HTTPError as e:
        return False, "GitHub answered %s" % e.code
    except (urllib.error.URLError, ValueError) as e:
        return False, str(e)


def project(cwd):
    code, root = sh(["git", "-C", cwd, "rev-parse", "--show-toplevel"])
    if code:
        sys.exit("update: %s is not a git repo. Put it on GitHub first (see the skill, 'A project that is not on GitHub')." % cwd)
    _, common = git(root, "rev-parse", "--path-format=absolute", "--git-common-dir")
    main = os.path.dirname(common) if common.endswith(".git") else root
    _, url = git(root, "remote", "get-url", "origin")
    m = re.search(r"github\.com[:/](.+?)(?:\.git)?/?$", url)
    if not m:
        sys.exit("update: origin in %s is not on GitHub (%s). This tool speaks GitHub only: push the design branch with git, "
                 "open the merge request with that host's own tool, and follow the skill's 'Outside the home setup'." % (root, url or "no origin"))
    _, local = git(root, "branch", "--show-current")
    code, up = git(root, "rev-parse", "--abbrev-ref", "--symbolic-full-name", "@{u}")
    target = up.split("/", 1)[1] if code == 0 and up.startswith("origin/") else local
    _, sha = git(root, "rev-parse", "HEAD")
    return {"root": root, "main": main, "slug": m.group(1), "local": local, "branch": target, "sha": sha}


def yaml_protected(path, slug):
    """Reads `owner/name:` then `protected: [a, b]` from a protected-branches file. No YAML library needed."""
    on = False
    for line in open(path, encoding="utf-8"):
        if re.match(r"^\S[^#]*:\s*$", line):
            on = line.strip().rstrip(":").strip("\"'") == slug
        elif on:
            m = re.match(r"\s+protected:\s*\[(.*)\]", line)
            if m:
                return [x.strip().strip("\"'") for x in m.group(1).split(",") if x.strip()]
    return []


def registries(main):
    home = os.path.expanduser("~")
    found = [p for p in os.environ.get("SHIP_REGISTRY", "").split(":") if p]
    for base in (os.path.dirname(main), home, os.path.join(home, "*"), os.path.join(home, "*", "*")):
        found += sorted(glob.glob(os.path.join(base, "*", "ops", "projects.json")))
    seen, out = set(), []
    for p in found:
        real = os.path.realpath(p)
        if os.path.isfile(real) and real not in seen:
            seen.add(real)
            out.append(real)
    return out


def config(p):
    cfg, protected = {}, list(ALWAYS_PROTECTED)
    for reg in registries(p["main"]):
        try:
            row = json.load(open(reg, encoding="utf-8")).get("projects", {}).get(p["slug"])
        except (ValueError, OSError):
            continue
        guard = os.path.join(os.path.dirname(os.path.dirname(reg)), "hooks", "protected-branches.yaml")
        if os.path.isfile(guard):
            protected += yaml_protected(guard, p["slug"])
        if row:
            cfg = dict(row, _from=reg, _registry=reg)
            break
    local = os.path.join(p["root"], ".ship.json")
    if os.path.isfile(local):
        cfg.update(json.load(open(local, encoding="utf-8")), _from=local)
    cfg["protected"] = sorted(set(protected + cfg.get("protected", [])))
    return cfg


def is_protected(branch, cfg):
    return any(fnmatch.fnmatch(branch, pat) for pat in cfg["protected"])


def wait_for_build(slug, sha, patient, limit=900):
    """The host reports a build on the commit in one of two places: a commit status or a GitHub deployment."""
    start, seen = time.time(), False
    while True:
        ok, statuses = api("repos/%s/commits/%s/statuses" % (slug, sha))
        if ok and statuses:
            s = statuses[0]
            seen = True
            if s["state"] == "success":
                return "ready", s.get("target_url") or ""
            if s["state"] in ("failure", "error"):
                return "failed", s.get("target_url") or ""
        ok, deps = api("repos/%s/deployments?sha=%s&per_page=5" % (slug, sha))
        if ok and deps:
            seen = True
            ok, st = api("repos/%s/deployments/%s/statuses" % (slug, deps[0]["id"]))
            if ok and st:
                if st[0]["state"] == "success":
                    return "ready", st[0].get("environment_url") or st[0].get("target_url") or ""
                if st[0]["state"] in ("failure", "error"):
                    return "failed", st[0].get("target_url") or ""
        waited = time.time() - start
        if (not seen and not patient and waited > 120) or waited > limit:
            return ("building" if seen else "none"), ""
        time.sleep(20)


def deploy(p, cfg, dry, d=None):
    d = cfg.get("deploy", {}) if d is None else d
    mode = d.get("mode", "auto")
    link = d.get("link") or (d.get("links") or {}).get(p["branch"], "")
    if mode == "none":
        return "none", "this project has no preview link", True
    if mode == "command":
        missing = [t for t in d.get("needs", []) if not shutil.which(t)]
        missing += [v for v in d.get("cloud_env", []) if CLOUD and not os.environ.get(v)]
        if missing:
            return "owed", "the link was not refreshed: this machine lacks %s. Run update on the laptop, or add them to the cloud environment." % ", ".join(missing), False
        if dry:
            return "dry", "would run: %s" % d["command"], True
        rules = os.path.dirname(os.path.dirname(cfg.get("_registry", ""))) if cfg.get("_registry") else ""
        os.environ.update({"SHIP_RULES": rules, "SHIP_BRANCH": p["branch"]})
        code, out = sh(d["command"], cwd=p["root"], shell=True)
        tail = "\n".join(out.splitlines()[-15:])
        if code:
            return "failed", "deploy command failed:\n" + tail, False
        last = out.splitlines()[-1] if out else ""
        return "ready", last if "http" in last else (link or tail), True
    if dry:
        return "dry", "would wait for the host to build the push", True
    state, url = wait_for_build(p["slug"], p["sha"], patient=(mode == "git"))
    if state == "ready":
        return "ready", link or url, True
    if state == "none":
        return "none", "no build started for this push: the host is not connected to this repo", mode != "git"
    return state, url or "see the host's dashboard", False


def pull_request(p, cfg, args, dry):
    pr = cfg.get("pr", {})
    mode = pr.get("mode")
    owner = p["slug"].split("/")[0]
    ok, repo = api("repos/%s" % p["slug"])
    if not ok:
        return "owed", "could not reach GitHub: %s" % str(repo)[:200], False
    if not mode:
        mode = "auto" if repo.get("permissions", {}).get("admin") else "unset"
    if mode == "never":
        return "none", pr.get("why", "this project takes no pull requests from design"), True
    if mode == "unset":
        return "none", "not your repo and no rule for it: add its row to ops/projects.json before opening pull requests there", True
    if mode == "standing":
        head = pr.get("head", p["branch"])
        ok, found = api("repos/%s/pulls?state=open&head=%s:%s" % (p["slug"], owner, head))
        if not (ok and found):
            return "none", "no open pull request from %s. %s" % (head, pr.get("why", "")), True
        f = found[0]
        ok, one = api("repos/%s/pulls/%s" % (p["slug"], f["number"]))
        state = one.get("mergeable_state", "") if ok else ""
        note = "; it has conflicts" if state == "dirty" else ""
        moves = "" if p["branch"] == head else "; it moves when %s is pushed" % head
        return "open", "%s (%s into %s%s%s)" % (f["html_url"], head, f["base"]["ref"], note, moves), True
    base = pr.get("base") or repo["default_branch"]
    if p["branch"] == base:
        return "none", "you are on %s itself" % base, True
    ok, found = api("repos/%s/pulls?state=open&head=%s:%s&base=%s" % (p["slug"], owner, p["branch"], base))
    if ok and found:
        return "open", "%s (already open, now carries this push)" % found[0]["html_url"], True
    git(p["root"], "fetch", "--quiet", "origin", base)
    _, subjects = git(p["root"], "log", "--format=%s", "origin/%s..HEAD" % base)
    if not subjects:
        return "none", "nothing ahead of %s" % base, True
    lines = subjects.splitlines()
    title = args.title or lines[0]
    if args.body_file:
        body = open(args.body_file, encoding="utf-8").read()
    else:
        body = "\n".join("- " + s for s in lines[:20])
    if dry:
        return "dry", "would open: \"%s\" (%s into %s)" % (title, p["branch"], base), True
    ok, made = api("repos/%s/pulls" % p["slug"], "POST", {"title": title, "head": p["branch"], "base": base, "body": body + FOOTER})
    if not ok:
        return "owed", "could not open the pull request: %s" % str(made)[:300], False
    return "open", "%s (new)" % made["html_url"], True


def cmd_run(args, dry=False):
    p = project(os.getcwd())
    cfg = config(p)
    dry = dry or args.dry_run
    where = "cloud session" if CLOUD else "this computer"
    print("update · %s · %s · %s · %s%s" % (p["slug"], p["branch"], p["sha"][:8], where, " · dry run" if dry else ""))
    if cfg.get("_from"):
        print("rules      %s" % cfg["_from"])
    if not p["local"]:
        print("refused    detached HEAD: check out a design branch first")
        return 2
    on_ask = cfg.get("push", {}).get("mode") == "on_ask"
    if on_ask and not (args.branch or args.pr):
        _, dirty = git(p["root"], "status", "--porcelain", "--untracked-files=no")
        if dirty:
            print("left out   %d changed files are not committed, so they are not in this update" % len(dirty.splitlines()))
        print("push       not asked: %s" % cfg["push"].get("why", "branches move only on the owner's word (--branch)"))
        play = cfg.get("playground")
        if args.no_deploy or not play:
            print("link       %s" % ("skipped" if play else "none: this project has no playground link"))
            fine = True
        else:
            state, text, fine = deploy(p, cfg, dry, dict(play, mode="command"))
            print("link       %s: %s" % (state, text))
        print("pr         not asked (--pr when the owner asks to ready the pull request)")
        if cfg.get("note"):
            print("note       %s" % cfg["note"])
        return 0 if fine else 3
    if is_protected(p["branch"], cfg):
        print("refused    %s is protected in this repo. Move the work to a design branch." % p["branch"])
        return 2
    _, dirty = git(p["root"], "status", "--porcelain", "--untracked-files=no")
    if dirty:
        print("left out   %d changed files are not committed, so they are not in this update" % len(dirty.splitlines()))
    git(p["root"], "fetch", "--quiet", "origin")
    code, ahead = git(p["root"], "rev-list", "--count", "origin/%s..HEAD" % p["branch"])
    ahead = ahead if code == 0 else "new branch"
    want = cfg.get("author_emails")
    if want and ahead != "0":
        _, authors = git(p["root"], "log", "--format=%ae", "origin/%s..HEAD" % p["branch"]) if code == 0 else git(p["root"], "log", "-1", "--format=%ae")
        wrong = sorted(set(authors.split()) - set(want))
        if wrong:
            print("refused    commits by %s would not build; this project builds only for %s. Set git config user.email and redo those commits." % (", ".join(wrong), ", ".join(want)))
            return 2
    owed = False
    if dry:
        print("push       would push %s commits to %s" % (ahead, p["branch"]))
    elif ahead == "0":
        print("push       already on GitHub")
    else:
        code, out = git(p["root"], "push", "-u", "origin", "HEAD:refs/heads/%s" % p["branch"])
        if code:
            print("push       refused:\n%s" % out)
            return 2
        print("push       %s commits to %s" % (ahead, p["branch"]))
    print("commit     https://github.com/%s/commit/%s" % (p["slug"], p["sha"]))
    if args.no_deploy:
        print("link       skipped")
    else:
        state, text, fine = deploy(p, cfg, dry)
        owed = owed or not fine
        print("link       %s: %s" % (state, text))
    if args.no_pr:
        print("pr         skipped")
    elif on_ask and not args.pr:
        print("pr         not asked (--pr when the owner asks to ready the pull request)")
    else:
        state, text, fine = pull_request(p, cfg, args, dry)
        owed = owed or not fine
        print("pr         %s: %s" % (state, text))
    if cfg.get("note"):
        print("note       %s" % cfg["note"])
    return 3 if owed else 0


def cmd_doctor(args):
    rows = []
    for folder in args.folders:
        folder = os.path.abspath(os.path.expanduser(folder))
        kids = [folder] + sorted(os.path.join(folder, k) for k in os.listdir(folder) if os.path.isdir(os.path.join(folder, k)))
        for k in kids:
            if not os.path.exists(os.path.join(k, ".git")):
                if k != folder and not os.path.basename(k).startswith("."):
                    rows.append((os.path.basename(k), "-", "not on GitHub", "no: a cloud session cannot see it"))
                continue
            _, url = git(k, "remote", "get-url", "origin")
            m = re.search(r"github\.com[:/](.+?)(?:\.git)?/?$", url)
            if not m:
                rows.append((os.path.basename(k), "-", "git, no GitHub remote", "no: a cloud session cannot see it"))
                continue
            p = {"root": k, "main": k, "slug": m.group(1)}
            cfg = config(p)
            d = cfg.get("deploy", {})
            mode = d.get("mode", "auto")
            if "*" in cfg["protected"]:
                verdict = "locked: nobody but the owner pushes it"
            elif cfg.get("push", {}).get("mode") == "on_ask":
                play = cfg.get("playground", {})
                mode = "playground"
                verdict = "playground link by default%s; branch and pull request only when asked" % (
                    " (needs %s in the cloud environment)" % ", ".join(play["cloud_env"]) if play.get("cloud_env") else "")
            elif mode == "command":
                verdict = "push yes; link needs %s in the cloud environment" % ", ".join(d.get("cloud_env", ["the deploy tool"]))
            elif mode == "git":
                verdict = "yes: a push builds the link"
            elif mode == "none":
                verdict = "yes: push and pull request, no link"
            else:
                verdict = "push yes; link only if the host builds this repo's pushes"
            rows.append((os.path.basename(k), m.group(1), mode, verdict))
    width = [max(len(r[i]) for r in rows) for i in range(3)]
    for r in rows:
        print("%s  %s  %s  %s" % (r[0].ljust(width[0]), r[1].ljust(width[1]), r[2].ljust(width[2]), r[3]))
    return 0


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    for name in ("status", "run"):
        s = sub.add_parser(name)
        s.add_argument("--dry-run", action="store_true")
        s.add_argument("--title")
        s.add_argument("--body-file")
        s.add_argument("--branch", action="store_true", help="the owner asked to push this branch")
        s.add_argument("--pr", action="store_true", help="the owner asked to ready the pull request")
        s.add_argument("--no-deploy", action="store_true")
        s.add_argument("--no-pr", action="store_true")
    d = sub.add_parser("doctor")
    d.add_argument("folders", nargs="+")
    args = ap.parse_args()
    if args.cmd == "doctor":
        return cmd_doctor(args)
    return cmd_run(args, dry=(args.cmd == "status"))


if __name__ == "__main__":
    sys.exit(main())
