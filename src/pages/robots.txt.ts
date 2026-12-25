import type { APIRoute } from 'astro';
import { site, u } from '~/config/site';

export const GET: APIRoute = ({ site: origin }) =>
  new Response(
    site.launchReady
      ? `User-agent: *\nAllow: /\nDisallow: ${u('/login/')}\n\nSitemap: ${new URL(u('/sitemap-index.xml'), origin)}\n`
      : 'User-agent: *\nDisallow: /\n',
  );
