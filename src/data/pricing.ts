/**
 * Plans, in US dollars. Everything that shows a plan or price reads from here: the pricing page, the enrollment funnel and the FAQ.
 * yearly: null hides the monthly/yearly switch. Every feature is in every plan; only users, leads and clients differ.
 */
export type Plan = { id: string; name: string; monthly: number; yearly: number | null; /** The one extra only this plan has. */ perk?: string; users: number; /** Shows "Up to" before the number of users. */ usersUpTo?: boolean; leads: number; clients: number };
/** The same in every plan: left and right halves of each pricing card. */
export const planFeatures = {
  credit: ['Custom Credit Analysis', 'Dispute Rounds & Letters', 'Auto Mail Service', 'Credit Client Portal'],
  funding: ['Funding Workspace', 'Digital Applications', 'Deal Pipeline', 'Offer Comparison'],
};
/** STAND-IN: lead and client limits for WhiteLabel repeat Base until the owner decides them. */
const baseLimits = { users: 1, leads: 500, clients: 150 };
export const plans: Plan[] = [
  { id: 'base', name: 'Base', monthly: 99, yearly: null, ...baseLimits },
  { id: 'scale', name: 'Scale', monthly: 299, yearly: null, users: 3, leads: 1500, clients: 500 },
  { id: 'pro', name: 'Pro', monthly: 499, yearly: null, users: 5, leads: 2500, clients: 1000 },
  { id: 'white-label', name: 'WhiteLabel', monthly: 999, yearly: null, perk: 'Add Your Own Logo', ...baseLimits, users: 10, usersUpTo: true },
];
export const usd = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
/** "Base is $99 a month, Scale is $299 a month, and ..." */
export const priceSentence = new Intl.ListFormat('en-US').format(plans.map((p) => `${p.name} is ${usd(p.monthly)} a month`));
