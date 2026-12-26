import type { TileColor, TileName } from '~/components/Tile.astro';

export type NavLink = { label: string; href: string };

/** The tabs in the top bar. A tab with `items` opens a dropdown. */
export type MenuItem = NavLink & { icon: TileName; color: TileColor };
export type Tab = { label: string; href?: string; items?: MenuItem[] };
export const tabs: Tab[] = [
  { label: 'Home', href: '/' },
  {
    label: 'Credit Repair',
    // Longest label first, as displayed.
    items: [
      { label: 'Credit Report Management', href: '/features/credit-report-management/', icon: 'report', color: 'blue' },
      { label: 'Communication Center', href: '/features/communications-center/', icon: 'chat', color: 'gold' },
      { label: 'Dispute Management', href: '/features/dispute-management/', icon: 'dispute', color: 'purple' },
      { label: 'Client Management', href: '/features/client-management/', icon: 'client', color: 'coral' },
      { label: 'Team Management', href: '/features/team-management/', icon: 'team', color: 'blue' },
      { label: 'Billing & Payments', href: '/features/billing-and-payments/', icon: 'billing', color: 'green' },
      { label: 'Lead Management', href: '/features/lead-management/', icon: 'leads', color: 'pink' },
      { label: 'Credit Reports', href: '/features/credit-report-management/', icon: 'chart', color: 'teal' },
      { label: 'Client Portal', href: '/features/client-portals/', icon: 'portal', color: 'purple' },
      { label: 'Auto Mail', href: '/features/printing-and-mailing/', icon: 'mail', color: 'orange' },
      { label: 'Disputes', href: '/features/dispute-management/', icon: 'shield', color: 'coral' },
    ],
  },
  {
    label: 'Business Funding',
    // Longest label first, as displayed.
    items: [
      { label: 'Communication Manager', href: '/features/communications-center/', icon: 'chat', color: 'gold' },
      { label: 'Funding Dashboard', href: '/business-funding-crm/', icon: 'chart', color: 'pink' },
      { label: 'Funding Programs', href: '/funding-programs/', icon: 'bank', color: 'blue' },
      { label: 'Deal Management', href: '/features/funding-deal-management/', icon: 'deal', color: 'orange' },
      { label: 'Referral Partners', href: '/features/affiliate-management/', icon: 'affiliate', color: 'purple' },
      { label: 'Commissions', href: '/commissions/', icon: 'coins', color: 'green' },
      { label: 'Applications', href: '/features/funding-applications/', icon: 'form', color: 'teal' },
    ],
  },
  { label: 'Pricing', href: '/pricing/' },
  { label: "FAQ's", href: '/faqs/' },
];

export const legalLinks: NavLink[] = [
  { label: 'Terms of Service', href: '/legal/terms/' },
  { label: 'Privacy Policy', href: '/legal/privacy/' },
  { label: 'Cookie Policy', href: '/legal/cookies/' },
  { label: 'Acceptable Use', href: '/legal/acceptable-use/' },
  { label: 'Security and Data Protection', href: '/legal/security-and-data-protection/' },
  { label: 'Consumer Credit File Rights', href: '/legal/consumer-credit-file-rights/' },
];
