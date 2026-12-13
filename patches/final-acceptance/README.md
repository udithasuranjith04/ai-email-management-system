# Candidate reliability patches — NOT DEPLOYED

These narrow operation bundles are prepared against saved baseline exports, not a fresh deployed edit. They require current n8n read/installed-contract validation before application. Do not import stale whole-workflow JSON or enable recurring processing.

Run node tests/build-acceptance-patches.js, node tests/acceptance-patches.test.js and node tests/runtime-guards.test.js locally. These check pure guards/reporting and patch syntax/connections; they do not prove native continuation, backoff, Sheets idempotence or live recovery.

Retries are limited to keyed register upserts under ownership (3 attempts, 5 seconds between). Native node retry is not status-selective; permanent errors may receive bounded attempts, never unlimited retries. Native transport backoff/timeouts may affect actual duration. No draft-create or whole-workflow retry is enabled. Unknown create outcomes still require reconciliation.
