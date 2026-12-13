# Measured performance and estimated operating cost
Actual live child timing includes Gmail retrieval, ownership, AI, labels/draft, Sheets, state and release. It excludes Gmail arrival/polling delay and time waiting behind earlier runner items. Twelve successful first-processing children: mean **11.117 s**, median **10.706 s**, minimum 9.022 s, maximum and nearest-rank P95 **13.787 s**. With n=12, this P95 is only a small-sample observed statistic, not a service-level objective.

The controlled failed child is excluded from successful latency and included in model cost. Busy/replay, security-row writes, reconciliation and setup make no model calls and are excluded. Register Processing Duration ends at register-record construction and is shorter than complete child timing. The public evidence/verified-results.json retains aggregate timing and token counts; raw timestamped execution traces remain private.

Thirteen actual live AI calls consumed **11,841 input and 1,136 output tokens**. At standard uncached GPT-4o mini prices of $0.15 input and $0.60 output per million, estimated total = (11841 × 0.15 + 1136 × 0.60) / 1,000,000 = **$0.00245775**. Average **$0.0001891 per call**, or **$0.189 per 1,000** similarly sized calls. These are estimates, not billing records; retries, caching, message size, hosting and other services can change cost.

Original frozen 35-case evaluation: batch 96.052 s; model-node mean 2.725 s, median 2.648 s, P95 3.364 s. Tokens 29,296 input / 2,893 output; estimated $0.0061302 total, $0.0001751 per email or $0.175 per 1,000. Those model timings did not include live Google actions.

## Model lifecycle
The existing gpt-4o-mini (observed response model gpt-4o-mini-2024-07-18) worked in live tests and remains configured at temperature 0, max output 600, timeout 30 seconds and two provider retries. Current provider documentation labels it deprecated. Deprecation does not establish an exact shutdown date; no retirement failure was observed.

A migration candidate is gpt-5.4-mini / snapshot gpt-5.4-mini-2026-03-17, found in the installed picker. Current prices are $0.75 input / $4.50 output per million; the same token counts would nominally cost $0.01399275, but actual token use/latency must be remeasured. This is a candidate, not a tested replacement.

Migration procedure: clone into an inactive isolated validation workflow; retain the frozen 35 expectations; inspect installed model-node support for reasoning settings, token-limit parameter and temperature compatibility; remove unsupported temperature configuration rather than blindly copying it; rerun schema, review, factuality, recipient, injection, duplicate and controlled live cases; compare cost and full latency; retain rollback export before changing main. No model was replaced.

Illustrative employee-time comparison only: three manual minutes versus one review minute implies two minutes saved. Employee handling time and business savings were not measured.

Prices/deprecation checked 13 December 2026: [GPT-4o mini](https://developers.openai.com/api/docs/models/gpt-4o-mini), [GPT-5.4 mini](https://developers.openai.com/api/docs/models/gpt-5.4-mini).

## Final acceptance timing cohort

Separate fresh successful child measurements: original inquiry 13.617 s; ordinary Finance 12.608 s; sensitive Finance review 10.012 s; Partnership 10.808 s; overlap owner 13.323 s. Mean 12.074 s, observed range 10.012–13.617 s (n=5). These include child processing, not email arrival or earlier queue waits; they do not replace the historical n=12 cohort. Recovery 4.489 s / repeat 3.457 s; inquiry replay batch 4.656 s; real failed Sheets child 195.517 s. No reliable new token aggregate was captured, so the historical token-cost estimate remains explicitly historical rather than a fabricated final billing total.
