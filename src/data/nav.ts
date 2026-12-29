import type { TileColor, TileName } from '~/components/Tile.astro';

export type NavLink = { label: string; href: string };

/** The tabs in the top bar. A tab with `items` opens a dropdown. */
export type MenuItem = NavLink & { icon: TileName; color: TileColor };
export type Tab = { label: string; href?: string; items?: MenuItem[] };
export const tabs: Tab[] = [
  { label: 'Home', href: '/' },
  { label: 'Industry Solutions', items: [
    { label: 'Credit Repair', href: '/credit-repair-crm/', icon: 'report', color: 'blue' },
    { label: 'Business Funding', href: '/business-funding-crm/', icon: 'dollar', color: 'pink' },
  ] },
  { label: 'AI Agents', href: '/ai/' },
  { label: 'Integrations', href: '/integrations/' },
  { label: 'Pricing', href: '/pricing/' },
  { label: "FAQ's", href: '/faqs/' },
];

export const legalLinks: NavLink[] = [
  { label: 'Terms of Service', href: '/legal/terms/' },
  { label: 'Privacy Policy', href: '/legal/privacy/' },
  { label: 'Cookie Policy', href: '/legal/cookies/' },
  { label: 'Acceptable Use', href: '/legal/acceptable-use/' },
  { label: 'Service Level Agreement', href: '/legal/service-level-agreement/' },
  { label: 'Data and Security', href: '/legal/security-and-data-protection/' },
  { label: 'Consumer Credit File Rights', href: '/legal/consumer-credit-file-rights/' },
];
