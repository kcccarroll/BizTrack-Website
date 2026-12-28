/**
 * Plans, in US dollars. Everything that shows a plan or price reads from here: the pricing page, the enrollment funnel and the FAQ.
 * yearly: null hides the monthly/yearly switch. Every feature is in every plan; only users, leads and clients differ.
 */
export type Plan = { id: string; name: string; monthly: number; yearly: number | null; /** The one extra only this plan has. */ perk?: string; /** Days free before the first charge. */ trialDays?: number; users: number; leads: number; clients: number; /** AI agents that come with the plan. */ agents: number };
/** The same in every plan: left and right halves of each pricing card. */
export const planFeatures = {
  credit: ['Custom Credit Analysis', 'Dispute Rounds & Letters', 'Auto Mail Service', 'Credit Client Portal'],
  funding: ['Funding Workspace', 'Digital Applications', 'Deal Pipeline', 'Offer Comparison'],
};
export const plans: Plan[] = [
  { id: 'base', name: 'Base', monthly: 97, yearly: null, users: 1, leads: 500, clients: 100, agents: 1, trialDays: 14 },
  { id: 'scale', name: 'Scale', monthly: 297, yearly: null, users: 3, leads: 1500, clients: 500, agents: 1, trialDays: 14 },
  { id: 'pro', name: 'Pro', monthly: 497, yearly: null, users: 5, leads: 2500, clients: 1000, agents: 1, trialDays: 14 },
  { id: 'white-label', name: 'WhiteLabel', monthly: 997, yearly: null, perk: 'Add Your Own Logo', users: 10, leads: 5000, clients: Infinity, agents: 1 },
];
/** A plan limit as words: 1,500 or Unlimited. */
export const count = (n: number) => (n === Infinity ? 'Unlimited' : n.toLocaleString('en-US'));
export const usd = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
/** "Base is $97 a month, Scale is $297 a month, and ..." */
export const priceSentence = new Intl.ListFormat('en-US').format(plans.map((p) => `${p.name} is ${usd(p.monthly)} a month`));
