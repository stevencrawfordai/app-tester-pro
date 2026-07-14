# Lead-Dispute SOP

1. Client flags a lead they believe is misclassified (marked qualified but
   should be invalid, or vice versa) within 5 business days of the lead's
   `createdAt` timestamp.
2. AI Knights reviews the lead record, including `problemDescription`,
   `zip`, `decisionMakerStatus`, and any notes, against
   `docs/business/lead-definitions.md`.
3. If the automated qualification was wrong, correct the lead's status in the
   dashboard and note the correction reason in `notes`.
4. If a systemic rule issue caused the misclassification (e.g., a spam
   keyword too broad), file it as a fix in `lib/lead-routing/qualify.ts` and
   note the change in `PROJECT_STATUS.md`.
5. If a future qualified-lead/appointment fee add-on is in effect, apply any
   agreed credit to the next invoice per `docs/business/lead-definitions.md`.
6. Log all disputes and resolutions for monthly review — repeated disputes
   on the same rule indicate a qualification-logic gap, not a one-off error.
