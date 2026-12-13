# Known limitations

- This is an accepted controlled fictional demonstration, not a client production service.
- Original evaluation category 34/35 and initial live category 8/10 failures are retained; a later 2/2 retest is separate. Synthetic cohorts are small and some subjects hint at category.
- Recurring Gmail delivery is untested and disabled. Multiple-message controlled batches passed, but busy receipts still require deliberate retry.
- Native conditional ownership passed on the demonstration instance. All writers must honor its singleton row. No automatic lease expiry, exactly-once or cross-database/multi-instance guarantee.
- Ambiguous draft creation without a saved ID requires manual Gmail inspection. Never clear state or blindly retry create.
- Reconciliation can fail closed for already Re:-prefixed or spreadsheet-escaped subjects. The ordinary live recovery is verified; two unsupported local cases are documented and need manual review.
- Provider outage/429, actual OAuth expiry, network timeouts, process termination and multi-instance recovery were not forced.
- Real Google permanent 400s and an injected post-draft logging exception were tested. Simulated AI metadata is not an actual provider outage.
- Priority/summary semantics remain model-dependent. Regex and attachment checks are conservative, not a security proof.
- Safe templates are intentionally less personalized and still need employee review. No attachment interpretation, payment operations, forwarding or automatic sending.
- Exact running application version, actual Google grants/callback and effective pruning remain operator verification. Successful APIs do not prove least privilege.
- Fresh-instance round-trip import is untested. Portable IDs are placeholders; structural and graph validation cannot replace resource rebinding.
- Current Summary counts failed business rows, not historical recovered errors.
- Screenshots/video/cover image are not captured or fabricated. Media placeholders remain explicit.
- GPT-4o mini remains configured and was functional in recorded tests; checked provider documentation marks it deprecated. Migration remains a separately tested change.

## Latest runtime acceptance update

Publication remains on hold pending verification/recovery of real Sheets HTTP 503 execution SHEETS-INCIDENT. A saved draft/checkpoint was observed; current Google state and recovery have not been verified. Missing-ID invocations INPUT-INCIDENT-A/INPUT-INCIDENT-B and runner stop-on-child-error are separate issues. Narrow candidates in patches/final-acceptance/operations.json are NOT DEPLOYED; 19 local guard/reporting tests pass. Existing workflow exports are unchanged baseline artifacts. See runtime-acceptance-report.md. Do not claim latest successful E2E, new graph validation or recovery until actual authenticated tests resume.
