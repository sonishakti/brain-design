# Design branch guard

A git pre-push guard for a designer working in an engineering repository: design pushes to one branch, other teams' branches are never pushed, a hand-off carries only picked features on top of the upstream, our commits stay inside an allow-list, and new drift errors stop the push. It reads every rule from one config file kept in the repository, so a new laptop gets the same guard with one command.

| File | What |
| --- | --- |
| `pre-push` | The guard; installed into the repository's git folder, shared by every worktree |
| `scope-guard.sh` | The allow-list check, also callable by hand |
| `install.sh` | `install.sh <repository> <config path>`; never replaces an existing hooks path silently |
| `design-ops.conf.example` | The config: branches, authors, allow-list path, the drift step |

Test it: `git push --dry-run origin HEAD:main` must print BLOCKED; a push to the design branch prints `scope-guard: ok`.
