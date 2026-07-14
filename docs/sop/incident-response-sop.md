# Incident-Response SOP

## Severity Levels
- **Sev 1 — Lead capture down** (form or call-tracking failing, no leads
  recorded): respond immediately, notify client within 2 hours.
- **Sev 2 — Notification failure** (leads captured but contractor not
  notified): respond within 4 hours.
- **Sev 3 — Reporting/dashboard issue** (data visible but metrics wrong):
  respond within 1 business day.

## Response Steps
1. Confirm the issue (reproduce via `/request-service` test submission or
   check `/dashboard`).
2. Check integration mock-mode status at `/admin` — a "MOCK MODE" flag
   flipping unexpectedly to live (or vice versa) is a common root cause if
   env vars changed.
3. Check hosting platform status (Netlify) and Firebase status page for
   outages.
4. Apply the fix, verify with a real test lead end-to-end.
5. Notify the client of the issue, root cause, and resolution.
6. Log the incident and any lasting process change in `PROJECT_STATUS.md`.

## Automation Failure Alerts
Per `lib/automation/workflows.ts:automation-failure-alerts`, this workflow
itself is designed but not wired (no alerting service selected yet — see
Blocked Tasks in `PROJECT_STATUS.md`). Until it's wired, incident detection
relies on client reports and periodic manual checks of the `/admin` page and
server logs.
