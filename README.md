# Intelligent Email Management

> **Final controlled runtime acceptance passed.** Same-draft recovery, inquiry E2E and duplicate replay verified. [Evidence and tested demo procedure](docs/runtime-acceptance-report.md). Recurring processing and publication remain disabled.

**Project 01 · Business Systems Specialist portfolio**

A fictional email-operations demonstration for **Northstar Business Services**, built with local n8n, Gmail, Google Sheets and GPT-4o mini. It helps an employee classify correspondence, identify urgency, prepare a reply draft and track processing. The employee reviews, edits and manually sends every reply.

**Status:** controlled live demonstration verified and accepted; MIT-licensed v1.0.0 portfolio release candidate prepared for content approval. Recurring processing is inactive. This is not a client implementation or a production-ready service.

## Business problem and solution

Routine inquiries, complaints and unwanted mail compete for attention. The workflow retrieves complete demonstration emails, proposes a classification, validates the result independently, and applies only permitted actions. A register makes outcomes visible; persistent checkpoints reduce duplicate processing and support recovery.

```mermaid
flowchart LR
 A[Dedicated Gmail demo messages] --> B[Full-message retrieval]
 B --> C[Persistent ownership and duplicate check]
 C --> D[GPT-4o mini classification]
 D --> E[Deterministic validation]
 E --> Q{Trusted live path?}
 Q -->|live| F[P01 labels and urgency]
 Q -->|live| G[Editable draft when eligible]
 F --> H[Google Sheets register]
 G --> H
 E --> I[Manual review when required]
 J[Isolated manual fixture] --> D
 Q -->|manual| K[Simulated result; no Google writes]
 H -. partial failure .-> L[Saved-draft reconciliation]
```

## Verified features

- Seven categories, three priorities and deterministic department routing.
- Full-body/HTML normalization; attachments flagged for review without downloading.
- Strict output validation, spam/review draft suppression and original-sender recipients.
- Safe acknowledgment templates that avoid invented business details.
- P01 labels, keyed RAW spreadsheet writes and persistent processing checkpoints.
- Instance-tested overlapping-execution guard and recovery using an existing saved draft.
- Isolated main manual-test path; no automatic sending, forwarding, deletion, archiving or marking read.

## Actual results

| Evidence cohort | Result |
| --- | --- |
| Original fictional evaluation, real model, 35 cases | **34/35 categories (97.1%)**, **35/35 priorities**; original mismatch retained |
| Initial live cohort, 10 messages | **8/10 categories**, **10/10 priorities**; two failures retained in evidence |
| Affected-case retest after improvements | **2/2** categories/priorities; separate from earlier cohorts |
| Final controlled integration snapshot | **20 business messages registered, 15 drafts, 4 manual-review records** |
| Final deterministic suite / workflow graphs | **51/51 core + 19/19 guard tests**, **11/11 graphs valid** |
| Successful live child latency, n=12 | Mean **11.117 s**, median **10.706 s**; observed P95 **13.787 s** |

Current [runtime acceptance evidence](docs/runtime-acceptance-report.md) records recovery, actual labels/drafts/rows, multi-item continuation and replay. The new Finance/Partnership cohort matched 3/3 categories and priorities, separately from earlier cohorts.

Curated historical results are in [evidence/verified-results.json](evidence/verified-results.json). Detailed traces remain private; offline reproduction uses fictional cached model fields. The initial category failures were corrected in the existing drafts and records. They are not counted as first-run successes. A separate concurrency test admitted one owner for two overlapping executions of the same message, producing one draft and one row. No exactly-once guarantee is claimed.

[Testing and evidence](docs/test-results.md) · [Architecture](docs/architecture.md) · [Setup/import guide](docs/setup-guide.md)

## Example

A fictional sender asks about administrative services. The verified result is sales / medium / Sales, a P01/Sales label, an editable draft addressed to customer@example.com, and one mailbox-qualified register row. The draft asks for requirements and makes no price or delivery promise.

## Screenshots and demonstration

Authenticated screenshots and video are **not yet captured**. [Exact capture checklist](screenshots/README.md) identifies the workflow, execution and screen for each shot. [The 2–3 minute recording script](docs/demo-script.md) uses existing verified evidence and does not require recurring activation.

| Planned image | What it will show |
| --- | --- |
| Workflow and execution | Inactive main canvas and actual controlled success |
| Gmail labels and draft | Priority/review labels and editable fictional-recipient draft |
| Register and recovery | Actual records, review example and controlled partial-failure recovery |

No placeholder image is presented as evidence.

## Reproduce safely

Import the sanitized workflow JSON through n8n, then follow [setup-guide.md](docs/setup-guide.md) to remap credentials, resources and caller restrictions. All exports are inactive. Fresh-instance import/execution has not been round-trip tested. Use a dedicated demonstration account only.

Local checks require Node.js and Git, with no package installation:
```sh
node tests/core.test.js
node tests/runtime-guards.test.js
node tests/acceptance-patches.test.js
node tests/replay-existing-evaluation.js
node tests/audit-exports.js --check-only
node tests/verify-release.js --check-only
```
Workflow graph validation uses the configured n8n MCP server. Local replay uses cached real-model output; it makes no new model calls.

## Limits and responsible use

The small synthetic datasets do not establish production accuracy or employee time savings. The operator reviewed OAuth grants, callback and n8n 3.5.6; effective instance retention remains unverified. The conditional mutex has no automatic expiry; ambiguous draft-create outcomes require manual reconciliation. A real Sheets 503 was recovered; repeated outages, token expiry, crash recovery and recurring trigger delivery remain untested.

GPT-4o mini remains functional but is marked deprecated in current provider documentation. [Performance and migration notes](docs/performance-and-cost.md) retain measured costs and a migration procedure. No model replacement was made.

Illustrative business value: reducing three manual minutes to one review minute would save two employee minutes per email. This was not measured.

[Security](docs/security.md) · [Known limitations](docs/limitations.md) · [v1.0.0 notes](docs/release-notes.md)

## Release and licensing

Original project work is licensed under the [MIT License](LICENSE), copyright **2026 Uditha Suranjith**. See [third-party notices](THIRD_PARTY_NOTICES.md) for scope. This is a fresh clean repository; development history, private backups, raw execution traces and machine configuration are excluded. No repository, release or LinkedIn post has been published.

[Publication gate](docs/publication-guide.md) · [LinkedIn case study](docs/linkedin-post.md)
