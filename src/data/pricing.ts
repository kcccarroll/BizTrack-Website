/**
 * Plans, in US dollars. Everything that shows a plan or price reads from here: the pricing page, the enrollment funnel and the FAQ.
 * yearly: null hides the monthly/yearly switch. Every feature is in every plan; only users, leads, clients and agents differ. WhiteLabel is by appointment and has its own page.
 */
export type Plan = { id: string; name: string; monthly: number; yearly: number | null; /** Days free before the first charge. */ trialDays?: number; users: number; leads: number; clients: number; /** AI agents that come with the plan. */ agents: string };
/** The same in every plan: left and right halves of each pricing card. */
export const planFeatures = {
  credit: ['Custom Credit Analysis', 'Dispute Rounds & Letters', 'Auto Mail Service', 'Credit Client Portal'],
  funding: ['Funding Workspace', 'Digital Applications', 'Deal Pipeline', 'Offer Comparison'],
};
export const plans: Plan[] = [
  { id: 'base', name: 'Base', monthly: 197, yearly: null, users: 1, leads: 1000, clients: 100, agents: '1 Agent Included', trialDays: 14 },
  { id: 'scale', name: 'Scale', monthly: 397, yearly: null, users: 3, leads: 1500, clients: 500, agents: '2 Agents Included', trialDays: 14 },
  { id: 'pro', name: 'Pro', monthly: 797, yearly: null, users: 5, leads: 2500, clients: 1000, agents: '4 Agents Included', trialDays: 14 },
];
/** Sold only by appointment, so it has no price or limits here. */
export const whiteLabel = { id: 'white-label', name: 'WhiteLabel', agents: 'An Agent Army', perk: 'Add Your Own Logo', setupFee: 4997 } as const;
/** A plan limit as words: 1,500 or Unlimited. */
export const count = (n: number) => (n === Infinity ? 'Unlimited' : n.toLocaleString('en-US'));
export const usd = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
/** "Base is $97 a month, Scale is $297 a month, and ..." */
export const priceSentence = new Intl.ListFormat('en-US').format(plans.map((p) => `${p.name} is ${usd(p.monthly)} a month`));
