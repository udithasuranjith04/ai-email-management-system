# Architecture

The existing 43-node main workflow retains the original GPT-4o mini chain and strict parser. No new feature or running workflow was introduced for this public release.

Manual fixture → shared normalization/analysis/validation → simulated result.

Controlled demo runner (or disabled Gmail trigger) → one child per message → full retrieval → trusted mode/scope guard → singleton native conditional ownership → persistent duplicate state → analysis/parser → deterministic routing/review/safe reply → labels/draft/register intent → RAW keyed upsert → completion state → matching-owner release.

## Reliability boundaries

The mutex table has exactly one seeded row (built-in id=1). Claim condition: id=1 AND status=available. Verify returned owner. Release condition: id=1 AND status=locked AND owner=request owner. All processing and reconciliation writers must honor it. Eight overlapping component calls and two actual main executions tested this behavior on the demonstration instance. No uniqueness/exactly-once guarantee is claimed across other writers, databases or versions.

Existing processing state suppresses blind replay. Draft attempt is recorded before create; returned draft ID is saved immediately, then the safe register intent before Sheets. Draft creation has no automatic retry. Known-ID reconciliation verifies recipient, thread, DRAFT label and expected text, then reuses the draft and register key. Explicit reviewed category corrections update the same draft and only mapped P01 category labels.

A crash can leave the mutex locked. There is no time-based automatic expiry while an owner might still run. A create response lost before ID persistence requires manual inspection. Already Re:-prefixed/formula-escaped subjects can fail the exact-header recovery guard; do not force another draft.

## Validation and privacy

The parser and independent validator enforce exactly seven fields, types/enums, 30-word summary, original recipients and review overrides. Departments derive from final category. Safe acknowledgment templates replace unsupported model claims; raw model suggestions are not directly actionable.

Body normalization is bounded; attachments are flagged without download and HTML is handled as text. Register/checkpoints omit full bodies. Execution history can still retain bodies/AI/account metadata privately, so retention must be reviewed.

The reactive handler independently records generic errors, marks incomplete owned processing for reconciliation and releases only the failed owner. It has no external alert destination. Only the internal mutex and error handler are published in the accepted working installation; all public templates are inactive.

Public resource aliases are packaging substitutions, not a deployed change. Follow setup-guide.md for every workflow/table/label/spreadsheet/caller remap.

## Latest runtime acceptance update

Publication remains on hold pending verification/recovery of real Sheets HTTP 503 execution SHEETS-INCIDENT. A saved draft/checkpoint was observed; current Google state and recovery have not been verified. Missing-ID invocations INPUT-INCIDENT-A/INPUT-INCIDENT-B and runner stop-on-child-error are separate issues. Narrow candidates in patches/final-acceptance/operations.json are NOT DEPLOYED; 19 local guard/reporting tests pass. Existing workflow exports are unchanged baseline artifacts. See runtime-acceptance-report.md. Do not claim latest successful E2E, new graph validation or recovery until actual authenticated tests resume.
