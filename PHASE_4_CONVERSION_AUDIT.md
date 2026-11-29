# Phase 4 — Commercial & Conversion Optimization

## 4A — Customer journey and conversion audit

### Current conversion paths
- **Quote request:** `/get-a-quote/`; visitors complete a form, which currently opens their configured email app with the enquiry prefilled.
- **Contact enquiry:** `/contact-us/`; same email-app fallback.
- **Insurance portfolio review:** dedicated landing page with conversion CTA.
- **Consultation:** Calendly link is configured in site settings.
- **Direct contact:** telephone, WhatsApp and email links are available.
- **Mobile:** sticky quote/contact actions are provided.

### Key findings
1. **Form delivery is not server-side yet.** `formEndpoint` is blank. The current form fallback launches the visitor's email application; Chestnut does not receive or store the enquiry through the website itself. This is clearly communicated in the UI.
2. **Analytics is not active.** The GA4 measurement ID is blank. Conversion instrumentation is implemented but cannot report to GA4 until a real measurement ID is configured.
3. **Tracking previously treated mailto fallback as a form submission.** Updated tracking now distinguishes a submission attempt, validation error, opening the visitor's email app, server-endpoint success, and unavailable delivery. Opening the email app is not counted as a confirmed enquiry delivery.
4. **No personal form-field values are sent to analytics.** Tracking uses form name, page location, CTA labels/destinations, and invalid field identifiers only.
5. **Primary CTA pathways are available on desktop and mobile.** Quote, consultation/contact, insurance review, phone, WhatsApp and email interactions are categorized.
6. **Form consent and privacy notice are present.** Enquiry forms require consent before submission and link to the privacy notice.

## 4B — Funnel instrumentation implemented
- `form_start` — first form engagement, once per form/page view.
- `form_submit_attempt` — user attempts submission.
- `form_validation_error` — validation failure, including form and field identifier (no field value).
- `form_email_open` — fallback opens email app; not a confirmed submission.
- `form_submit` and `form_delivery_success` — endpoint delivery succeeds.
- `form_delivery_unavailable` — form is not connected to a delivery route.
- `quote_cta_click` — quote CTA click, including page location.
- `cta_click` — categorized quote, consultation/contact and portfolio-review CTAs.
- `phone_click`, `whatsapp_click`, `email_click` — direct contact intent.

## Recommended remaining Phase 4 work
- Configure and verify GA4 with a real measurement ID.
- Select and configure a reliable server-side form destination (or CRM integration) before production launch.
- Add a tested thank-you/success state only after the form is genuinely delivered.
- Review product-page CTAs for product-specific quote context and ensure each pathway is tested.
- Consider lead attribution and CRM workflow after the website enquiry delivery is reliable.

## Regression protection
Browser regression tests verify form-start, validation-error, submission-attempt, email-app-open and insurance-review CTA tracking. Tests also assert that mailto fallback is not represented as confirmed submission.
