export const integrations = [
  { name: 'Credit monitoring', does: 'Import three-bureau reports with the client’s permission.', needs: 'Provider approval and data agreement', side: 'credit' },
  { name: 'Print and mail', does: 'Send approved letters and receive tracking updates.', needs: 'Mail partner', side: 'credit' },
  { name: 'Funding providers', does: 'Send complete files and receive status or offers.', needs: 'Agreement with each provider', side: 'funding' },
  { name: 'Email', does: 'Send and receive through Gmail or Microsoft Outlook.', needs: 'Google and Microsoft app review', side: 'shared' },
  { name: 'Text messaging and calling', does: 'Two-way texts, call history and consent records.', needs: 'Telephony provider and sender registration', side: 'shared' },
  { name: 'Payments', does: 'Card and ACH payments under your billing rules.', needs: 'Payment processor that accepts your industry', side: 'shared' },
  { name: 'Accounting', does: 'Pass invoices, payments and commissions to your books.', needs: 'Accounting platform approval', side: 'shared' },
  { name: 'Calendars', does: 'Book consultations and send reminders.', needs: 'Google and Microsoft app review', side: 'shared' },
  { name: 'API and webhooks', does: 'Connect your own systems and automation tools.', needs: 'Our own development', side: 'shared' },
] as const;
