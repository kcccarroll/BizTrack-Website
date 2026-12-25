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
