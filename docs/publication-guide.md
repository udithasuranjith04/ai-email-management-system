# Publication gate

This clean repository is prepared for the owner's content approval. Nothing has been published. The approved MIT License is included; public repository content approval and actual GitHub publication remain separate.

After content approval, create an empty GitHub repository named ai-email-management-system under the approved owner. Do not initialize another README/license/.gitignore. Match the local SHA-1 object format. Verify the destination before adding origin and pushing main. No remote is configured here.

Before release, rerun the local checks in setup-guide.md and inspect the final tree/history. Review any captured media for identity/secrets. Use the prepared v1.0.0 notes and a draft GitHub release first; publish only with explicit approval. No tag is created while content/media review is pending.

Local Git author name is the approved copyright holder; author email is the fictional privacy-safe portfolio@example.invalid. Choose your GitHub-provided noreply identity before any approved publication if account-linked attribution is wanted.

Recurring activation and LinkedIn posting are separate approvals. Runtime version/retention, callback and scope confirmation remain local operator checks, not evidence of production readiness.

## Commands after separate content/publication approval

Run from this public repository only. Review the QA tip, then advance its main branch without rewriting history:
```sh
git status --short
git log --oneline --all -6
git switch main
git merge --ff-only qa/final-acceptance-preparation
node tests/core.test.js
node tests/runtime-guards.test.js
node tests/acceptance-patches.test.js
node tests/audit-exports.js --check-only
node tests/verify-release.js --check-only
```
Create an empty GitHub repository named ai-email-management-system in the authenticated browser. Replace OWNER with the approved account, then verify the destination before pushing:
```sh
git remote add origin https://github.com/OWNER/ai-email-management-system.git
git remote -v
git push -u origin main
```
After the separately approved push, prepare a draft release with tag v1.0.0 targeting main. Copy docs/release-notes.md, attach only approved media, inspect the preview and request final publication approval. Do not force-push or copy development history/backups. These commands have not been executed.
