/**
 * What the pricing page sells. Set monthly (and yearly, if offered) in US dollars once prices are approved.
 * null shows "Price coming soon". The monthly/yearly switch appears by itself when a yearly price exists.
 * id matches the service choice in the enrollment funnel, so a click on a plan carries over.
 */
export type Plan = { id: 'credit-repair' | 'business-funding' | 'both'; name: string; line: string; monthly: number | null; yearly: number | null; featured?: boolean; includes: string[] };
export const plans: Plan[] = [
  { id: 'credit-repair', name: 'Credit Repair', line: 'For companies that run disputes', monthly: null, yearly: null, includes: ['Leads and client files', 'Three-bureau report comparison', 'Dispute rounds and letters', 'Print and mail with tracking', 'Branded client portal', 'Billing that follows the work'] },
  { id: 'both', name: 'Credit Repair + Funding', line: 'For companies that do both', monthly: null, yearly: null, featured: true, includes: ['Everything in Credit Repair', 'Everything in Business Funding', 'One client record for both', 'Funding readiness prompts', 'Referrals between teams', 'Combined reporting'] },
  { id: 'business-funding', name: 'Business Funding', line: 'For brokers and funding teams', monthly: null, yearly: null, includes: ['Leads and business profiles', 'Digital applications', 'Document collection', 'Deal board and submissions', 'Offer comparison', 'Commissions and renewals'] },
];
/** Comparison table: [feature, Credit Repair, Both, Business Funding] */
export const compare: { group: string; rows: [string, boolean, boolean, boolean][] }[] = [
  { group: 'Credit repair tools', rows: [['Report import and comparison', true, true, false], ['Dispute rounds and evidence', true, true, false], ['AI letter drafts with approval', true, true, false], ['Print, mail and tracking', true, true, false], ['Score and progress reports', true, true, false]] },
  { group: 'Business funding tools', rows: [['Applications and e-signatures', false, true, true], ['Deal board and submissions', false, true, true], ['Provider database and matching', false, true, true], ['Offer comparison', false, true, true], ['Funding commissions and renewals', false, true, true]] },
  { group: 'For the whole business', rows: [['Lead and client management', true, true, true], ['Shared inbox, text and email', true, true, true], ['Workflow automation', true, true, true], ['Branded client portal', true, true, true], ['Affiliate and referral partners', true, true, true], ['Billing and reporting', true, true, true], ['One client record across both services', false, true, false], ['Funding readiness prompts', false, true, false]] },
];
