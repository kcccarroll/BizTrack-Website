import { features } from './features';
import { solutions } from './solutions';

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

/** The tabs in the top bar. On narrower screens some move into "More": see Header.astro. */
export const tabs: NavLink[] = [
  { label: 'Tour', href: '/tour/' },
  { label: 'All features', href: '/features/' },
  { label: 'Credit Repair', href: '/credit-repair-crm/' },
  { label: 'Business Funding', href: '/business-funding-crm/' },
  { label: 'Disputes', href: '/features/dispute-management/' },
  { label: 'Print & Mail', href: '/features/printing-and-mailing/' },
  { label: 'Client Portals', href: '/features/client-portals/' },
  { label: 'AI', href: '/ai/' },
  { label: 'Automation', href: '/automation/' },
  { label: 'Integrations', href: '/integrations/' },
  { label: 'Switch to Us', href: '/resources/migration/' },
  { label: 'Pricing', href: '/pricing/' },
];

export const legalLinks: NavLink[] = [
  { label: 'Terms of Service', href: '/legal/terms/' },
  { label: 'Privacy Policy', href: '/legal/privacy/' },
  { label: 'Cookie Policy', href: '/legal/cookies/' },
  { label: 'Acceptable Use', href: '/legal/acceptable-use/' },
  { label: 'Security and Data Protection', href: '/legal/security-and-data-protection/' },
];
