# Client-Offboarding SOP

1. Export all lead records for the client (Firestore export or CSV from the
   dashboard) and deliver to the client — lead data is their property per the SOW.
2. Revoke AI Knights access to client-owned accounts (Google Ads, GA4,
   Google Business Profile, domain/DNS).
3. Provide the client a copy of the website source (if contractually agreed)
   or arrange a transition period if they're taking over hosting.
4. Remove the client's notification recipients and any AI Knights-held
   credentials specific to them.
5. Send a final report covering the full engagement (see
   `docs/sales/monthly-review-template.md` format, extended to the full term).
6. If parting on good terms, initiate the referral-request process
   (`docs/sales/referral-request-process.md`) and offer a case study
   (with written permission).
7. Archive the client folder in Cowork (`AI Knights/Clients/<Client Name>/`)
   and mark the client inactive in `config/client.ts` (remove from the
   active registry, but keep `clients/<slug>/*.json` for records).
