import type { APIRoute } from 'astro';
import { asset } from '../i18n';

export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL(asset('/sitemap-index.xml'), site).href;
  return new Response(
    ['User-agent: *', 'Allow: /', 'Disallow: /contact-sheet/', 'Disallow: /type-test/', '', `Sitemap: ${sitemap}`, ''].join('\n'),
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
};
