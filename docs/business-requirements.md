# Business requirements and routing
Northstar Business Services is fictional. Employees review, edit and manually send all replies. This system assists categorization and draft preparation only.

| Category | Department | Gmail label |
| --- | --- | --- |
| sales | Sales | P01/Sales |
| customer_support | Customer Support | P01/Customer-Support |
| finance | Finance | P01/Finance |
| complaint | Management | P01/Complaint |
| partnership | Partnerships | P01/Partnership |
| general | Administration | P01/General |
| spam | None | P01/Spam |

Serious outages/complaints and urgent deadlines are high priority; ordinary sales/support/payment inquiries normally medium; nonurgent information low. The model chooses semantic priority and a deterministic validator checks allowed values. Outage urgency alone is not complaint sentiment. Buying services is sales; partnership requires explicit collaboration.

The AI output has exactly category, priority, department, summary, requires_reply, manual_review and suggested_reply. The validator checks fields, enums, booleans, summary length ≤30 words, draft presence and original sender independently.

Review overrides draft eligibility for suspicious or incomplete input, attachments, truncation, sensitive finance, ambiguity and invalid output. Spam never gets an actionable draft. The model's draft suggestion is validated and retained as evidence; eligible Gmail drafts use safe category templates to avoid invented business facts. Dangerous credential requests still force review. No financial, irreversible or automatic sending operation exists.

P01/High-Priority, Manual-Review, Draft-Created and Processed communicate current outcomes. Processing-Error is available for controlled error operations but was not asserted as a passed live label action; failure evidence is independently stored in n8n Data Tables/history.
