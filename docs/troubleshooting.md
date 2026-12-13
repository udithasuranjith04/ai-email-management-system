# Safe troubleshooting

| Symptom | Response |
| --- | --- |
| Public import cannot resolve resources | Complete every workflow/caller/table/label/spreadsheet/message alias remap in setup-guide.md |
| 401/403 | Stop and reauthorize through secure UI. Do not inspect tokens or retry indefinitely |
| Missing P01 label | Resolve existing labels on the verified dedicated account; create only missing names |
| Busy receipt | Inspect the current owner; retry the same message after it stops/releases |
| Stuck lock | Confirm the owner is definitively stopped and side effects reviewed before owner-checked release; do not expire a running owner by time |
| Existing partial state | Preserve draft ID/register intent and use explicit reconciliation; never delete state to force processing |
| Draft saved but register failed | Verify and reuse the saved draft, upserting the same Message Key |
| Ambiguous create, no saved ID | Manually inspect dedicated drafts by thread/recipient/subject before deciding recovery |
| P01_DRAFT_RECONCILIATION_MISMATCH | Preserve state and inspect headers/content. Already Re:-prefixed/formula-escaped subjects are known manual-review cases |
| Wrong category | Use explicit reviewed_category only after review; preserve the initial failure in evidence |
| Invalid AI output | No Google action should follow; inspect local review/parser output in isolated mode |
| Formula-like text | Inspect stringValue versus formulaValue and retain RAW mode |
| Main manual simulation writes Google | Stop tests and inspect actual trigger-derived mode and gates |

Safe reads/label operations and model calls have bounded retries. Non-idempotent draft create does not. Fixture insertion and one-time create/format nodes stay disabled unless deliberately provisioning dedicated test resources. No recurring activation or unrelated global setting change is needed for troubleshooting.
