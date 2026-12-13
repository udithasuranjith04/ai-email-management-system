# Applied final acceptance patches

Applied and verified on 13 December 2026. operations.json is an historical change record, not a script to replay. Current workflow exports contain these changes. Run node tests/acceptance-patches.test.js and node tests/runtime-guards.test.js to verify export/source agreement and pure guard/reporting behavior.

Keyed Sheets upserts retry at most three attempts, five seconds apart. Native retries are not status-selective; transport timeouts can extend duration. No draft-create or whole-workflow retry is enabled. The real 503 was recovered using the existing saved draft. Repeated transient failures after deployment were not deliberately induced. Recurring processing remains disabled.
