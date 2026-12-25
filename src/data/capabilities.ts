/**
 * Capability registry: the single source for what the site says exists.
 *
 * Status meanings
 *   operational     live for customers today
 *   in-development  being built now
 *   planned         on the roadmap, not started or not committed
 *   partner         planned, and depends on a third-party integration or approval
 *
 * Nothing is marked operational or in-development yet. Change a status here and every page follows.
 */
export type Status = 'operational' | 'in-development' | 'planned' | 'partner';
export type Side = 'credit' | 'funding' | 'shared';
export type Capability = { name: string; status: Status };
export type Group = { id: string; title: string; side: Side; items: Capability[] };

export const statusLabel: Record<Status, string> = {
  operational: 'Available',
  'in-development': 'In development',
  planned: 'Planned',
  partner: 'Planned, needs a partner',
};

/** "~" marks a capability that depends on a third party. */
const g = (id: string, side: Side, title: string, list: string): Group => ({
  id, side, title,
  items: list.split('|').map((s) => {
    const name = s.trim();
    return name.startsWith('~') ? { name: name.slice(1).trim(), status: 'partner' } : { name, status: 'planned' };
  }),
});

export const groups: Group[] = [
  g('leads', 'shared', 'Lead management', 'Central lead database|Custom pipelines|Lead scoring and qualification|Automatic assignment|Source attribution|Lead-to-client conversion|Nurture campaigns|~Appointment scheduling with calendar sync|Booking links for your website|Conversion tracking'),
  g('clients', 'shared', 'Client management', 'Detailed client profiles|Onboarding workflows|Lifecycle stages|Custom fields, tags and statuses|Notes, tasks and reminders|Activity history|Internal comments|Global search and saved filters|Required document checklist|Your own names for stages and statuses|Historical data import'),
  g('unified', 'shared', 'Unified client record', 'One record per client|Multiple service enrollments|Separate workflow per service|Shared documents with consent controls|Cross-service referrals|Readiness assessments|Configurable eligibility milestones|Combined and per-service reporting'),
  g('reports', 'credit', 'Credit report management', '~Credit monitoring provider connections|~Three-bureau report import|Manual report upload|Report storage and history|Side-by-side bureau comparison|Comparison between report dates|Account classification|Utilization analysis|Score history across scoring models|Flagging of possible inaccuracies|Verified change tracking|Initial analysis report|~Score history backfill|Progress reports'),
  g('disputes', 'credit', 'Dispute management', 'Bureau dispute workflows|Creditor and furnisher disputes|Custom reasons and instructions|Round management|Response tracking|Evidence management|Bulk processing|Metro 2 field analysis|Letter template library|Creditor and furnisher directory|Report excerpts in letters|Security freeze letters|Document generation|Review and approval steps|Investigation timelines|Follow-up reminders|Dispute analytics'),
  g('mailing', 'credit', 'Printing and mailing', '~In-app print and mail|~Standard and certified mail|~Delivery and tracking updates|~Faxing|~Address verification|Automatic ID enclosures|Mailing budget and permissions|Bulk letter generation|Envelope generation|Mailing history|Document archive|Mailing cost tracking|Follow-up reminders'),
  g('applications', 'funding', 'Funding applications', 'Digital applications|Custom application forms|Owner and entity profiles|Ownership information|Business financials|Requested amount and purpose|Secure document collection|Completeness tracking|Missing-document reminders|Several applications per business|Several businesses per client'),
  g('programs', 'funding', 'Funding program workflows', 'Business lines of credit|Term loans|SBA financing|Equipment financing|Revenue-based financing|Invoice factoring|Asset-based financing|Commercial financing|Business credit cards|Startup financing|Your own program types'),
  g('deals', 'funding', 'Deal management', 'Board and table views|Custom stages|Ownership and assignment|Activity timeline|Submission tracking|Several submissions per deal|Offer entry and comparison|Approval and decline tracking|Funding completion|Renewal tracking|Commission tracking|Deal-level messages'),
  g('providers', 'funding', 'Funding provider management', 'Your own provider database|Program eligibility criteria|Submission requirements|Program guidelines|Submission history|Provider performance|Criteria-based program matching|~Provider integrations'),
  g('comms', 'shared', 'Communications', '~Two-way text messaging|~Gmail and Microsoft Outlook connection|~Calling and call history|Secure portal messages|Team messages|Shared inboxes|Message templates|Conversation summaries|Consent and opt-out records'),
  g('portal-credit', 'credit', 'Credit repair portal', 'Report and score history view|Dispute status|Progress tracking|Document upload|Agreements and disclosures|Electronic signatures|Secure messages|Billing and payments|Educational resources|Notifications|Mobile-friendly interface'),
  g('portal-funding', 'funding', 'Funding applicant portal', 'Application status|Outstanding document list|Secure upload|Electronic signatures|Offer visibility|Secure messages|Notifications|Application history|Renewal opportunities'),
  g('affiliates', 'shared', 'Affiliates and referrals', 'Partner enrollment|Tracking links|Referral attribution|Partner dashboard|Branded partner portal|Lead submission|Referral status|Custom commission structures|Payout reports|Partner performance|Partner messages'),
  g('billing', 'shared', 'Billing and revenue', 'Invoicing|~Card and ACH payments|Configurable billing rules|Recurring and scheduled invoices|Automatic retry for failed cards|Payment history|Failed payment notices|Refund and chargeback records|Funding commissions|Affiliate commissions|Employee commissions|Financial reports|~Accounting integrations'),
  g('analytics', 'shared', 'Analytics and reporting', 'Executive dashboard|Revenue by service|Active clients and enrollments|Retention|Lead conversion|Dispute outcomes|Application volume|Approval and funded volume|Average deal size|Commission revenue|Employee performance|Affiliate performance|Pipeline forecast|Custom reports|Exports'),
  g('brand', 'shared', 'White label', 'Logo and colors|Custom domains|Branded client portals|Branded partner portal|Branded email templates|Branded documents|Branded forms|~Branded mobile apps'),
  g('team', 'shared', 'Team management', 'Multiple employees|Roles and granular permissions|Locations and departments|Limited access for outside contractors|Assignment rules|Workload view|Activity tracking|Employee performance'),
  g('security', 'shared', 'Security and administration', 'Separate data per company|Role-based access|Multi-factor authentication|Encryption in transit and at rest|Secure document storage|Audit logs|Session management|Retention controls|Data export|Backup and recovery|API access controls'),
  g('forms', 'shared', 'Forms and signatures', 'Custom form builder|Website embeds|Conditional questions|File uploads|Consent capture|Electronic signatures|Signing certificates|~Online notarization|Agreement templates|Direct-to-record mapping'),
  g('ai', 'shared', 'Assistant and AI', 'Business assistant|Credit report analysis|Dispute letter drafts|Funding qualification support|Program suggestions|Lead follow-up drafts|Task suggestions|Conversation summaries|Document classification|Document completeness checks|Client update drafts|Workflow recommendations|Performance insights|Plain-language reporting|Cross-service opportunity prompts|AI marketing suite'),
  g('automation', 'shared', 'Workflow automation', 'Visual builder|Event triggers|Conditional logic|Scheduled actions|Multi-step campaigns|Email actions|~Text message actions|Task creation|Employee assignment|Status updates|Internal notifications|Webhooks|API actions|~Connectors for other automation tools|Template library|Run history|Error handling and alerts'),
];

export const group = (id: string) => {
  const found = groups.find((x) => x.id === id);
  if (!found) throw new Error(`Unknown capability group: ${id}`);
  return found;
};
