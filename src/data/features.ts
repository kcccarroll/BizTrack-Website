import type { Block, MockName } from './types';
import type { IconName } from '~/components/Icon.astro';

export type Feature = {
  slug: string; name: string; icon: IconName; summary: string;
  title: string; description: string;
  h1: string; intro: string; mock: MockName;
  blocks: Block[]; groups: string[]; related: string[];
};

export const features: Feature[] = [
  {
    slug: 'lead-management', name: 'Lead management', icon: 'leads', summary: 'Capture, score and assign leads for either service.',
    title: 'Lead Management for Credit Repair and Funding', description: 'Plan for one lead pipeline that captures, scores and assigns credit repair and business funding leads, with source tracking from first touch to client.',
    h1: 'Every lead in one place, whichever service they asked about', intro: 'Website forms, partner referrals and phone calls land in the same list. Your team sees what each person wants, where they came from and who should call them first.', mock: 'leads',
    blocks: [
      { type: 'split', h: 'A score your team can question', p: ['A number on its own does not help the person making the call. Each score is designed to show the facts behind it, so a rep can see that a lead owns a business, booked a call and asked about both services.', 'You choose which facts count and how much. Credit repair and funding can score differently.'], mock: 'forms', points: ['Set qualification rules for each service', 'Assign by location, service, language or workload', 'Alert a manager when a lead has waited too long'] },
      { type: 'duo', h: 'One intake, two pipelines', credit: ['From inquiry to signed agreement', 'Track consultation booked, report received, plan presented and agreement signed. When the lead enrolls, the record becomes a client with its history intact.'], funding: ['From inquiry to application', 'Track qualified, application sent and documents in. The deal opens with the business details the lead already gave you.'] },
      { type: 'steps', h: 'What happens to a new lead', steps: [['Captured', 'A form, partner link or manual entry creates the lead and records the source.'], ['Checked', 'The system looks for an existing client or business so you do not start a second record.'], ['Assigned', 'Rules send it to the right person and start the first follow-up.'], ['Converted', 'The lead becomes a client in one or both services.']] },
    ],
    groups: ['leads'], related: ['client-management', 'forms-and-e-signatures', 'affiliate-management'],
  },
  {
    slug: 'client-management', name: 'Client management', icon: 'client', summary: 'Profiles, tasks and history that follow the client.',
    title: 'Client Management CRM', description: 'Client profiles, tasks, notes and activity history in one record, planned for credit repair and business funding teams that share clients.',
    h1: 'Open one record and know where the client stands', intro: 'Contact details, businesses, services, documents, messages and open tasks belong together. Whoever picks up the phone can answer without asking a colleague.', mock: 'dashboard',
    blocks: [
      { type: 'steps', h: 'What each client record is designed to hold', steps: [['People and businesses', 'One person can own several businesses, and one business can have several owners.'], ['Services', 'Each enrollment has its own stage, owner and workflow.'], ['Documents', 'Files are stored once, with rules about which service may use them.'], ['History', 'Calls, texts, emails, notes and status changes in the order they happened.']] },
      { type: 'split', h: 'Work that finds its owner', p: ['Tasks come from people and from workflows. Both appear in the same queue, sorted by what is due, so nobody has to check three lists to plan a morning.', 'When a client moves to someone new, the open tasks and the context move too.'], mock: 'inbox', points: ['Custom fields, tags and statuses per service', 'Saved filters for lists you check every day', 'Search across clients, businesses, documents and notes'] },
      { type: 'note', h: 'Bringing your existing clients', p: ['Import planning covers contacts, notes, statuses, documents and report history. What can move depends on what your current system lets you export. The migration page explains how to prepare.'] },
    ],
    groups: ['clients', 'unified'], related: ['lead-management', 'communications-center', 'team-management'],
  },
  {
    slug: 'credit-report-management', name: 'Credit report management', icon: 'report', summary: 'Import, compare and track three-bureau reports.',
    title: 'Credit Report Management Software', description: 'Planned tools to import three-bureau credit reports, compare them side by side, flag possible inaccuracies and track verified changes over time.',
    h1: 'See what each bureau reports, and where they disagree', intro: 'Three reports on one account, line by line. The differences stand out, and your team decides with the client which ones are worth checking.', mock: 'reports',
    blocks: [
      { type: 'split', h: 'Flags are questions, not conclusions', p: ['The analysis is designed to point at things a person should look at: a balance that differs between bureaus, a missing payment date, an account listed twice.', 'Your team confirms the facts with the client before anything becomes a dispute. Accurate information stays as it is.'], mock: 'disputes', points: ['Compare bureaus for the same date', 'Compare the same bureau across dates', 'Record changes only once a new report confirms them'] },
      { type: 'steps', h: 'Getting reports in', intro: 'Automatic import depends on agreements with credit monitoring providers. None are in place yet, so manual upload is part of the plan from the beginning.', steps: [['Connect', 'The client links a supported monitoring account, once providers are approved.'], ['Upload', 'Your team or the client adds a report file by hand.'], ['Organize', 'Accounts, inquiries and personal details are sorted for review.'], ['Keep', 'Each report stays in the history, so progress is measured against the original.']] },
      { type: 'note', h: 'About scores', p: ['Clients often see several scores that do not match. Score history is planned to label the scoring model, bureau and date, so a change of model is never mistaken for a change in credit.'] },
    ],
    groups: ['reports'], related: ['dispute-management', 'client-portals', 'printing-and-mailing'],
  },
  {
    slug: 'dispute-management', name: 'Dispute management', icon: 'dispute', summary: 'Evidence, rounds, approvals and response timelines.',
    title: 'Credit Dispute Management Software', description: 'Planned dispute management for credit repair companies: factual reasons, evidence, round tracking, letter review and investigation timelines.',
    h1: 'Run dispute rounds without losing the evidence', intro: 'Every item carries its reason, its supporting documents, its letter and its response. Your team works through a round in order and can show how each decision was made.', mock: 'disputes',
    blocks: [
      { type: 'split', h: 'Drafting gets faster. Approval stays human.', p: ['The assistant is planned to prepare a first draft from the imported report and the documents on file. It marks the figures it used so a reviewer can check them.', 'A letter without a confirmed reason, or without reviewer approval, cannot move to mailing.'], mock: 'letter' },
      { type: 'steps', h: 'One round, start to finish', steps: [['Select items', 'Choose entries the client has confirmed are inaccurate, incomplete or unverifiable.'], ['Attach support', 'Link statements, letters and identification to each item.'], ['Review and send', 'Approve letters one at a time or as a checked batch.'], ['Log the response', 'Record the outcome, then close the item or plan the next step.']], tone: 'alt' },
      { type: 'note', h: 'Built for factual disputes', p: ['The product will not offer templates for false identity theft claims or for disputing information known to be accurate. Client confirmation and evidence fields are part of the workflow for that reason.', 'Metro 2 analysis is planned as a way to spot inconsistent reporting fields. It does not show that an entry is wrong.'] },
    ],
    groups: ['disputes'], related: ['credit-report-management', 'printing-and-mailing', 'client-portals'],
  },
  {
    slug: 'printing-and-mailing', name: 'Printing and mailing', icon: 'mail', summary: 'Send letters and keep proof of delivery.',
    title: 'Dispute Letter Printing and Mailing', description: 'Planned print and mail tools for credit repair companies: bulk letters, standard and certified mail, tracking and mailing history.',
    h1: 'From approved letter to tracked delivery', intro: 'Send a batch without folding a page, or print it at your own office. Either way, the date, service and delivery status go back to the client record.', mock: 'mailing',
    blocks: [
      { type: 'duo', h: 'Two ways to send', credit: ['Mail from the platform', 'Approved letters go to a print and mail partner with their enclosures. Tracking updates come back to the record. This depends on a partner agreement that is not yet in place.'], funding: ['Print at your office', 'Generate letters, enclosures and envelopes as a single print file. Log the send date and tracking number in one step.'] },
      { type: 'split', h: 'The mail date starts the clock', p: ['Follow-up work depends on when a letter was sent and received. Recording it once is planned to set the response window, create the next task and update the client portal.', 'Bad addresses are held before printing, so you do not pay to mail a letter that will come back.'], mock: 'disputes', points: ['Mailing cost by client and by month', 'Every sent document archived as mailed', 'Reminders when a response is due'] },
    ],
    groups: ['mailing'], related: ['dispute-management', 'credit-report-management', 'billing-and-payments'],
  },
  {
    slug: 'funding-applications', name: 'Funding applications', icon: 'form', summary: 'Digital applications and document collection.',
    title: 'Business Funding Application Software', description: 'Planned digital funding applications with owner and business profiles, secure document collection, e-signatures and missing-document reminders.',
    h1: 'Complete applications, without the document chase', intro: 'Applicants answer once, upload from a phone and see exactly what is still missing. Your team sees the same list.', mock: 'application',
    blocks: [
      { type: 'split', h: 'Ask only what the program needs', p: ['An equipment request and a line of credit need different paperwork. Each program type can have its own questions, document list and signatures.', 'If the business has applied before, earlier answers are offered for confirmation instead of asked again.'], mock: 'portals', points: ['Several owners, each with their own section and signature', 'Several businesses under one client', 'Save and return without starting over'] },
      { type: 'steps', h: 'Reminders with an end point', intro: 'Reminders are specific, and they stop when the document arrives.', steps: [['Request', 'The applicant gets a list with plain descriptions and examples.'], ['Remind', 'Messages name only the items still missing.'], ['Check', 'Staff review for missing pages, wrong months or unreadable scans.'], ['Hand off', 'A complete file moves to the submissions team.']], tone: 'alt' },
    ],
    groups: ['applications', 'programs'], related: ['funding-deal-management', 'forms-and-e-signatures', 'client-portals'],
  },
  {
    slug: 'funding-deal-management', name: 'Funding deal management', icon: 'deal', summary: 'Submissions, offers, commissions and renewals.',
    title: 'Funding Deal Management CRM for Brokers', description: 'Planned deal management for business funding brokers: pipelines, provider submissions, offer comparison, commissions and renewals.',
    h1: 'Know where every deal stands and what it is waiting on', intro: 'One deal can go to several providers and come back with several answers. Keep the submissions, offers and conversations under the deal they belong to.', mock: 'deals',
    blocks: [
      { type: 'split', h: 'Compare offers on the terms that matter', p: ['Rate, term, payment frequency, guarantees and expiry dates rarely arrive in the same format. Enter them once and read them in the same order.', 'Share the comparison with the applicant through the portal. The choice stays with them.'], mock: 'offers' },
      { type: 'split', h: 'Match programs to documented criteria', p: ['Keep each provider’s requirements in your own database. The system is planned to compare an application with those criteria and show what fits, what does not and what is missing.', 'A broker reviews the result before anything is submitted. Meeting the criteria does not mean approval.'], mock: 'matching' },
      { type: 'steps', h: 'After the deal funds', steps: [['Commission', 'Record what is due, to whom and when it is paid.'], ['Handover', 'Close open tasks and send the client their documents.'], ['Renewal', 'Set a date or milestone to revisit the relationship.'], ['Learning', 'See which providers respond quickly and which programs fit your clients.']] },
    ],
    groups: ['deals', 'providers'], related: ['funding-applications', 'analytics-and-reporting', 'communications-center'],
  },
  {
    slug: 'communications-center', name: 'Communications center', icon: 'chat', summary: 'Text, email, calls and portal messages together.',
    title: 'Communications Center: SMS, Email, Calls and Portal', description: 'Planned shared inbox for text, email, calls and portal messages, linked to the client record with consent and opt-out tracking.',
    h1: 'One conversation with the client, across every channel', intro: 'A client who texts on Monday and calls on Wednesday should not have to repeat the story. Messages from both services appear in one history.', mock: 'inbox',
    blocks: [
      { type: 'steps', h: 'Channels in the plan', steps: [['Text', 'Two-way messages from a business number.'], ['Email', 'Connection to Gmail or Microsoft Outlook, so sent mail stays in your account.'], ['Calls', 'Call history and notes on the client record.'], ['Portal', 'Private messages for anything that should not travel by email.']], tone: 'alt' },
      { type: 'split', h: 'Consent belongs next to the send button', p: ['Record when and how a client agreed to be contacted, by channel. If someone opts out, automated messages on that channel stop.', 'Your company remains responsible for its own messaging practices. The aim is to make the right choice the easy one.'], mock: 'workflow', points: ['Opt-in source and date on every contact', 'Quiet hours by client time zone', 'Templates with approved wording'] },
      { type: 'duo', h: 'Shared inbox, separate responsibilities', credit: ['Dispute team', 'Sees approvals, document questions and bureau response updates for credit repair clients.'], funding: ['Funding team', 'Sees document requests, provider questions and offer discussions, with credit file details limited by role.'] },
    ],
    groups: ['comms'], related: ['client-management', 'client-portals', 'lead-management'],
  },
  {
    slug: 'client-portals', name: 'Client portals', icon: 'portal', summary: 'Branded progress, uploads and signatures.',
    title: 'Branded Client Portals for Credit Repair and Funding', description: 'Planned client portals under your own brand, with dispute progress, application status, uploads, signatures, billing and secure messages.',
    h1: 'Answer “what’s happening with my file?” before they ask', intro: 'Clients sign in under your brand and see what is done, what is next and what you need from them.', mock: 'portals',
    blocks: [
      { type: 'duo', h: 'One sign-in for every service', credit: ['Credit repair clients', 'Follow each dispute round, approve letters, view report history and read plain explanations of what a response means.'], funding: ['Funding applicants', 'See application status, upload what is missing, sign forms and review offers side by side.'] },
      { type: 'split', h: 'Fewer status calls, better ones', p: ['Portal updates come from the same record your team works in, so staff do not write them twice.', 'You decide what clients can see. An internal note or a pending decision stays internal until someone releases it.'], mock: 'disputes', points: ['Designed for phones first', 'Text or email notice when something needs attention', 'Your logo, colors and web address'] },
      { type: 'note', h: 'Mobile apps', p: ['The portal is planned as a mobile-friendly website. Branded apps in the Apple and Google stores are a later step and depend on store approval.'] },
    ],
    groups: ['portal-credit', 'portal-funding'], related: ['white-label', 'forms-and-e-signatures', 'communications-center'],
  },
  {
    slug: 'affiliate-management', name: 'Affiliate management', icon: 'affiliate', summary: 'Partner links, referral status and payouts.',
    title: 'Affiliate and Referral Partner Management', description: 'Planned affiliate management for financial services companies: tracking links, partner portals, configurable commissions and payout reports.',
    h1: 'Give referral partners a reason to keep sending clients', intro: 'Tax preparers, realtors and insurance agents want to know two things: what happened to the person they sent, and what they are owed.', mock: 'affiliates',
    blocks: [
      { type: 'split', h: 'A partner portal with the right limits', p: ['Partners can submit leads, copy their link and follow status. They see stages such as contacted or enrolled, never credit reports, bank statements or private messages.', 'It carries your brand, so the relationship stays yours.'], mock: 'leads', points: ['A link and code for every partner', 'Status updates without a phone call', 'Payout history partners can download'] },
      { type: 'note', h: 'Commission rules need care', p: ['Referral payments are regulated differently by state, profession and service. Rules are designed to be set separately for credit repair and funding, and paused by location.', 'Check your structure with counsel before you pay partners.'] },
      { type: 'steps', h: 'From introduction to payout', steps: [['Invite', 'The partner accepts your terms and gets a link.'], ['Refer', 'Each lead is credited to its source.'], ['Qualify', 'Your rule decides when a commission is earned.'], ['Pay', 'Export an approved payout report for your accounts team.']] },
    ],
    groups: ['affiliates'], related: ['lead-management', 'white-label', 'billing-and-payments'],
  },
  {
    slug: 'billing-and-payments', name: 'Billing and payments', icon: 'billing', summary: 'Invoices, commissions and rules about when to charge.',
    title: 'Billing for Credit Repair and Funding Companies', description: 'Planned invoicing, card and ACH payments, commission tracking and configurable rules for when a credit repair client may be charged.',
    h1: 'Billing that knows whether the work is done', intro: 'Credit repair fees, funding commissions and partner payouts follow different rules. Keep them in one ledger without treating them the same.', mock: 'billing',
    blocks: [
      { type: 'note', h: 'When a credit repair company may charge', p: ['The federal Credit Repair Organizations Act prohibits charging before the promised service is fully performed. The Telemarketing Sales Rule sets stricter timing for services sold by phone, and many states add their own requirements.', 'Billing rules are designed so an invoice can be held until the linked work is recorded as complete. No setting makes a billing model lawful in every state, so set your rules with your own counsel.'] },
      { type: 'duo', h: 'Two revenue streams, one ledger', credit: ['Service fees', 'Tie each charge to completed work. Keep the agreement, the record of service and the receipt together.'], funding: ['Commissions', 'Track the amount due at closing, splits between staff and partners, and any amount returned.'] },
      { type: 'split', h: 'Follow the money after the invoice', p: ['A declined card should start a polite message and a task, not a surprise at month end. Refunds and chargebacks stay attached to the client they came from.'], mock: 'analytics', points: ['Card and ACH, through a payment processor', 'Commission statements for staff and partners', 'Export for your accounting system'] },
    ],
    groups: ['billing'], related: ['analytics-and-reporting', 'affiliate-management', 'client-portals'],
  },
  {
    slug: 'analytics-and-reporting', name: 'Analytics and reporting', icon: 'chart', summary: 'Revenue, pipeline and team results by service.',
    title: 'Analytics and Reporting for Financial Services', description: 'Planned dashboards for revenue by service, dispute outcomes, funding volume, team performance and pipeline forecast, with exports.',
    h1: 'See the whole business, then see each service', intro: 'Two systems give you two sets of numbers that never add up. One record per client means one count of clients, one revenue total and an honest split between services.', mock: 'analytics',
    blocks: [
      { type: 'steps', h: 'Questions the reports are built around', steps: [['Is revenue growing?', 'Total and by service, month over month.'], ['Where do we lose people?', 'Each step from lead to active client.'], ['What is stuck?', 'Deals, disputes and documents past their expected time.'], ['Who needs help?', 'Workload and results by team member.']], tone: 'alt' },
      { type: 'duo', h: 'Measures that suit the work', credit: ['Credit repair', 'Rounds completed, response times, verified changes, retention and reasons for cancellation.'], funding: ['Business funding', 'Applications, submissions, approval rate, funded volume, average deal size and commission.'] },
      { type: 'split', h: 'Ask in plain language', p: ['The assistant is planned to answer questions from your own records and list the records it used. You can check the answer, then turn it into tasks.'], mock: 'assistant' },
    ],
    groups: ['analytics'], related: ['team-management', 'billing-and-payments', 'funding-deal-management'],
  },
  {
    slug: 'white-label', name: 'White-label solutions', icon: 'brand', summary: 'Your brand on portals, forms, email and documents.',
    title: 'White-Label CRM and Client Portals', description: 'Planned white-label options: your logo, colors and domain on client portals, partner portals, forms, emails and documents.',
    h1: 'Your clients see your company', intro: 'Portals, forms, emails and agreements carry your name, your colors and your web address. Our name stays behind the scenes.', mock: 'portals',
    blocks: [
      { type: 'theme', h: 'Try it with a color', p: 'Pick a color and a company name. The portal preview changes the way the real one is meant to.' },
      { type: 'steps', h: 'Set it once', intro: 'Brand settings live in one place and apply everywhere a client or partner sees you.', steps: [['Upload your logo', 'With versions for light and dark backgrounds.'], ['Pick your colors', 'With a readability check, so buttons stay legible.'], ['Connect a domain', 'Such as clients.yourcompany.com.'], ['Review and publish', 'Preview the portal, an email and a document before clients do.']] },
      { type: 'note', h: 'More than one brand', p: ['Some companies run credit repair and funding under different names. Separate brand settings by service are being considered. If that is your setup, tell us when you register.'] },
    ],
    groups: ['brand'], related: ['client-portals', 'affiliate-management', 'forms-and-e-signatures'],
  },
  {
    slug: 'team-management', name: 'Team management', icon: 'team', summary: 'Roles, workload and locations.',
    title: 'Team Management, Roles and Permissions', description: 'Planned team tools for credit repair and funding companies: roles, granular permissions, locations, assignment rules and workload views.',
    h1: 'Give people what they need, and nothing they should not see', intro: 'A funding broker needs bank statements. A front desk needs phone numbers. Neither needs a client’s full credit report.', mock: 'team',
    blocks: [
      { type: 'split', h: 'Share the work evenly', p: ['See how many clients, disputes and deals each person carries, and what is overdue. Reassign a full caseload when someone is away without losing notes or tasks.'], mock: 'dashboard', points: ['Assignment by service, location or capacity', 'Teams and departments with their own queues', 'Results by person, for coaching and commission'] },
      { type: 'steps', h: 'Growing from one desk to several offices', steps: [['One person', 'You hold every role. Both services sit in one queue.'], ['A small team', 'Split disputes and submissions, share the client list.'], ['Departments', 'Separate queues, managers and permissions.'], ['Locations', 'Each office sees its own clients, leadership sees all.']], tone: 'alt' },
    ],
    groups: ['team'], related: ['security', 'analytics-and-reporting', 'client-management'],
  },
  {
    slug: 'security', name: 'Security', icon: 'lock', summary: 'Isolation, access control and audit history.',
    title: 'Security and Access Controls', description: 'The security design for the platform: company-level data separation, role-based access, multi-factor sign-in, encryption and audit history.',
    h1: 'Credit files and bank statements deserve careful handling', intro: 'Your clients trust you with documents that could do real harm in the wrong hands. This page describes the controls we are designing for, and says plainly what is not in place yet.', mock: 'audit',
    blocks: [
      { type: 'steps', h: 'Design principles', steps: [['Separate by company', 'One customer’s data is never mixed with another’s.'], ['Least access', 'Roles start with little and are given more.'], ['Everything recorded', 'Views, edits, exports and approvals leave a trail.'], ['Yours to take', 'Export and retention controls, so leaving is possible.']], tone: 'alt' },
      { type: 'split', h: 'Sharing between services is a decision, not a default', p: ['A credit report obtained for credit repair cannot automatically be used for a funding application. The record is designed to track what the client authorized, for which purpose and when.', 'Staff in one service see that a document exists only if their role and the client’s authorization allow it.'], mock: 'team' },
      { type: 'note', h: 'What we are not claiming', p: ['The platform is in development. It holds no security certification and has not completed an independent audit. When that changes, this page will name the standard, the auditor and the date.'] },
    ],
    groups: ['security'], related: ['team-management', 'client-portals', 'client-management'],
  },
  {
    slug: 'forms-and-e-signatures', name: 'Forms and electronic signatures', icon: 'sign', summary: 'Intake, consent and agreements, straight to the record.',
    title: 'Online Forms and Electronic Signatures', description: 'Planned form builder and electronic signatures for intake, consent, service agreements and funding applications, saved to the client record.',
    h1: 'Collect it once, signed, in the right place', intro: 'Intake forms, service agreements and funding authorizations go straight into the client record. Nobody types them in a second time.', mock: 'forms',
    blocks: [
      { type: 'duo', h: 'The paperwork each service needs', credit: ['Credit repair', 'Service agreement, required disclosures, notice of cancellation and authorization to act on the client’s behalf.'], funding: ['Business funding', 'Application, owner authorizations, document releases and broker agreement.'] },
      { type: 'split', h: 'Know what was signed, and which version', p: ['Each signature is planned to keep the document version, time, signer and method. If you change a template, earlier signatures stay tied to the text the client saw.'], mock: 'audit', points: ['Waiting periods before work can begin', 'Several signers in any order', 'Reminders for unsigned documents'] },
      { type: 'note', h: 'Templates are a starting point', p: ['Federal and state law set specific wording for credit repair contracts and disclosures. Any template we provide will need review by your own attorney before you use it.'] },
    ],
    groups: ['forms'], related: ['funding-applications', 'client-portals', 'lead-management'],
  },
];
