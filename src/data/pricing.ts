/**
 * Plans, in US dollars. Everything that shows a plan or price reads from here: the pricing page, the enrollment funnel and the FAQ.
 * yearly: null hides the monthly/yearly switch. limits, extra and includes: leave empty until decided; the card then says details are coming.
 */
export type Plan = { id: string; name: string; line: string; monthly: number; yearly: number | null; featured?: boolean; limits: string[]; extra?: string; includes: string[] };
const baseDetails = {
  limits: ['1 User', 'Up to 150 Clients', 'Up to 500 Leads'],
  extra: 'Additional users $49 / mo',
  includes: ['Up to 150 Clients', 'Custom Credit Analysis', 'Integrated Billing', 'AI Marketing Suite', 'Automated Workflows', 'Auto Mail Service', 'Unlimited Integrations', 'Funding Workspace', 'Much More!'],
};
/** STAND-IN: Growth, Pro and White-Label repeat the Base details until their own are decided. */
export const plans: Plan[] = [
  { id: 'base', name: 'Base', line: 'For getting your business up and running', monthly: 99, yearly: null, ...baseDetails },
  { id: 'growth', name: 'Growth', line: 'For teams that are adding clients and staff', monthly: 299, yearly: null, featured: true, ...baseDetails },
  { id: 'pro', name: 'Pro', line: 'For established, busy operations', monthly: 399, yearly: null, ...baseDetails },
  { id: 'white-label', name: 'White-Label', line: 'For companies that want it under their own brand', monthly: 499, yearly: null, ...baseDetails },
];
export const usd = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
/** "Base is $99 a month, Growth is $299 a month, and ..." */
export const priceSentence = new Intl.ListFormat('en-US').format(plans.map((p) => `${p.name} is ${usd(p.monthly)} a month`));

/** What each service covers, by choice of service: [feature, Credit Repair, Both, Business Funding] */
export const compare: { group: string; rows: [string, boolean, boolean, boolean][] }[] = [
  { group: 'Credit repair tools', rows: [['Report import and comparison', true, true, false], ['Dispute rounds and evidence', true, true, false], ['AI letter drafts with approval', true, true, false], ['Print, mail and tracking', true, true, false], ['Score and progress reports', true, true, false]] },
  { group: 'Business funding tools', rows: [['Applications and e-signatures', false, true, true], ['Deal board and submissions', false, true, true], ['Provider database and matching', false, true, true], ['Offer comparison', false, true, true], ['Funding commissions and renewals', false, true, true]] },
  { group: 'For the whole business', rows: [['Lead and client management', true, true, true], ['Shared inbox, text and email', true, true, true], ['Workflow automation', true, true, true], ['Branded client portal', true, true, true], ['Affiliate and referral partners', true, true, true], ['Billing and reporting', true, true, true], ['One client record across both services', false, true, false], ['Funding readiness prompts', false, true, false]] },
];
