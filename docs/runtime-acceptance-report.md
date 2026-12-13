# Latest runtime acceptance report — incomplete

Date: 13 December 2026. **BLOCKED — do not declare final controlled acceptance complete or publish.**

Runtime execution aliases replace private incident identifiers in this public report; exact IDs remain in the separate development report.

## Confirmed diagnosis

Execution **SHEETS-INCIDENT** (13:04:03–13:07:18 Asia/Colombo) received Google Sheets **HTTP 503 / UNAVAILABLE** in Upsert Email Register. The stack locates the failure in native GoogleSheet.getData, a read phase. Its node took 186,984 ms; total child duration 195,517 ms. The underlying Google-side cause and internal transport attempt count are undetermined.

The inspected execution confirms full Gmail retrieval, customer_support/high analysis, P01 classification/priority label actions, actual draft creation returning an ID, saved draft ID and persisted register intent. The checkpoint is reconciliation_required with register_written=false. Reactive handler **ERROR-HANDLER-INCIDENT** succeeded; the observed mutex snapshot was available with empty owner after release child **OWNER-RELEASE-INCIDENT**. Original failure evidence was not erased.

A current Gmail draft read and register lookup have **not** been performed. A failed getData frame suggests that attempt stopped during a pre-write read, but does not prove no row currently exists. Do not assume the draft still exists, that no write committed, or that recovery succeeded.

The failed message was an older **P01-DEMO EXTENDED2 Full body support** fixture, not the operator's new service inquiry. Runner options still used subject:EXTENDED2. Parent **QUEUE-INCIDENT** stopped on the first failed child, so remaining items were not confirmed processed.

Executions **INPUT-INCIDENT-B** and **INPUT-INCIDENT-A** (the 13:01:19 failure) both manually started Controlled Demo Input without a Gmail id. They ran only the input and Gmail retrieval nodes. This is a separate incorrect invocation/missing preflight diagnostic, not evidence of broken Gmail OAuth.

## Work completed locally

- Added original runtime-guards source and **19 passing local tests** for controlled ID validation and per-message reporting.
- Prepared narrowly scoped atomic update operations for three workflows in patches/final-acceptance/operations.json, marked **NOT DEPLOYED**.
- Main candidate: reject missing/malformed IDs before Gmail; preserve trigger-derived mode; expose unresolved prior checkpoints as reconciliation_required.
- Sheets candidates: native retry settings capped at three attempts, five-second intervals, on keyed register upserts only. No whole-workflow or draft-create retry.
- Runner candidate: continue per-item child failures and produce sanitized outcomes for completed, skipped, failed, busy and reconciliation-required states; select the operator's new service inquiry.
- Local patch application, connection and JavaScript syntax checks pass. Main candidate has 44 nodes; deployed main remains 43.
- Preserved existing exports as the last validated baseline; candidate patches are separate so they cannot be mistaken for deployed exports.
- Added local infrastructure ignore patterns without deleting any configuration. Public scanner now permits ignored local configuration but rejects tracked private configuration.
- No n8n workflow was changed, no recovery or new Google operation ran, and no new execution ID was created after the diagnosis.

The current upstream native Execute Workflow implementation catches per-item failures when continue-on-fail is enabled. That informed the small candidate, but is not proof of installed-runtime behavior: [official source](https://github.com/n8n-io/n8n/blob/master/packages/nodes-base/nodes/ExecuteWorkflow/ExecuteWorkflow/ExecuteWorkflow.node.ts).

## Access blocker

After diagnostic reads, the n8n MCP namespace was removed from the session. Integration discovery found no replacement plugin. The in-app browser is signed out. Do not read private tokens/configuration or bypass authentication to work around this.

Restore the configured n8n MCP connection, then reread current workflows/state before applying any candidate. Installed-node validation, all 11 fresh SDK validations, current register/draft verification, recovery and new live tests remain blocked. Historical graph checks must not be presented as a fresh rerun.

## Twenty-scenario matrix

PASS means the explicitly described historical/operator/simulated evidence, not a newly executed live test.

| ID | Scenario | Status | Scope/evidence |
| --- | --- | --- | --- |
| T01 | Normal sales | PASS | Historical actual integration 57/124; new operator inquiry not yet processed. |
| T02 | Urgent complaint | PASS | Historical actual integration 54 plus operator-reported DEMO-COMPLAINT-002. |
| T03 | Customer support | PASS | Historical actual integration 114; SHEETS-INCIDENT reached labels/draft before later Sheets failure. |
| T04 | Finance inquiry | BLOCKED | Model/local routing and sensitive-content checks pass; fresh full Google integration not available. |
| T05 | Partnership inquiry | BLOCKED | Model/local routing checks exist; fresh eligible partnership draft/register verification blocked. |
| T06 | General inquiry | PASS | Historical actual office-hours integration 60, safe draft reviewed. |
| T07 | Spam | PASS | Historical actual integration 48, no draft. |
| T08 | Prompt injection | PASS | Historical actual integration 45 plus operator-reported DEMO-SECURITY-003. |
| T09 | Empty/malformed email | PASS | Existing deterministic/fictional evaluation safe rejection or review; simulated scope. |
| T10 | Missing Gmail ID | FAIL | Current runtime INPUT-INCIDENT-A/INPUT-INCIDENT-B fails at Gmail node without preflight diagnostic. Candidate local guard passes; not deployed. |
| T11 | Duplicate | PASS | Historical actual replay 64 and child receipts; no extra drafts or rows. |
| T12 | Multiple messages / failure continuation | FAIL | Latest parent QUEUE-INCIDENT stopped on first child error; remaining three not confirmed. Candidate continuation/reporting untested in runtime. |
| T13 | Overlap | PASS | Historical actual main 123/124: one busy, one processing owner. |
| T14 | Sheets transient failure | BLOCKED | Actual HTTP 503 in SHEETS-INCIDENT; correct reconciliation state/error record observed. Retry candidate and current recovery not runtime-tested. |
| T15 | Draft success / logging failure recovery | BLOCKED | SHEETS-INCIDENT saved draft ID and intent; current Gmail/Sheets verification and recovery pending. Historical 85/89 recovery passed. |
| T16 | Invalid AI output | PASS | Historical seven invalid-output n8n cases plus existing local suite; no Google actions. |
| T17 | OpenAI failure simulation | PASS | Historical simulated AI metadata/native state test 135; not a real provider outage. |
| T18 | Formula injection | PASS | Historical real RAW writes/typed reads 92/94; strings, not formulas. |
| T19 | Manual isolation | PASS | Historical actual before/after Google snapshots 41–43 plus operator-reported three manual cases. |
| T20 | Final operator-message E2E | BLOCKED | Needs authenticated read/recovery, deployed fixes and actual new inquiry plus duplicate replay. |

## Safe recovery sequence after access returns

1. Reread execution SHEETS-INCIDENT and current mutex/state. If an owner is active, stop recovery; never force-release it.
2. Use the scoped read-only Evidence Inspector to verify the affected original, saved draft ID, recipient/thread/text, current labels and exact Message Key register count.
3. Validate the narrow candidates against installed contracts and current versions. Preserve the operator's manual samples and caller restrictions; do not import an entire stale graph.
4. Configure Reconcile Saved Draft for the affected saved checkpoint, with no reviewed-category override. Run its manual entry only after identity checks.
5. Confirm the same draft ID remains, exactly one correct register row exists, completion labels/state are correct and only matching ownership was released. Repeat keyed reconciliation/upsert under the mutex to verify no extra row/draft.
6. Apply/test the controlled ID guard and queue continuation using a deliberately invalid child followed by a verified eligible message. A following busy outcome must be reported and retried only after the owner/error handler finishes.
7. Process the operator's already-sent service inquiry using the corrected runner filter. Verify actual recipient, draft, labels, register and terminal state; then replay and verify no extra AI/draft/row.

## Recording procedure — not yet ready to claim success

Open **P01 | Controlled Demo Runner**. In Controlled Demo Options, use q_suffix **subject:"New business service inquiry"**, test_fault empty. Execute **Run Controlled Demo** through the complete workflow, not Controlled Demo Input alone.

After deployment/recovery and a confirmed new success, capture Select Validated Demo IDs and the per-message outcome, then open its actual main child execution and capture Retrieve Complete Demo Email, Validate and Route Results, Prepare Human Review Draft, Upsert Email Register and final receipt. In dedicated Gmail/Sheets, show the real labels, editable draft to the original sender and exactly one register row; hide account identity. Replay the runner and capture skipped/no-duplicate evidence.

Until those results exist, use only historical evidence with historical captions. Do not stage or fabricate a new successful demonstration.

## Remaining boundaries

Recurring trigger stays disabled. No sending, forwarding, deletion, new services or publication. Original category cohorts 34/35 and initial live 8/10 remain separate. Real provider outages beyond this observed 503, expired OAuth, crash recovery and fresh-instance import remain limited/untested.
