/** Shown only when site.pricingPublished is true. Add approved plans here; the page renders them. */
export type Plan = { name: string; price: string; period: string; summary: string; includes: string[] };
export const plans: Plan[] = [];
