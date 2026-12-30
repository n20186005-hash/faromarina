import type { APIRoute } from 'astro';
import { siteConfig } from '../config';
import { TOPICS } from '../data/topics';
import { travelMapSlug } from '../data/travel-map';

export const GET: APIRoute = () => {
  const { baseUrl, locales } = siteConfig;
  const xDefault = `${baseUrl}/pt/`;
  const topicLangs = locales;

  const legalPages = ['privacy-policy', 'terms-of-service', 'cookie-settings'];
  const paths = locales.flatMap((l) => [`${l}/`, ...legalPages.map((p) => `${l}/${p}/`)]);

  // Topic (long-tail) pages exist in every site language.
  const topicPaths = TOPICS.flatMap((t) =>
    topicLangs.map((l) => `${l}/${t.slug[l as keyof typeof t.slug]}/`)
  );

  const render = (p: string, alts: string[], defaultUrl = xDefault) =>
    `  <url>\n    <loc>${baseUrl}/${p}</loc>\n${alts.join('\n')}\n      <xhtml:link rel="alternate" hreflang="x-default" href="${defaultUrl}"/>\n  </url>`;

  const mainUrls = paths.map((p) => {
    const alts = locales.map((a) => `      <xhtml:link rel="alternate" hreflang="${a}" href="${baseUrl}/${a}/"/>`);
    return render(p, alts);
  });

  const topicUrls = topicPaths.map((p) => {
    const alts = topicLangs.map((a) => `      <xhtml:link rel="alternate" hreflang="${a}" href="${baseUrl}/${a}/"/>`);
    return render(p, alts);
  });

  const mapAlts = locales.map((l) => `      <xhtml:link rel="alternate" hreflang="${l}" href="${baseUrl}/${l}/${travelMapSlug}/"/>`);
  const mapUrls = locales.map((l) =>
    render(`${l}/${travelMapSlug}/`, mapAlts, `${baseUrl}/pt/${travelMapSlug}/`)
  );

  const urls = [...mainUrls, ...topicUrls, ...mapUrls].join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
