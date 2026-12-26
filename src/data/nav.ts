import { features } from './features';
import { solutions } from './solutions';
import type { TileColor, TileName } from '~/components/Tile.astro';

export type NavLink = { label: string; href: string; note?: string };
export type NavColumn = { heading: string; links: NavLink[] };
export type NavMenu = { label: string; columns: NavColumn[] };

const feature = (slug: string): NavLink => {
  const f = features.find((x) => x.slug === slug);
  if (!f) throw new Error(`Unknown feature in navigation: ${slug}`);
  return { label: f.name, href: `/features/${f.slug}/` };
};

export const menus: NavMenu[] = [
  {
    label: 'Platform',
    columns: [
      {
        heading: 'Products',
        links: [
          { label: 'Platform overview', href: '/platform/', note: 'How the pieces fit together' },
          { label: 'Credit Repair CRM', href: '/credit-repair-crm/', note: 'Reports, disputes, mailing, portal' },
          { label: 'Business Funding CRM', href: '/business-funding-crm/', note: 'Applications, submissions, offers' },
          { label: 'Unified CRM', href: '/unified-crm/', note: 'One client record for both services' },
        ],
      },
      {
        heading: 'Across the platform',
        links: [
          { label: 'Artificial intelligence', href: '/ai/', note: 'Drafts and suggestions you approve' },
          { label: 'Workflow automation', href: '/automation/', note: 'Triggers, conditions, actions' },
          { label: 'Integrations', href: '/integrations/', note: 'What will connect, and how' },
          { label: 'Security', href: '/features/security/', note: 'Access, isolation, audit history' },
        ],
      },
    ],
  },
  {
    label: 'Features',
    columns: [
      { heading: 'Clients', links: ['lead-management', 'client-management', 'client-portals', 'forms-and-e-signatures'].map(feature) },
      { heading: 'Service delivery', links: ['credit-report-management', 'dispute-management', 'printing-and-mailing', 'funding-applications', 'funding-deal-management'].map(feature) },
      { heading: 'Operations', links: ['communications-center', 'affiliate-management', 'billing-and-payments', 'analytics-and-reporting', 'team-management', 'white-label'].map(feature) },
    ],
  },
  {
    label: 'Solutions',
    columns: [
      { heading: 'By business', links: solutions.slice(0, 3).map((s) => ({ label: s.name, href: `/solutions/${s.slug}/`, note: s.note })) },
      { heading: 'By stage', links: solutions.slice(3).map((s) => ({ label: s.name, href: `/solutions/${s.slug}/`, note: s.note })) },
    ],
  },
  {
    label: 'Resources',
    columns: [
      {
        heading: 'Learn',
        links: [
          { label: 'Resource center', href: '/resources/' },
          { label: 'Blog', href: '/blog/' },
          { label: 'Software comparisons', href: '/resources/comparisons/' },
          { label: 'Frequently asked questions', href: '/resources/faq/' },
        ],
      },
      {
        heading: 'Support',
        links: [
          { label: 'Help center', href: '/help-center/' },
          { label: 'Migration assistance', href: '/resources/migration/' },
          { label: 'Product updates', href: '/resources/product-updates/' },
          { label: 'Contact us', href: '/contact/' },
        ],
      },
    ],
  },
];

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
      { label: 'Deal Management', href: '/features/funding-deal-management/', icon: 'deal', color: 'orange' },
      { label: 'Referral Partners', href: '/features/affiliate-management/', icon: 'affiliate', color: 'purple' },
      { label: 'Commissions', href: '/features/billing-and-payments/', icon: 'coins', color: 'green' },
      { label: 'Applications', href: '/features/funding-applications/', icon: 'form', color: 'teal' },
    ],
  },
  { label: 'Rent Report', href: '/rent-report/' },
  { label: 'Pricing', href: '/pricing/' },
  { label: "FAQ's", href: '/faqs/' },
];

export const legalLinks: NavLink[] = [
  { label: 'Terms of Service', href: '/legal/terms/' },
  { label: 'Privacy Policy', href: '/legal/privacy/' },
  { label: 'Cookie Policy', href: '/legal/cookies/' },
  { label: 'Acceptable Use', href: '/legal/acceptable-use/' },
  { label: 'Security and Data Protection', href: '/legal/security-and-data-protection/' },
];
