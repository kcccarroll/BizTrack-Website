import type { MockName } from './types';
export type Solution = {
  slug: string; name: string; note: string; title: string; description: string; h1: string; intro: string; mock: MockName;
  situation: { h: string; p: string[] };
  days: { h: string; items: [string, string][] };
  second: { h: string; p: string[]; mock: MockName; points: string[] };
  start: { h: string; p: string };
  features: string[];
};
export const solutions: Solution[] = [
  {
    slug: 'credit-repair-companies', name: 'Credit repair companies', note: 'Run disputes, add funding later', title: 'Software for Credit Repair Companies',
    description: 'A CRM planned for credit repair companies: reports, disputes, mailing and client portals, with business funding ready when you want to add it.',
    h1: 'Run a tighter credit repair company, with room to add funding', intro: 'Get a full dispute operation in one system. When a client who owns a business asks about capital, you can help without sending them, or their file, somewhere else.', mock: 'disputes',
    situation: { h: 'Growth usually breaks the process first', p: ['At twenty clients, a spreadsheet and a letter template will do. At two hundred, someone forgets a response window, a client signs the wrong version and nobody can say which letters went out on Tuesday.', 'The credit repair CRM is designed around that point: each item has evidence, each letter has an approval, each mailing starts a timer.'] },
    days: { h: 'A working day, planned around the round', items: [['Morning', 'The queue shows responses received, letters awaiting approval and clients who owe you a document.'], ['Midday', 'Review a checked batch, send it, and let the portal tell each client.'], ['Afternoon', 'Consultations start with the report already compared across bureaus.']] },
    second: { h: 'Adding business funding', p: ['Some of your clients already own businesses. When one of them reaches a milestone you define, the system can prompt a conversation. If the client agrees, a funding application opens on the same record.', 'Funding brokerage has its own licensing and disclosure rules in some states. Check them before you offer it.'], mock: 'matching', points: ['No second client database', 'Separate permissions for funding staff', 'Revenue reported by service'] },
    start: { h: 'Moving from another credit repair system?', p: 'Read how to prepare an export and which records matter most.' }, features: ['dispute-management', 'credit-report-management', 'printing-and-mailing', 'client-portals'],
  },
  {
    slug: 'business-funding-brokers', name: 'Business funding brokers', note: 'Applications, submissions, commissions', title: 'CRM for Business Funding Brokers',
    description: 'A CRM planned for business funding brokers: digital applications, provider submissions, offer comparison, commissions and renewals.',
    h1: 'Spend the day on deals, not on missing bank statements', intro: 'Collect a complete file, send it to the right providers, compare what comes back and keep track of what you are owed.', mock: 'deals',
    situation: { h: 'The work between “interested” and “funded”', p: ['Most of a broker’s week goes into chasing documents, re-keying applications and remembering which provider asked for what. The deal itself is a small part of it.', 'The funding CRM is planned as a complete product. You can use it without ever turning on credit repair.'] },
    days: { h: 'What changes in practice', items: [['Before submission', 'The file shows what is complete, by owner and by document.'], ['During review', 'Each provider’s questions and answers stay under its own submission.'], ['After funding', 'Commission, renewal date and next contact are already set.']] },
    second: { h: 'When an applicant is not ready', p: ['A decline does not have to end the relationship. With the client’s agreement, you can refer them to credit repair, in-house or through a partner, and keep the business details for later.', 'Better credit does not guarantee funding, and the client should hear that from you.'], mock: 'offers', points: ['Referral tracked from both sides', 'Milestones you set for a second look', 'Consent recorded before anything is shared'] },
    start: { h: 'Bring your provider list', p: 'Criteria, contacts and submission requirements are the first thing to set up. See what to gather.' }, features: ['funding-deal-management', 'funding-applications', 'communications-center', 'affiliate-management'],
  },
  {
    slug: 'financial-services-companies', name: 'Financial services companies', note: 'Several services, one client view', title: 'CRM for Financial Services Companies',
    description: 'For consultants and multi-service financial companies: one client record across credit repair and business funding, with separate workflows and permissions.',
    h1: 'Several services. One relationship with the client.', intro: 'Consultants and multi-service firms already think in terms of the whole client. The software should too.', mock: 'dashboard',
    situation: { h: 'Clients notice when your departments do not talk', p: ['They give the same address twice. They hear from two people in one afternoon. They ask one team about something the other team promised.', 'One record with separate workflows lets each team do its own job while the client deals with one company.'] },
    days: { h: 'Shared, separate and restricted', items: [['Shared', 'Contact details, communication history, tasks and calendar.'], ['Separate', 'Stages, templates, billing rules and performance measures for each service.'], ['Restricted', 'Reports, financials and notes, by role and by client authorization.']] },
    second: { h: 'One report for the partners’ meeting', p: ['See total revenue, revenue by service and how many clients use more than one. Then open either service and see what is behind the number.'], mock: 'analytics', points: ['Referrals between departments, counted', 'Retention by number of services used', 'Commission by person and by partner'] },
    start: { h: 'Offer something we have not mentioned?', p: 'Tell us which services sit alongside credit repair and funding. It helps us plan the client record.' }, features: ['client-management', 'analytics-and-reporting', 'communications-center', 'team-management'],
  },
  {
    slug: 'entrepreneurs-and-startups', name: 'Entrepreneurs and startups', note: 'Start with a process in place', title: 'Start a Credit Repair or Funding Business',
    description: 'Planned software for people entering credit repair or business funding, with guided workflows, intake forms and one place to run the business.',
    h1: 'Start with the process already in place', intro: 'If you are new to credit repair or funding, you need clients, agreements, follow-up and records from the first week. Templates give you a sensible starting point to adapt.', mock: 'workflow',
    situation: { h: 'What new owners tend to underestimate', p: ['Finding clients gets the attention. Contracts, disclosures, waiting periods and record keeping get postponed, and they are harder to fix later.', 'Software cannot make you compliant. It can make the right steps hard to skip.'] },
    days: { h: 'Your first month, in order', items: [['Set up', 'Company details, brand, agreements reviewed by your attorney, and one service to begin with.'], ['Open', 'An intake form on your website and a simple follow-up workflow.'], ['Learn', 'See where leads stop responding, then adjust one thing at a time.']] },
    second: { h: 'Look established from the first client', p: ['A client signs in under your name, sees what happens next and uploads documents from a phone. That is the same experience a larger company would give them.'], mock: 'portals', points: ['Start with one service, add the other later', 'Workflow templates you can edit', 'Affiliate links for early referrals'] },
    start: { h: 'Know the rules before you open', p: 'Many states require registration, a bond or a license for credit repair, and some regulate commercial financing brokers. Our articles cover the questions to ask.' }, features: ['lead-management', 'forms-and-e-signatures', 'client-portals', 'billing-and-payments'],
  },
  {
    slug: 'growing-businesses', name: 'Growing businesses', note: 'More clients without more tools', title: 'CRM for Growing Credit Repair and Funding Teams',
    description: 'For teams outgrowing spreadsheets and separate subscriptions: shared queues, automation, roles and reporting in one planned platform.',
    h1: 'Add clients and staff without adding another tool', intro: 'Growing teams collect software: one for disputes, one for deals, one for texting, one for forms. Each solved a problem. Together they became one.', mock: 'analytics',
    situation: { h: 'The cost is in the gaps', p: ['A status updated in one place and not the other. A client who opted out in one system and got a text from another. A manager building the weekly report by hand.', 'Bringing the work together removes the gap, and the person who had to cover it.'] },
    days: { h: 'Three things to hand over first', items: [['Follow-up', 'Document reminders and check-ins that stop when the client responds.'], ['Assignment', 'New leads and tasks routed by service and workload.'], ['Reporting', 'A weekly view that updates itself.']] },
    second: { h: 'Train people on one system', p: ['New hires learn a single client record and see only the parts their role needs. When someone moves from disputes to funding, the software is already familiar.'], mock: 'team', points: ['Roles you can copy and adjust', 'Approval steps for new staff', 'A history of who changed what'] },
    start: { h: 'List what you pay for today', p: 'The comparison guide has a worksheet for deciding which tools one platform could replace, and which it should not.' }, features: ['team-management', 'communications-center', 'analytics-and-reporting', 'lead-management'],
  },
  {
    slug: 'enterprise', name: 'Enterprise organizations', note: 'Locations, controls, API access', title: 'Enterprise Credit Repair and Funding Platform',
    description: 'Planned enterprise capabilities: multiple locations and departments, granular permissions, audit history, API access and data controls.',
    h1: 'Consistent operations across every office', intro: 'Set policy centrally, let locations run their day, and see what is happening without waiting for a report.', mock: 'audit',
    situation: { h: 'Control without a bottleneck', p: ['Large organizations need the same agreement in every office, the same approval before a letter goes out and the same answer when a regulator or partner asks for records.', 'They also need branch managers to get through the day without filing a request for every change.'] },
    days: { h: 'What we are designing for', items: [['Structure', 'Locations, departments and brands, each with its own staff, clients and settings.'], ['Oversight', 'Audit history, approval policies, session controls and retention rules.'], ['Connection', 'API and webhooks for your data warehouse, telephony and accounting systems.']] },
    second: { h: 'Bring your review team early', p: ['Security, legal and data questions are easier to answer in the design than after a rollout. We would like yours now. We will tell you what exists, what is planned and what we cannot support.'], mock: 'team', points: ['Role templates managed centrally', 'Export for audit and analysis', 'Migration planned office by office'] },
    start: { h: 'Talk to us about requirements', p: 'Service levels, contracts and support terms have not been set. Your requirements can shape them.' }, features: ['security', 'team-management', 'analytics-and-reporting', 'white-label'],
  },
];
