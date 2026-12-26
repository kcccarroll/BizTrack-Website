# Forms and CRM hand-off

There are two:

- **Enrollment** (`/get-started/`): `src/pages/get-started.astro` and `src/scripts/enroll.ts`. Six steps. `?plan=scale` and `?service=both` preselect answers; the pricing page uses the first.
- **Contact** (`/contact/`): `src/components/LeadForm.astro` and `src/scripts/lead-form.ts`.

Set `PUBLIC_FORM_ENDPOINT` at build time to an HTTPS address that accepts a JSON `POST`. Until it is set, both forms validate and then tell the visitor that nothing was sent.

```json
{
  "schemaVersion": 1,
  "form": "enrollment",
  "contact": { "firstName": "", "lastName": "", "email": "", "phone": "", "company": "" },
  "details": { "state": "Texas", "stage": "Open 1 to 3 years", "website": "", "services": ["credit-repair", "business-funding"], "teamSize": "2 to 5", "activeClients": "51 to 200", "currentSoftware": "", "needs": ["Moving my clients over"], "plan": "scale" },
  "consent": { "contact": true, "at": "2027-01-01T12:00:00.000Z", "terms": { "agreed": true, "at": "2027-01-01T11:59:00.000Z", "wording": "exact words shown" }, "texts": { "agreed": false } },
  "source": { "page": "/get-started/", "referrer": "", "utm": { "utm_source": "" } }
}
```

The contact form sends `"form": "contact"` with `topic` and `message` in `details`.

Enrollment collects no password and no payment details. Those belong in the application and with the payment processor, not on this site.

Empty optional fields are left out. Any 2xx response shows the thank-you message. Anything else shows an error and keeps what the visitor typed.

The endpoint must:

- allow the site's origin (CORS), including the `OPTIONS` preflight
- repeat the validation, because browser checks can be bypassed
- limit request rate; the form's hidden honeypot field stops only simple bots
- keep credentials on the server: anything named `PUBLIC_` is visible to visitors

Do not add fields for Social Security numbers, account numbers or credit reports.
