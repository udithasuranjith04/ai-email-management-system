
# Project Screenshots

## Intelligent Email Management System

**Portfolio Project 01/10 | Business Systems Specialist**

This directory contains ten actual screenshots captured from
the implemented n8n email management system, controlled live
executions, Gmail integration and Google Sheets register.

All screenshots relate to Northstar Business Services,
a fictional demonstration company.

The images demonstrate actual system behavior rather than
generated mockups or hypothetical results.

---

## Screenshot Index

| No. | Screenshot | Description |
|---|---|---|
| 01 | [Main Workflow](01-main-workflow.png) | Complete 44-node email management workflow |
| 02 | [Controlled Demo Runner](02-controlled-runner.png) | Six-node controlled message processing workflow |
| 03 | [Successful Execution](03-successful-execution.png) | Successful controlled live processing path |
| 04 | [AI Classification](04-ai-classification.png) | Validated email classification and business routing |
| 05 | [Gmail Labels](05-gmail-labels.png) | Actual classification and completion labels |
| 06 | [Generated Draft](06-generated-draft.png) | Editable reply prepared for human approval |
| 07 | [Email Register](07-email-register.png) | Centralized Google Sheets processing records |
| 08 | [Summary Dashboard](08-summary-dashboard.png) | Actual demonstration metrics |
| 09 | [Duplicate Prevention](09-duplicate-prevention.png) | Previously processed messages safely skipped |
| 10 | [Error Recovery](10-error-recovery.png) | Successful reconciliation without duplicate drafts |

---

## 01. Main Workflow

![Main workflow](01-main-workflow.png)

The main workflow integrates email retrieval, input validation,
AI analysis, deterministic business rules, persistent processing
state, Gmail actions and Google Sheets reporting.

The recurring Gmail trigger remains disabled.

## 02. Controlled Demo Runner

![Controlled demo runner](02-controlled-runner.png)

The controlled runner retrieves scoped demonstration emails,
validates message identifiers, invokes the main workflow and
summarizes individual processing outcomes.

This allows controlled live testing without enabling
continuous mailbox monitoring.

## 03. Successful Execution

![Successful execution](03-successful-execution.png)

The highlighted execution path demonstrates successful
controlled processing through the main workflow, including
Gmail retrieval, AI analysis, draft preparation and
Google Sheets registration.

## 04. AI Classification

![AI classification](04-ai-classification.png)

The validated result for a fictional business inquiry includes:

| Field | Result |
|---|---|
| Analysis valid | True |
| Category | Sales |
| Priority | Medium |
| Department | Sales |
| Requires reply | True |
| Manual review required | False |
| Draft eligible | True |
| Live actions allowed | True |

Independent business validation determines which external
actions are permitted.

## 05. Gmail Classification Labels

![Gmail labels](05-gmail-labels.png)

The original demonstration email received the following labels:

- P01/Sales
- P01/Draft-Created
- P01/Processed

These labels provide operational visibility without deleting,
archiving or automatically responding to the message.

## 06. Generated Gmail Draft

![Generated draft](06-generated-draft.png)

The system prepared an editable acknowledgment requesting
additional information about the customer's requirements.

The response contains no invented pricing, delivery promises
or unsupported business commitments.

A human employee remains responsible for reviewing,
editing and sending the response.

## 07. Google Sheets Email Register

![Email register](07-email-register.png)

The register provides centralized visibility into processed
emails, classifications, priorities, responsible departments,
summaries and processing outcomes.

Priority and review-related formatting help distinguish
records requiring attention.

Persistent message identifiers and keyed register operations
support duplicate prevention and reconciliation.

## 08. Summary Dashboard

![Summary dashboard](08-summary-dashboard.png)

### Verified Demonstration Metrics

| Metric | Count |
|---|---:|
| Business emails processed | 20 |
| Gmail drafts created | 15 |
| Manual review cases | 4 |
| Failed records in final register | 0 |

### Email Categories

| Category | Count |
|---|---:|
| Sales | 8 |
| Customer support | 4 |
| Finance | 2 |
| Complaint | 1 |
| Partnership | 1 |
| General | 2 |
| Spam | 2 |
| Total | 20 |

### Priority Distribution

| Priority | Count |
|---|---:|
| High | 5 |
| Medium | 11 |
| Low | 4 |
| Total | 20 |

The business summary excludes two separate spreadsheet
security-test records.

Zero failed records describes the final register state
after recovery. It does not mean that no failures occurred
during development or testing.

These are fictional demonstration results, not actual
customer performance metrics.

## 09. Duplicate Prevention

![Duplicate prevention](09-duplicate-prevention.png)

A controlled replay checked two previously processed
Gmail messages.

Both messages were skipped without creating additional
drafts or requiring reconciliation.

| Verification | Result |
|---|---|
| Messages checked | 2 |
| Previously processed messages skipped | 2 |
| Additional drafts created | 0 |
| Reconciliation required | False |

Separate register verification confirmed that the messages
retained their single corresponding records.

## 10. Error Recovery

![Error recovery](10-error-recovery.png)

During controlled live testing, Google Sheets returned
HTTP 503 Service Unavailable after a Gmail draft had
already been created.

The recovery workflow reused the existing saved draft
and completed the missing register operation.

| Verification | Result |
|---|---|
| Processing status | Reconciled |
| Additional drafts created | 0 |
| Processing mutex released | True |

Subsequent verification confirmed the original draft
and exactly one corresponding register row.

This demonstrates controlled partial-failure recovery,
not a universal exactly-once processing guarantee.

---

## Evidence and Privacy

All ten screenshots have been captured from the actual
demonstration environment.

Before public publication, screenshot copies must be reviewed
and sanitized to remove any visible:

- Personal email addresses and account identities.
- Personal profile pictures.
- Gmail message and thread identifiers.
- Gmail draft identifiers.
- Internal workflow and execution identifiers.
- Spreadsheet resource identifiers.
- Credentials, tokens and private configuration.
- Unrelated mailbox or business information.

Privacy redactions must not change classification results,
processing outcomes, test metrics or other technical evidence.

Original unredacted screenshots should remain private
and must not be included in public Git history.

---

## Verification Scope

These screenshots support the completed controlled portfolio
acceptance of the Intelligent Email Management System.

The project passed:

- 51 deterministic core tests.
- 19 runtime guard and reporting tests.
- 11 workflow graph validations.
- 20 acceptance scenarios within their documented scope.

The acceptance scenarios include historical, simulated
and newly executed controlled live tests.

Recurring Gmail delivery and several production-level
failure scenarios remain untested.

For additional information, see:

- [Main Project README](../README.md)
- [System Architecture](../docs/architecture.md)
- [Test Results](../docs/test-results.md)
- [Runtime Acceptance Report](../docs/runtime-acceptance-report.md)
- [Security Documentation](../docs/security.md)
- [Known Limitations](../docs/limitations.md)

---

**Author:** Uditha Suranjith

**Project:** Intelligent Email Management System

**Portfolio:** Business Systems Specialist — Project 01/10
