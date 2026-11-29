# Phase 4C — Lead Capture & Management

## Current state (pre-launch)
- Enquiry forms are rendered from the static site generator.
- Form delivery is configured through `site.formEndpoint` or email fallback.
- The live configuration currently has no confirmed form endpoint.
- With email fallback, the site opens the visitor's email application; the visitor must press Send. The website does not store the enquiry.
- Analytics correctly distinguish `form_email_open` from `form_submit` / `form_delivery_success`; a mail-app opening is not a confirmed lead.
- The site has a honeypot field and client-side validation, but these are not substitutes for server-side spam controls.

## Required customer journey
1. Visitor completes a quote, contact, portfolio-review or product enquiry form.
2. Site validates fields and prevents duplicate submission while processing.
3. Data is sent to a configured, HTTPS form endpoint.
4. Endpoint confirms successful receipt (HTTP success and provider response).
5. Website shows a clear success state only after receipt is confirmed.
6. Chestnut receives a notification and/or lead is created in a CRM.
7. Lead includes source page, form type, submission time, campaign attribution where available, and customer-provided details.
8. A failure state provides direct contact alternatives without falsely claiming receipt.

## Minimum lead record
- Contact name
- Email and/or telephone
- Enquiry type / insurance class
- Customer message and relevant form answers
- Form name
- Source page URL/path
- UTM campaign/source/medium (when present)
- Submitted timestamp
- Consent status and consent-notice version (where implemented)

## Privacy and security requirements
- Do not send form values, phone numbers, emails, messages, or other personal data to analytics.
- Use HTTPS and a reputable processor with documented retention, access control and deletion options.
- Avoid collecting policy schedules, IDs, medical information or sensitive documents through a generic public form until secure document intake is available.
- Validate and sanitize on the server, apply rate limiting, spam controls, and appropriate notification routing.
- Use clear privacy notice language describing the recipient/processor, purpose, retention and contact rights.
- Never show a success message unless the endpoint confirms delivery/record creation.

## Integration decision
A provider must be selected and configured before the endpoint can be live. The integration should remain provider-neutral until the account, destination inbox/CRM, data-processing terms, and endpoint credentials are confirmed. Do not commit secrets or credentials to the repository.

## Acceptance tests
- Valid submission produces a confirmed success state only after endpoint success.
- Endpoint error, timeout, or offline state produces an honest failure state and direct contact options.
- Repeated click while submitting does not create duplicate requests.
- Validation errors are accessible and focus is moved to the relevant field/status.
- Mailto fallback explicitly states that nothing is sent until the visitor presses Send in their email app.
- Analytics records funnel events but never customer-entered values.
- Test mobile, desktop, keyboard, and screen-reader status feedback.
