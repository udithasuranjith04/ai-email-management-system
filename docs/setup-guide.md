# Setup and safe import

This is a portable release of a verified controlled demonstration. The existing local working system was preserved, with narrow final acceptance reliability fixes. All 11 exported workflows are inactive; the Gmail trigger and fixture insertion remain disabled.

## Requirements

Use local authenticated n8n, a dedicated demonstration Google account and your own secure OpenAI/Gmail/Sheets credentials. Recorded installed node versions: Gmail 2.2, Gmail Trigger 1.4, Sheets 4.7, Data Table 1.1, Code 2, Set 3.5, IF 2.4, LLM Chain 1.9, OpenAI Model 1.3 and Structured Parser 1.3. The operator reported n8n application version 3.5.6; node versions are distinct from that application version.

## Workflow roles

| Required / optional | Exports |
| --- | --- |
| Core and reliability dependencies | main-workflow.json, error-workflow.json, supporting-workflows/mutex-workflow.json |
| Resource provisioning and controlled entry | setup-workflow.json, controlled-runner-workflow.json |
| Explicit saved-draft recovery | reconciliation-workflow.json |
| Optional test/inspection harnesses | fixture-loader, atomic-tests, register-safety, reliability and evidence-inspector workflows |

## Remapping is mandatory

1. Import JSON using n8n's workflow import interface. Keep imported workflows unpublished.
2. Bind REMAP OpenAI, REMAP Demo Gmail and REMAP Demo Sheets to your secure credentials. Confirm the Google profiles identify the dedicated account before reading messages.
3. Create Data Tables from data-table-schema.json. Replace P01_PROCESSING_TABLE, P01_MUTEX_TABLE and P01_TEST_TABLE locators everywhere. Seed exactly one mutex row with status=available and owner empty. Confirm its built-in id=1, or update both conditional claim/release filters.
4. Replace each P01_*_WORKFLOW alias with the newly imported workflow's actual ID in Execute Workflow locators, main/reconciliation errorWorkflow settings, callerIds strings and Code allowlists. Preserve callerPolicy=workflowsFromAList. Do not use the shipped aliases as real runtime IDs.
5. Resolve existing P01 labels before creating missing ones. Replace P01_LABEL_* placeholders in reconciliation's reviewed-category mapping with actual label IDs from your account. Main classification/completion resolves names dynamically.
6. Create/reuse the demonstration register and exact headers from register-schema.json. Replace P01_REGISTER_SPREADSHEET_ID in every locator/HTTP URL and code string. Tab IDs 1001 and 1002 are illustrative placeholders: replace them inside native locators and embedded setup JSON with actual Email Register/Summary IDs.
7. Keep one-time spreadsheet create/format disabled unless deliberately provisioning a fresh account. Inspect setup body IDs before running it. Keep all untrusted record writes RAW; only trusted reporting formulas use USER_ENTERED.
8. Replace REMAP_DEMO_MESSAGE_ID in test/recovery/inspection configuration with a reviewed fictional message ID from your dedicated mailbox. Review runner q_suffix; keep test_fault empty for normal execution.
9. Bind the logical P01_DEMO_MAILBOX namespace to one dedicated account only. Change it consistently in keys and reporting formulas if changing accounts.
10. Review the filter subject:P01-DEMO with sent/draft/self-output exclusion. Do not enable recurring input without separate approval. Required internal helper publication must be reviewed after all caller/resource remapping; main remains inactive for controlled tests.

The public IDs are sanitization placeholders, not a runnable deployment manifest. Fresh-instance JSON import/execution has **not** been round-trip tested. Structure, Code syntax and all graph representations are checked; rebinding remains operator work.

## Reproduce local checks

From repository root, with Node.js and Git:
```sh
node tests/core.test.js
node tests/replay-existing-evaluation.js
node tests/review-reconciliation-boundaries.js
node tests/audit-exports.js --check-only
node tests/verify-release.js --check-only
node tests/build-validation-sdk.js
```

The last command generates work/validation/*.sdk.js for configured n8n MCP validate_workflow. Those output hints are fictional static schemas, not execution evidence. No dependency installation or provider call is needed for the local suite/replay. The frozen fixture file and cached model fields are unchanged.

See security.md before Google operations and limitations.md before recovery. The main Manual Trigger is isolated simulation; explicitly named integration harnesses are separately authorized live capabilities even though they have manual start buttons.
