/**
 * Everything that changes when the brand is finalised lives here.
 * Colours and fonts live in src/styles/tokens.css. The logo is src/components/Logo.astro.
 */
export const site = {
  name: 'BizTrack',
  legalName: 'BizTrack',
  tagline: 'Two industries. One powerful platform.',
  /** The line in the logo picture, also used in page titles. */
  logoLine: 'CRM Platform For Financial Services',
  description:
    'One CRM for credit repair companies and business funding brokers. Manage clients, disputes, applications, deals and communication from a single client record.',

  /**
   * false: pages carry noindex and robots.txt blocks crawlers.
   * Switch to true only when the name, domain and legal pages are final.
   */
  launchReady: false,

  /** Leave null until real. Nothing is shown to visitors while a value is null. */
  contactEmail: null as string | null,
  phone: '(800) 674-9027' as string | null,
  address: ['2835 Zelda Road Ste 2', 'Montgomery, AL 36106'] as string[] | null,
  social: [] as { label: string; href: string }[],

  /** Embed address of the walkthrough video on /tour/, e.g. https://www.youtube-nocookie.com/embed/VIDEO_ID. Null shows a placeholder. */
  tourVideo: null as string | null,

  /** Address of the CRM. It is also in public/staticwebapp.config.json. */
  appUrl: 'https://app.biztrack.com' as string | null,
};

/** Prefix an internal path with the configured base folder. */
export const u = (path: string) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path}`;
};

/** Where the enrollment and contact forms go: the CRM, which accepts them from www.biztrack.com only. They wait there under the Admin Portal, Sign-Ups. */
export const formsTo = import.meta.env.PROD ? 'https://app.biztrack.com/api/v1/website' : '';
