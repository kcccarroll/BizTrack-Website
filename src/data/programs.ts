import type { TileColor, TileName } from '~/components/Tile.astro';

/** Funding programs offered through Bolt Funding. Source: the Bolt "What We Offer" sheet, December 2026. */
export type Program = {
  id: string; name: string; icon: TileName; color: TileColor; top?: boolean; what: string;
  stats: [string, string][]; needs: string[]; fits: Fit[];
  /** Calculator limits in dollars. */
  min: number; max: number; start: number;
};
export type Fit = 'startup' | 'home' | 'fast' | 'credit' | 'established';
export const fits: [Fit, string, TileName, TileColor][] = [
  ['startup', 'Just Starting Out', 'seed', 'green'], ['home', 'Owns a Home', 'home', 'blue'], ['fast', 'Needs It Fast', 'fast', 'orange'], ['credit', 'Low Credit Score', 'trend', 'pink'], ['established', '3+ Years in Business', 'bank', 'purple'],
];
export const programs: Program[] = [
  { id: 'heloc', name: 'Business HELOC', icon: 'home', color: 'blue', top: true, what: 'A home equity line that lets owners fund their business with the equity in their home.', stats: [['Line Amount', 'Up to $750K'], ['Term', '10–30 yrs'], ['Funding', '~5 business days'], ['Min FICO', '640+']], needs: ['No time in business required', 'Owns a home with equity (existing mortgage OK)', '680+ for investment or second homes', 'No prepayment penalty'], fits: ['startup', 'home', 'fast'], min: 25000, max: 750000, start: 250000 },
  { id: 'sloc', name: 'Syndicated Line of Credit', icon: 'billing', color: 'purple', what: '0% intro credit lines approved on personal credit, with no revenue or tax returns needed.', stats: [['Credit Lines', 'Up to $250K'], ['0% Intro APR', '9–24 mo'], ['Funding', '7–10 days'], ['Min FICO', '680+']], needs: ['Startup friendly, no collateral', 'No late payments in the last 2 years', 'Utilization at or under 30%', 'Fewer than 4 inquiries in 30 days'], fits: ['startup'], min: 10000, max: 250000, start: 100000 },
  { id: 'mca', name: 'Merchant Cash Advance', icon: 'fast', color: 'orange', what: 'Fast working capital based on business cash flow, not credit, with automatic repayment.', stats: [['Amount', '$5K–$4M'], ['Term', '4–14 mo'], ['Funding', '24–48 hrs'], ['Min FICO', 'None']], needs: ['$10K+ monthly revenue', '3+ months in business', 'Active U.S. business bank account', 'No open bankruptcies'], fits: ['fast', 'credit'], min: 5000, max: 4000000, start: 100000 },
  { id: 'sba', name: 'SBA 7(a) Loan', icon: 'shield', color: 'green', what: 'A government-guaranteed loan with some of the lowest rates and longest terms available.', stats: [['Amount', '$50K–$350K'], ['Term', '~10 yrs'], ['Funding', '4–6 weeks'], ['Min FICO', '680+']], needs: ['3+ years in business', '$250K+ annual revenue', 'No bankruptcy or foreclosure in 3 years', 'No tax liens or open MCAs'], fits: ['established'], min: 50000, max: 350000, start: 250000 },
  { id: 'term', name: 'Term Loan', icon: 'bank', color: 'pink', what: 'A fixed lump sum with set monthly payments and a clear payoff date.', stats: [['Amount', '$50K–$300K'], ['Term', '2, 3 or 5 yrs'], ['Funding', '~2 weeks'], ['Min FICO', '680+']], needs: ['3+ years in business', '$250K+ annual revenue', 'Fixed rate, no prepayment penalty', 'No bankruptcy or foreclosure in 3 years'], fits: ['established'], min: 50000, max: 300000, start: 150000 },
  { id: 'loc', name: 'Business Line of Credit', icon: 'wallet', color: 'teal', what: 'A revolving line the business can draw from as needed.', stats: [['Line Amount', '$50K–$100K'], ['Access', 'Draw as needed'], ['Funding', '~2 weeks'], ['Min FICO', '680+']], needs: ['3+ years in business', '$250K+ annual revenue', 'No draw fees', 'No bankruptcy or foreclosure in 4 years'], fits: ['established'], min: 50000, max: 100000, start: 75000 },
];
