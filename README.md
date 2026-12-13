
# Intelligent Email Management System

**Portfolio Project 01/10 | Business Systems Specialist**

![n8n](https://img.shields.io/badge/n8n-3.5.6-EA4B71)
![OpenAI](https://img.shields.io/badge/OpenAI-GPT--4o_mini-412991)
![Gmail](https://img.shields.io/badge/Integration-Gmail-EA4335)
![Google Sheets](https://img.shields.io/badge/Integration-Google_Sheets-34A853)
![Tests](https://img.shields.io/badge/Local_Tests-70_Passed-brightgreen)
![License](https://img.shields.io/badge/License-MIT-blue)

An intelligent email operations system designed to reduce
repetitive administrative work through AI-assisted classification,
business-rule validation, response preparation and operational tracking.

Built for Northstar Business Services, a fictional service company.

> This is a controlled portfolio demonstration, not a real client
> implementation or production-ready service.

---

## Business Problem

Businesses receive sales inquiries, support requests, complaints,
financial correspondence and unwanted emails every day.

Manually reading, prioritizing, categorizing and preparing responses
creates repetitive work and makes important requests easier to overlook.

This project demonstrates how an integrated business system can
support these activities while retaining human control over
customer communications.

## The Solution

The system retrieves demonstration emails, analyzes their content,
validates AI-generated classifications, applies business rules,
prepares eligible response drafts and records processing outcomes
in a centralized Google Sheets register.

Every customer-facing reply remains under human control.
The system never automatically sends email responses.

---

## Verified Results

| Metric | Result |
|---|---:|
| Business emails processed | 20 |
| Gmail drafts created | 15 |
| Manual review cases | 4 |
| Failed records in final register | 0 |
| Core deterministic tests | 51/51 |
| Runtime guard tests | 19/19 |
| Validated workflow graphs | 11/11 |
| Controlled acceptance scenarios | 20/20 |
| Automatic replies sent | 0 |

The acceptance matrix includes historical integration tests,
new live executions and controlled simulations.

The final register contains no failed records following recovery.
An actual Google Sheets service failure occurred during testing
and was successfully reconciled.

These results relate exclusively to fictional demonstration data.

---

## System Architecture

```mermaid
flowchart TD
    A[Gmail Demo Inbox] --> B[Controlled Demo Runner]
    B --> C[Retrieve Complete Email]
    M[Manual Test Input] --> D[Normalize and Validate]
    C --> D
    D --> E[Processing State and Duplicate Protection]
    E --> F[OpenAI Classification]
    F --> G[Structured Output Validation]
    G --> H[Deterministic Business Rules]
    H --> I{Execution Mode}
    I -->|Manual| J[Simulated Results]
    I -->|Controlled Live| K[Gmail Classification Labels]
    K --> L{Draft Eligible?}
    L -->|Yes| N[Create Editable Draft]
    L -->|No| O[Register Outcome]
    N --> P[Persist Draft Checkpoint]
    P --> O
    O --> Q[Google Sheets Register]
    Q --> R[Complete Processing State]
    Q -. Partial Failure .-> S[Error Handler and Reconciliation]
    S --> Q
```

### Main Workflow

The main workflow coordinates email retrieval, normalization,
AI analysis, business validation, processing ownership,
Gmail actions and operational reporting.

![Main workflow](screenshots/01-main-workflow.png)

### Controlled Demo Runner

A separate runner retrieves scoped demonstration messages,
validates identifiers and processes messages independently.

![Controlled runner](screenshots/02-controlled-runner.png)

The project includes eleven workflow templates covering the main
system, controlled execution, testing, resource setup,
processing ownership, error handling and recovery.

---

## Core Features

- AI-assisted email classification across seven categories.
- High, medium and low priority detection.
- Deterministic department assignment.
- Structured AI output validation.
- Full-message retrieval and HTML text normalization.
- Attachment detection and manual review routing.
- Editable Gmail reply drafts.
- Gmail classification and completion labels.
- Persistent duplicate prevention.
- Concurrent processing ownership protection.
- Google Sheets operational register.
- Partial-failure recovery and saved-draft reconciliation.
- Manual test isolation from live external actions.
- Spreadsheet formula-injection protection.

---

## Live Demonstration

### 1. Successful Email Processing

A fictional customer inquiry was retrieved, classified,
validated and processed through the controlled live workflow.

![Successful execution](screenshots/03-successful-execution.png)

### 2. AI Classification

The system identifies the email category, priority,
responsible department, summary and response eligibility.

Independent business rules validate the result before
permitting external actions.

![AI classification](screenshots/04-ai-classification.png)

### 3. Gmail Organization

Eligible messages receive appropriate classification
and completion labels.

![Gmail labels](screenshots/05-gmail-labels.png)

### 4. Human-Controlled Response Preparation

The system prepares an editable reply using the validated
original sender and conservative acknowledgment templates.

It does not invent service prices, delivery commitments
or unsupported business policies.

![Generated draft](screenshots/06-generated-draft.png)

The employee reviews, edits and manually sends the reply.

### 5. Operational Register

Processing results are recorded in Google Sheets,
providing centralized operational visibility.

![Email register](screenshots/07-email-register.png)

### 6. Business Summary

The summary provides visibility into email categories,
priority distribution, prepared drafts and manual review cases.

![Summary dashboard](screenshots/08-summary-dashboard.png)

---

## Reliability and Error Recovery

### Duplicate Prevention

Previously completed Gmail message IDs are recognized
and skipped rather than processed repeatedly.

A controlled replay checked two previously processed
messages. Both were skipped, and no additional drafts
were created.

![Duplicate prevention](screenshots/09-duplicate-prevention.png)

### Real Integration Failure Recovery

During controlled testing, Google Sheets returned
HTTP 503 Service Unavailable after Gmail draft creation.

The system retained the saved draft identifier and
processing checkpoint.

Recovery reused the existing Gmail draft and completed
the missing register operation without creating a
replacement draft.

![Error recovery](screenshots/10-error-recovery.png)

The recovered message was verified to have exactly one
register row and the original draft.

### Processing Ownership

A persistent conditional-update mutex protects the system
against overlapping processing attempts.

Controlled concurrency testing verified one processing owner
and one busy contender for the same message.

This is verified instance behavior, not a universal
exactly-once processing guarantee.

---

## Email Classification

| Category | Responsible Department |
|---|---|
| Sales | Sales |
| Customer support | Customer Support |
| Finance | Finance |
| Complaint | Management |
| Partnership | Partnerships |
| General | Administration |
| Spam | None |

Urgency, suspicious content, incomplete information
and sensitive financial requests are evaluated separately.

Manual review rules can override ordinary draft eligibility.

---

## Security Design

- OAuth authentication for Google integrations.
- No customer passwords required.
- No credentials or API keys included in public exports.
- Incoming email content treated as untrusted data.
- Independent validation of AI-generated results.
- Suspicious messages routed to human review.
- No automatic sending, forwarding or deleting emails.
- No automatic attachment downloading.
- Spreadsheet formula-injection safeguards.
- Dedicated fictional demonstration accounts.
- Local-only n8n development environment.
- Persistent checkpoints for controlled recovery.

These safeguards reduce specific operational risks but
do not establish complete protection against every
possible attack or failure.

---

## Testing and Evaluation

### Original Fictional Evaluation

| Metric | Result |
|---|---:|
| Test emails | 35 |
| Correct categories | 34/35 (97.1%) |
| Correct priorities | 35/35 (100%) |
| Valid structured outputs | 35/35 |

### Separate Live Evaluation

| Evaluation | Result |
|---|---:|
| Initial live category classification | 8/10 |
| Initial live priority classification | 10/10 |
| Affected-case retesting | 2/2 |
| Additional finance and partnership cases | 3/3 |

Original failures are retained in the test evidence.
Later improvements do not change the original scores.

The datasets are small, fictional and deliberately constructed.
They do not establish production classification accuracy.

### Local Automated Tests

```bash
node tests/core.test.js
node tests/runtime-guards.test.js
node tests/replay-existing-evaluation.js
node tests/audit-exports.js --check-only
node tests/verify-release.js --check-only
```

See the [test results](docs/test-results.md) and
[runtime acceptance report](docs/runtime-acceptance-report.md)
for the complete evidence and test boundaries.

---

## Performance and Operating Cost

A previously measured cohort of twelve successful
live processing executions produced:

| Metric | Observed Result |
|---|---:|
| Mean processing duration | 11.117 seconds |
| Median processing duration | 10.706 seconds |
| Observed P95 | 13.787 seconds |

Estimated AI model cost from the measured live token cohort:
approximately **$0.189 per 1,000 similarly sized model calls**.

Actual costs depend on message length, model availability,
retries, provider pricing and infrastructure.

No real employee time savings or customer financial
outcomes were measured.

[Detailed performance and cost documentation](docs/performance-and-cost.md)

---

## Technology Stack

| Technology | Purpose |
|---|---|
| n8n | Workflow orchestration |
| OpenAI GPT-4o mini | Email intelligence |
| Gmail API | Email retrieval, labels and drafts |
| Google Sheets API | Operational reporting |
| n8n Data Tables | Persistent processing state |
| JavaScript | Validation and business rules |
| Docker | Local development environment |
| Node.js | Automated testing |
| Git and GitHub | Version control and portfolio |

GPT-4o mini was functional during the recorded tests.
Its deprecation and future migration requirements
are documented.

---

## Repository Structure

```text
ai-email-management-system/
├── docs/
├── evidence/
├── patches/
├── sample-data/
├── screenshots/
├── src/
├── tests/
├── workflows/
│   └── supporting-workflows/
├── CHANGELOG.md
├── LICENSE
├── PROJECT_STATUS.md
└── README.md
```

---

## Installation and Reproduction

1. Set up a compatible self-hosted n8n environment.
2. Review the setup and security documentation.
3. Import the sanitized workflow templates.
4. Configure dedicated OpenAI and Google OAuth credentials.
5. Remap workflow, Data Table and spreadsheet references.
6. Configure caller restrictions and demonstration resources.
7. Run isolated tests before controlled live processing.

All exported workflows are inactive portable templates.

Fresh-instance import and execution have not been
fully round-trip tested.

See the [complete setup guide](docs/setup-guide.md).

---

## Documentation

- [Business requirements](docs/business-requirements.md)
- [System architecture](docs/architecture.md)
- [Setup guide](docs/setup-guide.md)
- [Security design](docs/security.md)
- [Testing and results](docs/test-results.md)
- [Runtime acceptance report](docs/runtime-acceptance-report.md)
- [Performance and cost](docs/performance-and-cost.md)
- [Troubleshooting](docs/troubleshooting.md)
- [Known limitations](docs/limitations.md)
- [Release notes](docs/release-notes.md)

---

## Known Limitations

- Recurring Gmail trigger delivery remains untested and disabled.
- Real provider outages beyond the observed HTTP 503 remain untested.
- OAuth expiry and revocation recovery remain untested.
- Ambiguous draft-creation response loss requires manual reconciliation.
- The processing mutex has no automatic expiration.
- Production-scale and multi-instance concurrency remain unverified.
- Effective execution-data retention remains unverified.
- Fresh-instance deployment requires additional validation.

This project demonstrates controlled functional integration
and reliability engineering. It is not production qualification.

---

## Demonstration Video

Demonstration recording pending.

[Demonstration script](docs/demo-script.md)

---

## About the Project

Developed as the first project in a ten-project portfolio
focused on practical business systems, AI automation,
application integration and operational reliability.

AI-assisted engineering tools supported implementation,
debugging, testing and documentation.

**Author:** Uditha Suranjith

**Professional focus:** Business Systems Specialist

[GitHub Profile](https://github.com/udithasuranjith04)

---

## License

MIT License — Copyright (c) 2026 Uditha Suranjith.

See [LICENSE](LICENSE) and
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Third-party software and services retain their respective terms.
