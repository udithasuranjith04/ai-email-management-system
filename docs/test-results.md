# Verified results and reproducibility

The controlled live milestone was accepted. The public repository contains curated results and fictional replay inputs, not private execution logs. Original detailed traces and development history remain local in the separate development repository.

## Separate historical cohorts

| Cohort | Results |
| --- | --- |
| Original real-model fictional evaluation, 35 cases | Category 34/35 (97.1%); priority 35/35; valid structure 35/35 |
| Initial live cohort, 10 messages | Category 8/10; priority 10/10 |
| Fresh affected-case regression | 2/2 category/priority after improvements; not merged into earlier cohorts |
| Final integration snapshot | 13 business records, nine drafts, three review; two security-only rows excluded |

Original EVAL-030 expected general and returned spam. Expectations remain unchanged. Initial live errors were HTML service inquiry→partnership and outage-support→complaint. Existing drafts/records were corrected in place; those corrections are not first-run successes.

Accepted real integration evidence covered complete Gmail text beyond snippets, HTML text and attachment-presence handling without downloads; P01 labels, threaded editable drafts, RAW keyed upserts and checkpoints. Nine saved drafts were reviewed against fictional inputs for recipient/thread and unsupported factual claims. The main Manual Trigger's before/after draft/register snapshots were unchanged.

Reliability evidence: eight overlapping mutex calls produced one owner/seven busy; two actual same-message main executions produced one completion/one busy, one draft and one row. A real draft followed by an injected logging fault triggered the reactive handler; explicit reconciliation reused the saved draft. Invalid Gmail ID and missing Sheets tab returned real permanent 400s. Formula-like fields were verified as strings by actual typed-cell reads.

## What can be reproduced offline

- 51 deterministic core assertions with controlled AI objects.
- Current core replay of 35 cached actual model output objects: 34 category/35 priority matches; no new AI call.
- Actual reconciliation Code body with fictional context: one supported ordinary subject and two unsupported fail-closed subject edges.
- Export structure, references, 27 Code-node syntax checks and allowed external operations.
- Secret-pattern/metadata/history review of this clean repository.
- SDK graph validation through the configured n8n MCP tool after generating validation source.

Cached replay's review rubric is retrospective: eight required-review fixtures were flagged without extra flags under that rubric. This is not an independent review-precision study. Earlier core eligibility differs from current safe-template policy; neither result is a live draft count.

## Evidence files

evidence/verified-results.json preserves compact historical counts and distinctions. tests/original-ai-analysis.json contains only the seven-field fictional model outputs needed for replay, not runData, credentials, request headers or execution traces. evidence/release-checks.json records this clean package's verification.

NOT TESTED: recurring Gmail trigger delivery, provider outage/429, expired/revoked OAuth, lost create response, process-kill/multi-instance recovery and fresh-instance round-trip import. Simulated AI-failure metadata tested real state handling; it was not a provider outage. Two noncritical reconciliation subject edges require manual review.

No new Google action, recurring run or model evaluation was performed when preparing this clean release.

## Latest runtime acceptance update

Publication remains on hold pending verification/recovery of real Sheets HTTP 503 execution SHEETS-INCIDENT. A saved draft/checkpoint was observed; current Google state and recovery have not been verified. Missing-ID invocations INPUT-INCIDENT-A/INPUT-INCIDENT-B and runner stop-on-child-error are separate issues. Narrow candidates in patches/final-acceptance/operations.json are NOT DEPLOYED; 19 local guard/reporting tests pass. Existing workflow exports are unchanged baseline artifacts. See runtime-acceptance-report.md. Do not claim latest successful E2E, new graph validation or recovery until actual authenticated tests resume.
