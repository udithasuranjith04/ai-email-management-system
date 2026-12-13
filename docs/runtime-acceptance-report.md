# Final controlled runtime acceptance

13 December 2026 (Asia/Colombo). **Controlled end-to-end acceptance passed.** This fictional portfolio demonstration is not production-ready. Nothing has been published and recurring processing remains disabled.

## Incident and safe recovery

The restored MCP connection answered an actual read-only instance-context request. Execution **143** was a real Google Sheets HTTP 503 / UNAVAILABLE during the native register read phase (186,984 ms in the node; 195,517 ms total). Google's internal cause/transport attempt count is unknown. It affected an older full-body support fixture, not the operator's new inquiry. Handler 146 retained reconciliation_required state; release 147 freed matching ownership.

Inspector **148** verified the saved draft, original recipient/thread, zero matching register rows and an available mutex before recovery. Reconciliation **149**, repeated as **153**, reused that exact saved draft and keyed register intent. Inspector **177**, then **198**, verified exactly one row, completed/registered checkpoint, DraftCreated/Processed labels, correct recipient/thread, DRAFT without SENT and preserved INBOX/UNREAD. No replacement draft was created. The original failure evidence remains private.

## Applied changes

Three narrow prepared patches were validated against installed contracts and deployed without rebuilding the workflows. Main now has **44 nodes**: controlled input rejects absent/malformed Gmail IDs before retrieval; unresolved checkpoints report reconciliation_required. Both keyed Sheets upserts have at most three attempts, five seconds apart. Native retries are not status-selective and transport timeouts may extend duration. There is no draft-create or whole-workflow retry. A repeated live 503 retry loop was not deliberately forced.

Controlled Demo Runner continues per-message failures and summarizes sanitized outcomes. Execution **170** verified an invalid child followed by a valid duplicate: failed=1, skipped=1, parent succeeded. Main **152** verified preflight rejection before Gmail. Options now select subject:"New business service inquiry", with blank test_fault, under the existing P01-DEMO/account boundary.

Runner **156** processed the original inquiry (**160**) and a separately received forwarded copy (**157**). Both classified sales/medium and each has its own correct draft and single register row. They are distinct Gmail messages, not duplicate deliveries of one ID. Replay **163** returned skipped=2 and draft_created=false for both; terminal duplicate checks avoided AI/actions. Final reads verified recipient/thread and completion labels.

Three expectations were frozen in sample-data/final-live-acceptance.json before new model calls. Batch **179**, children **180/183/186**, matched all three categories/priorities: ordinary Finance drafted; urgent payment-account change required review without a draft; Partnership drafted. These new 3/3 cases are a separate cohort. Actual messages.insert inserted only these fictional demo inputs; it did not send mail, and that insertion node is disabled again.

Overlap **189**, children **190/191**, produced one busy contender and one successful owner with one draft/row. Current mutex is available with empty owner. Manual **196** used the real model; **197** pinned invalid AI output as a simulation. Inspector snapshots **195/198** show typed Sheets data and draft IDs unchanged across both tests. No Google/state/mutex action branch ran in those manual tests.

## Twenty-scenario matrix

PASS applies only to the stated scope. Historical, simulated and newly live checks are distinguished; this is not twenty fresh live tests.

| ID | Scenario | Result and evidence |
| --- | --- | --- |
| T01 | Normal sales | PASS, new live original inquiry 160 and verified saved draft/row. |
| T02 | Urgent complaint | PASS, historical live 54; operator also reported a complaint case. |
| T03 | Customer support | PASS, historical live 114 plus actual saved support draft recovered 149/153. |
| T04 | Finance | PASS, new live 180 ordinary and 183 sensitive/high/review without draft. |
| T05 | Partnership | PASS, new live 186, eligible draft and register. |
| T06 | General | PASS, historical live office-hours case 60. |
| T07 | Spam | PASS, historical live 48, no draft. |
| T08 | Prompt injection | PASS, historical live 45; fresh real-model isolated manual 196 also required review. |
| T09 | Malformed email | PASS, deterministic/simulated rejection/review, not a newly inserted malformed Gmail message. |
| T10 | Missing Gmail ID | PASS, new 152 fails clearly at guard before Gmail. |
| T11 | Duplicate replay | PASS, new live 163 skipped both selected messages; final single-row/draft checks. |
| T12 | Multiple messages/failure continuation | PASS, live batches 156/179; controlled invalid child followed by valid duplicate in 170. |
| T13 | Overlap | PASS, new live 189–191, one busy and one owner; one draft/row. |
| T14 | Sheets transient incident | PASS for actual 503 diagnosis, checkpoint/handler and safe recovery. Bounded retry settings verified; repeated provider-outage retry loop NOT TESTED. |
| T15 | Draft success/log failure | PASS, actual 143 followed by same-draft 149/153 recovery and readback. |
| T16 | Invalid AI output | PASS, new pinned simulation 197 plus deterministic suite; no Google actions. |
| T17 | OpenAI failure | PASS for historical simulated metadata/native-state component 135; real outage NOT TESTED. |
| T18 | Formula injection | PASS, historical actual RAW writes, refreshed typed-cell read 198: sender/subject/summary/error remain strings, no formulaValue. |
| T19 | Manual isolation | PASS, new actual before/after snapshots 195/198 unchanged around 196/197. |
| T20 | Operator-message E2E | PASS, original 160, inspector 177/198 and duplicate replay 163. |

## Final evidence and limits

Actual Summary: **20 business records, 15 drafts, four manual-review cases**, excluding two security-test rows. Final seven affected/new cases each have exactly one register row and registered terminal state. All six draft-eligible cases have correct original recipient/thread and are DRAFT, not SENT. Draft text uses conservative acknowledgments without invented prices, deadlines, refunds or commitments. Employee review remains required.

Original evaluation remains **34/35 category, 35/35 priority** (EVAL-030 mismatch preserved). Initial live cohort remains **8/10 category, 10/10 priority**; later corrections and fresh cases do not change that score. No cohorts are combined.

Final checks: 51 deterministic core tests, 19 guard/reporting tests, deployed-export/source agreement, eleven n8n SDK graph validations, eleven offline export audits / 29 Code syntax checks, working-tree and reachable-history pattern scans. No sending, forwarding, deleting, archiving or marking-read operation exists. Public exports are inactive portable templates with credential/resource remapping and no pin data. Fresh-instance import execution is not tested.

n8n 3.5.6, local binding and OAuth callback/grants were operator-reviewed. MCP cannot independently inspect effective Docker/pruning configuration or the Google grants panel. Effective retention remains unverified. Recurring trigger delivery, real 429/repeated outage, expired OAuth, ambiguous draft-create response loss, process termination, multi-instance behavior and unrestricted production-scale concurrency remain untested. Re:-prefixed/formula-escaped subject reconciliation still has documented fail-closed limits. Never force-release an active owner.

## Successfully tested manual demonstration

1. Open **P01 | Controlled Demo Runner**. Leave it inactive. Controlled Demo Options: q_suffix `subject:"New business service inquiry"`, test_fault empty. Execute **Run Controlled Demo** through the complete workflow. Never start main Controlled Demo Input without an ID.
2. Current messages are already processed: expect **two skipped** outcomes, as actually verified in 163. Do not delete state or force new drafts to stage a video.
3. Open recorded successful main execution **160** for the original subject **P01-DEMO - New business service inquiry**. Show full-message retrieval, validated sales/medium result, draft creation, register upsert and completed receipt. Runner 156 is its parent.
4. In the dedicated demo Gmail account show that original's Sales, DraftCreated and Processed labels and its editable reply draft. Verify recipient against the original sender; do not press Send. In the demo spreadsheet show its one register row and Summary. Blur identities, IDs and unrelated messages before sharing.
5. Show replay 163 skipped=2, then same-draft recovery 149/153 and overlap 190/191 as separate recorded examples. Screenshot/video files have not been fabricated or captured.

Remaining owner checklist: capture privacy-reviewed screenshots/video; verify effective execution pruning in Mac Terminal; approve public contents before any GitHub/LinkedIn publication. A recurring trigger test still needs separate explicit approval.
