# Credential-Management SOP

- All credentials live in environment variables only — never in source code
  or committed files (see `.gitignore` excluding `.env*`).
- `.env.example` documents every variable needed; `.env.local` (untracked)
  holds real values in development, and the hosting platform's environment
  variable manager holds them in production.
- Firebase service account JSON is treated as a secret: stored only in
  `FIREBASE_SERVICE_ACCOUNT_JSON`, never committed, never logged in full.
- Each integration has a `*_MOCK_MODE` flag (see `.env.example`) so
  credentials can be added and tested incrementally without breaking the
  running system.
- Client-owned accounts (Google Ads, GA4, Google Business Profile) are
  granted to AI Knights via account-level user access, not shared logins —
  AI Knights should never hold the client's primary account password.
- On offboarding, all AI Knights access is revoked per
  `docs/sop/client-offboarding-sop.md`.
