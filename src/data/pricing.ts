/**
 * Plans, in US dollars. Everything that shows a plan or price reads from here: the pricing page, the enrollment funnel and the FAQ.
 * yearly: null hides the monthly/yearly switch. Every feature is in every plan, so only users, leads and clients are listed.
 */
export type Plan = { id: string; name: string; monthly: number; yearly: number | null; featured?: boolean; users: number; leads: number; clients: number };
/** STAND-IN: Scale and White-Label repeat Base's limits until their own are decided. */
const baseLimits = { users: 1, leads: 500, clients: 150 };
export const plans: Plan[] = [
  { id: 'base', name: 'Base', monthly: 99, yearly: null, ...baseLimits },
  { id: 'scale', name: 'Scale', monthly: 299, yearly: null, featured: true, ...baseLimits },
  { id: 'white-label', name: 'White-Label', monthly: 499, yearly: null, ...baseLimits },
];
export const usd = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
/** "Base is $99 a month, Scale is $299 a month, and ..." */
export const priceSentence = new Intl.ListFormat('en-US').format(plans.map((p) => `${p.name} is ${usd(p.monthly)} a month`));
