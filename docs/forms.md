# Forms and CRM hand-off

Three forms (`get-started`, `demo`, `contact`) share `src/components/LeadForm.astro` and `src/scripts/lead-form.ts`.

Set `PUBLIC_FORM_ENDPOINT` at build time to an HTTPS address that accepts a JSON `POST`. Until it is set, the forms validate and then tell the visitor that nothing was sent.

```json
{
  "schemaVersion": 1,
  "form": "demo",
  "contact": { "firstName": "", "lastName": "", "email": "", "phone": "", "company": "" },
  "details": { "services": ["credit-repair", "business-funding", "other"], "teamSize": "2-5", "preferredTime": "morning", "topic": "", "message": "" },
  "consent": { "contact": true, "at": "2027-01-01T12:00:00.000Z" },
  "source": { "page": "/demo/", "referrer": "", "utm": { "utm_source": "" } }
}
```

Empty optional fields are left out. Any 2xx response shows the thank-you message. Anything else shows an error and keeps what the visitor typed.

The endpoint must:

- allow the site's origin (CORS), including the `OPTIONS` preflight
- repeat the validation, because browser checks can be bypassed
- limit request rate; the form's hidden honeypot field stops only simple bots
- keep credentials on the server: anything named `PUBLIC_` is visible to visitors

Do not add fields for Social Security numbers, account numbers or credit reports.
