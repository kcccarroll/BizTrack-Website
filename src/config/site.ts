/**
 * Everything that changes when the brand is finalised lives here.
 * Colours and fonts live in src/styles/tokens.css. The logo is src/components/Logo.astro.
 */
export const site = {
  /** PLACEHOLDER. Working name only: not cleared for trademark or domain use. */
  name: 'Twofold',
  /** Name shown in the browser tab, after the page title. */
  tabName: 'CredTech',
  legalName: 'Twofold (working name)',
  tagline: 'Two industries. One powerful platform.',
  description:
    'One CRM for credit repair companies and business funding brokers. Manage clients, disputes, applications, deals and communication from a single client record.',

  /**
   * false: pages carry noindex and robots.txt blocks crawlers.
   * Switch to true only when the name, domain and legal pages are final.
   */
  launchReady: false,

  /** Leave null until real. Nothing is shown to visitors while a value is null. */
  contactEmail: null as string | null,
  phone: null as string | null,
  address: null as string | null,
  social: [] as { label: string; href: string }[],

  /** Address of the future authenticated app, e.g. https://app.example.com. */
  appUrl: null as string | null,

  /** Plans render on /pricing/ only when published is true. See src/data/pricing.ts. */
  pricingPublished: false,
};

/** Prefix an internal path with the configured base folder. */
export const u = (path: string) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path}`;
};
