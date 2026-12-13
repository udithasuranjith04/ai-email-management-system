# LinkedIn portfolio case study — draft, not published

**Project 01: Intelligent Email Management**

For the first project in my Business Systems Specialist portfolio, I built an email-operations demonstration for fictional Northstar Business Services.

The problem: routine inquiries, support issues and unwanted mail compete for employee attention. The workflow uses local n8n, Gmail, Google Sheets and the existing GPT-4o mini integration to classify demo messages, flag urgency, prepare editable drafts and maintain a register.

The useful engineering lessons were in the boundaries: validating AI output, deriving recipients from original messages, keeping spreadsheet input literal, preventing overlapping processing, and recovering when a draft succeeds but logging fails. An employee still reviews, edits and manually sends every reply.

Results are documented as separate cohorts:
- Original 35-case fictional evaluation: 34/35 categories and 35/35 priorities.
- Initial live 10-message cohort: 8/10 categories and 10/10 priorities.
- After correcting the affected logic/prompt, a fresh two-case regression passed 2/2.
- The final controlled snapshot contains 13 registered messages, nine drafts and three manual-review records.

The original errors remain in the evidence. They were not turned into successes by changing expectations. I also tested overlapping same-message execution and recovery using an existing saved draft.

This is a verified controlled portfolio demonstration, not a client engagement or a production-readiness claim. Recurring processing remains inactive, and there is no automatic email-sending operation.

Repository: [insert verified GitHub URL after approval]
Demonstration video: [insert only after recording]

#BusinessSystems #n8n #WorkflowAutomation #ProcessImprovement

## Short alternative

Project 01 in my Business Systems Specialist portfolio is a fictional email-operations demonstration using n8n, Gmail, Google Sheets and GPT-4o mini.

The original evaluation produced 34/35 category matches. The initial live cohort produced 8/10; those failures remain documented, with affected cases improved and retested separately. Controlled tests also verified draft/register actions, overlap protection and saved-draft recovery.

Employees review and manually send replies. Recurring processing remains inactive. This demonstrates tested engineering choices, not production client results.

[Approved repository URL] · [Recorded video URL]

## Cover-image design brief

Canvas: 1200 × 627 px landscape, with a 64 px safe margin. Use a deep navy background (#122B45), teal accent (#147D92) and off-white text (#F7F8FA); simple sans-serif typography and generous spacing.

Main title: “Intelligent Email Management”
Eyebrow: “Project 01 · Business Systems Specialist”
Visual: a clean left-to-right flow, “Gmail → n8n + validated AI → Draft + Register”.
Footer: “Fictional portfolio demonstration · Human review required”.

Use a restrained diagram, not crowded node screenshots. Omit account identity, credential details, unsupported savings/accuracy badges and implied vendor endorsement. Design brief only: no cover image has been generated.

## Latest runtime acceptance update

Publication remains on hold pending verification/recovery of real Sheets HTTP 503 execution SHEETS-INCIDENT. A saved draft/checkpoint was observed; current Google state and recovery have not been verified. Missing-ID invocations INPUT-INCIDENT-A/INPUT-INCIDENT-B and runner stop-on-child-error are separate issues. Narrow candidates in patches/final-acceptance/operations.json are NOT DEPLOYED; 19 local guard/reporting tests pass. Existing workflow exports are unchanged baseline artifacts. See runtime-acceptance-report.md. Do not claim latest successful E2E, new graph validation or recovery until actual authenticated tests resume.
