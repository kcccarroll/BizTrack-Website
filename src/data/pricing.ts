/**
 * Plans, in US dollars. Everything that shows a plan or price reads from here: the pricing page, the enrollment funnel and the FAQ.
 * yearly: null hides the monthly/yearly switch. credit and funding are the left and right halves of the card; both is the strip underneath.
 */
export type Plan = { id: string; name: string; line: string; monthly: number; yearly: number | null; featured?: boolean; limits: string[]; extra: string; credit: string[]; funding: string[]; both: string[] };
const baseDetails = {
  limits: ['1 User', 'Up to 150 Clients', 'Up to 500 Leads'],
  extra: 'Additional users $49 / mo',
  credit: ['Custom Credit Analysis', 'Dispute Rounds and Letters', 'Auto Mail Service', 'Credit Client Portal'],
  funding: ['Funding Workspace', 'Digital Applications', 'Deal Pipeline', 'Offer Comparison'],
  both: ['Integrated Billing', 'AI Marketing Suite', 'Automated Workflows', 'Unlimited Integrations', 'Much More!'],
};
/** STAND-IN: Scale and White-Label repeat the Base details until their own are decided. */
export const plans: Plan[] = [
  { id: 'base', name: 'Base', line: 'For getting your business up and running', monthly: 99, yearly: null, ...baseDetails },
  { id: 'scale', name: 'Scale', line: 'For teams that are adding clients and staff', monthly: 299, yearly: null, featured: true, ...baseDetails },
  { id: 'white-label', name: 'White-Label', line: 'For companies that want it under their own brand', monthly: 499, yearly: null, ...baseDetails },
];
export const usd = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
/** "Base is $99 a month, Scale is $299 a month, and ..." */
export const priceSentence = new Intl.ListFormat('en-US').format(plans.map((p) => `${p.name} is ${usd(p.monthly)} a month`));

/** What each service covers, by choice of service: [feature, Credit Repair, Both, Business Funding] */
export const compare: { group: string; rows: [string, boolean, boolean, boolean][] }[] = [
  { group: 'Credit repair tools', rows: [['Report import and comparison', true, true, false], ['Dispute rounds and evidence', true, true, false], ['AI letter drafts with approval', true, true, false], ['Print, mail and tracking', true, true, false], ['Score and progress reports', true, true, false]] },
  { group: 'Business funding tools', rows: [['Applications and e-signatures', false, true, true], ['Deal board and submissions', false, true, true], ['Provider database and matching', false, true, true], ['Offer comparison', false, true, true], ['Funding commissions and renewals', false, true, true]] },
  { group: 'For the whole business', rows: [['Lead and client management', true, true, true], ['Shared inbox, text and email', true, true, true], ['Workflow automation', true, true, true], ['Branded client portal', true, true, true], ['Affiliate and referral partners', true, true, true], ['Billing and reporting', true, true, true], ['One client record across both services', false, true, false], ['Funding readiness prompts', false, true, false]] },
];
