# Contact Lead Production Setup

The Contact page accepts a request only after all three production operations succeed: Cloudflare Turnstile verification, a Supabase database insert, and a Resend email notification to `LEAD_NOTIFICATION_TO`. If the Turnstile site key or required server configuration is missing, the page shows a call option instead of the form. `GET /api/contact` reports only `{ "available": true | false }` and does not expose secrets; availability does not guarantee third-party services are reachable.

## 1. Create the lead database

1. Create a Supabase project in the region closest to the website's Vercel deployment.
2. Run [database/contact_leads.sql](../database/contact_leads.sql) in the Supabase SQL Editor.
3. In Vercel, set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` from the project API settings. Keep the service role key server-only.
4. Review every lead in **Supabase Dashboard > Table Editor > contact_leads**.

## 2. Configure immediate email alerts

1. Verify a sending domain in Resend.
2. Set `RESEND_API_KEY`, `LEAD_NOTIFICATION_FROM`, and `LEAD_NOTIFICATION_TO` in Vercel. `LEAD_NOTIFICATION_TO` is `topnotch.acservices@gmail.com`.
3. The form returns a success response only after Resend accepts the notification. If email delivery cannot be submitted, it tells the customer to call directly.

## 3. Configure bot protection

1. Create a Cloudflare Turnstile widget for the production domain and set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` in Vercel.
2. Create an Upstash Redis database and set `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` in Vercel.
3. The API permits at most five requests per IP address per ten minutes, in addition to Turnstile and the honeypot.

## 4. Verify before merge

Deploy a preview with the Vercel environment variables configured. Check `GET /api/contact` reports `available: true` and that the form and Turnstile widget render. Submit one approved real test request, confirm the success message, confirm it appears in `contact_leads`, and confirm the notification reaches `topnotch.acservices@gmail.com`. Delete the test row after verification. If any of those steps fail, do not deploy to production.

## 5. Prepare Google Ads measurement

The `/book-service` route redirects visitors to the HVAC Manager online booking page, optionally with a selected service and city. The site does not load a Google Ads tag unless `NEXT_PUBLIC_GOOGLE_ADS_MEASUREMENT_APPROVED=true`, a valid `AW-` ID, and at least one conversion label are configured. Keep the approval flag false and do not set live IDs until the owner approves the measurement approach and an appropriate consent implementation is in place:

- `NEXT_PUBLIC_GOOGLE_ADS_ID`: Google Ads tag ID for this account (`AW-` followed by digits).
- `NEXT_PUBLIC_GOOGLE_ADS_PHONE_CLICK_LABEL`: label for a secondary phone-link click conversion. This records a tap on a `tel:` link, not an answered or qualified call.
- `NEXT_PUBLIC_GOOGLE_ADS_BOOKING_CLICK_LABEL`: label for a secondary booking-link click conversion. This measures intent to start scheduling, not a completed appointment.
- `NEXT_PUBLIC_GOOGLE_ADS_FORM_SUBMIT_LABEL`: label for a form conversion. It fires only when `/api/contact` returns `{ "ok": true }` after storage and notification. Honeypot submissions return `{ "ok": false }` and do not count.

Keep the ID and all three conversion labels unset, and leave the approval flag false, in Preview and Production until Top Notch approves a separate advertising-tracking consent approach and the Privacy Notice is reviewed. The service-request checkbox does not provide that tracking consent. After approval, create the corresponding conversion actions in Google Ads and verify that their labels belong to the same tag ID before setting these variables on a Vercel preview. Keep phone-link and booking-link clicks secondary to avoid treating them as booked customers. Confirm the site loads the tag, click a phone link without placing a call and a booking link without submitting an appointment, and check each conversion request in Tag Assistant. Test a form request only with an approved test lead, confirming the success message, Supabase row, email notification, and conversion request. Failed validation, Turnstile, storage, or notification must not emit a form conversion.

The website does not yet capture ad click IDs for offline qualification or booked-job imports into HVAC Manager. Add that integration separately after the lead-source mapping, consent requirements, and deduplication rules are agreed. Do not launch a Search campaign based on these website events alone. The click events attach only a fixed public page category (city pages are grouped), not a query string or customer-entered fields. Confirmed appointments and answered/qualified calls must be measured separately; never count clicks as booked jobs.
## SMS consent (December 11, 2026)

The service form includes a separate optional, unchecked service-text consent checkbox and links to the privacy policy and SMS terms. Phone or email remains available without SMS consent; email is required only when the preferred method is Email. The API rejects Text as a contact preference unless the separate SMS checkbox is checked. A customer message or contact preference alone is not consent.

The server generates a timestamped, versioned SMS consent record at the start of the existing `contact_leads.message` field and includes it in the office notification. It records affirmative or negative consent, the exact disclosure, and source; unverified customer text follows a clearly separate heading. This avoids a database schema migration. Earlier records without the new server-generated record must not be treated as SMS consent. The website does not initiate SMS itself. Before sending texts, staff must verify affirmative permission for that specific telephone number, and honor any later opt-out. The messaging integration must enforce those requirements and support STOP/HELP before enabling customer messaging.

Run `node --test tests/sms-consent.test.mjs` to check the audit record without sending notifications or accessing production customer data.
