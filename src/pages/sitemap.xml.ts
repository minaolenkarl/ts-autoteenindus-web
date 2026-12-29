import type { APIRoute } from 'astro';
import { BUSINESS, LANGS, LEGAL_SLUGS, homePath, legalPath } from '../data/business';

export const GET: APIRoute = () => {
  const entries: string[] = [];

  for (const lang of LANGS) {
    const loc = `${BUSINESS.siteUrl}${homePath(lang)}`;
    const links = LANGS.map(
      (alt) =>
        `    <xhtml:link rel="alternate" hreflang="${alt}" href="${BUSINESS.siteUrl}${homePath(alt)}" />`
    ).join('\n');
    entries.push(`  <url>\n    <loc>${loc}</loc>\n${links}\n    <priority>${lang === 'et' ? '1.0' : '0.9'}</priority>\n  </url>`);

    for (const slug of LEGAL_SLUGS) {
      const legalLoc = `${BUSINESS.siteUrl}${legalPath(lang, slug)}`;
      const legalLinks = LANGS.map(
        (alt) =>
          `    <xhtml:link rel="alternate" hreflang="${alt}" href="${BUSINESS.siteUrl}${legalPath(alt, slug)}" />`
      ).join('\n');
      entries.push(`  <url>\n    <loc>${legalLoc}</loc>\n${legalLinks}\n    <priority>0.4</priority>\n  </url>`);
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
