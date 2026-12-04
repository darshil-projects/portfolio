---
name: git-workflow
description: >
  Use for every git operation in Root: creating branches, committing,
  merging, pushing, tagging, or any question about Root's git rules.
triggers:
  - creating a branch
  - committing changes
  - merging a module
  - pushing
  - git workflow
---

# Git workflow: Root

Adapted from the earlier Root repo's `git-workflow` skill and updated for the approved rules.

## The rule in one line
Every new module or change goes on its own branch. When **all checks are green**, show the user a summary and **wait for approval**. Only then squash-merge into `main` and push.

## Branches
- `main` is always deployable and never broken. Nothing is committed to it directly.
- One short-lived branch per module or concern, cut from the latest `main`.
- One branch holds one concern. A change spanning Python and TypeScript as one logical unit stays one branch.

Branch names use the form `prefix/short-description`:

| Prefix | Use |
|---|---|
| `feature/` | New functionality, including a new module |
| `fix/` | Bug fixes |
| `refactor/` | Restructuring with no change in behaviour |
| `setup/` | Scaffolding, config, tooling |
| `chore/` | Maintenance, dependency updates, cleanup |
| `docs/` | Documentation only |

Scope the name to the package when the change isn't cross-cutting, for example `feature/core-agent-loop` or `fix/db-audit-chain`.

## Commits
Use Conventional Commits, `type(scope): short description`. The types are `feat`, `fix`, `refactor`, `test`, `docs`, `build`, `ci` and `chore`.

```
feat(agent): add tool-round phase to the turn loop
fix(db): reject audit rows that break the hash chain
test(memory): cover the frozen snapshot on mid-session writes
```

Commit small and often on the branch. Squashing makes the history on `main` clean, so branch commits can be granular.

## Procedure
0. **Spec audit first.** Before branching, audit the module's `Design/` note against the source and the official docs (ADR-017). Fix what's wrong and get the user's approval of the note.
1. **Start from a clean, current `main`:**
   ```bash
   git switch main
   git pull --ff-only    # only if a remote exists
   git switch -c feature/<package>-<what>
   ```
2. **Build the module** following its `Design/` note in the vault. Commit as you go, staging only the files of this concern (`git add <paths>`, never `git add -A` blindly).
3. **Audit the code, then run every check.**
   - **Code audit:** compare the code with the approved note, point by point. Fix missing or extra behaviour, dead code and guessed APIs.
   - **Checks:** run `pnpm verify` inside the dev shell: lint, format, types, tests, dead-code, boundaries, supply chain, contract freshness, and the offline test where it applies.
   - **All green** means every one passes, with none skipped, disabled inline or silenced.
4. **Report to the user and wait.** Give:
   - what was built
   - what was tested, with the check results
   - which packages and files changed
   - anything not done or not verified

   Don't merge or push without the user's explicit yes.
5. **On approval, squash-merge and push:**
   ```bash
   git switch main
   git merge --squash feature/<package>-<what>
   git commit -m "feat(<package>): <what was built and verified>"
   git push                # only if a remote exists
   git branch -D feature/<package>-<what>
   ```
   Use `-D` because a squash merge leaves the branch looking unmerged to git.
6. **If the user rejects it,** keep the branch, fix it, re-run step 3 (the audit and the checks) and report again.

## Never
- Push, merge or rewrite `main` without the user's approval.
- Merge with a failing, skipped or silenced check.
- Force-push `main`, or rewrite history that has been pushed.
- Commit secrets (`.env`, keys, tokens) or anything gitignored: `.tools/`, `.cache/`, `.home/`, `models/`, `data/`.
- Change global git config (`git config --global`), which writes outside the repo. Use repo-local config (`git config --local`) only.

## Releases
After a roadmap milestone is merged and the user approves, tag it on `main`:
```bash
git tag -a v0.1.0 -m "Milestone 1: <name>"
git push origin v0.1.0    # only if a remote exists, and only on approval
```
