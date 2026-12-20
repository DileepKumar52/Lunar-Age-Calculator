import type { APIRoute } from 'astro';
import {
  LANG_META,
  SITE_ORIGIN,
  SUPPORTED_LANGS,
  localizedPath,
  type RouteSlug,
} from '../i18n/index.ts';

const ROUTE_METADATA: Record<RouteSlug, { changefreq: string; priority: string }> = {
  '': { changefreq: 'weekly', priority: '1.0' },
  'how-it-works': { changefreq: 'monthly', priority: '0.8' },
  about: { changefreq: 'monthly', priority: '0.6' },
  contact: { changefreq: 'yearly', priority: '0.5' },
  'privacy-policy': { changefreq: 'yearly', priority: '0.3' },
  'terms-and-conditions': { changefreq: 'yearly', priority: '0.3' },
};

const EXCLUDED_FILES = new Set(['./404.astro']);

export const GET: APIRoute = () => {
  const pageModules = import.meta.glob('./*.astro');
  const lastmod = new Date().toISOString().split('T')[0];

  const slugs = Object.keys(pageModules)
    .filter((file) => !EXCLUDED_FILES.has(file) && !file.startsWith('./_'))
    .map((file) => {
      const slug = file.replace(/^\.\//, '').replace(/\.astro$/, '');
      return (slug === 'index' ? '' : slug) as RouteSlug;
    })
    .sort((a, b) => {
      if (a === '') return -1;
      if (b === '') return 1;
      return a.localeCompare(b);
    });

  const urlBlocks: string[] = [];

  for (const slug of slugs) {
    const { changefreq, priority } = ROUTE_METADATA[slug] ?? {
      changefreq: 'monthly',
      priority: '0.5',
    };

    const xDefaultHref = `${SITE_ORIGIN}${localizedPath('en', slug)}`;
    const alternates = [
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${xDefaultHref}" />`,
      ...SUPPORTED_LANGS.map(
        (code) =>
          `    <xhtml:link rel="alternate" hreflang="${LANG_META[code].hreflang}" href="${SITE_ORIGIN}${localizedPath(code, slug)}" />`,
      ),
    ].join('\n');

    for (const lang of SUPPORTED_LANGS) {
      const loc = `${SITE_ORIGIN}${localizedPath(lang, slug)}`;
      urlBlocks.push(`  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
${alternates}
  </url>`);
    }
  }

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlBlocks.join('\n')}
</urlset>
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
