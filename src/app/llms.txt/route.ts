import { siteConfig, FULL_ADDRESS } from '@/config/site';
import { SITE_URL } from '@/lib/seo';

/** /llms.txt — a plain, factual summary for AI answer engines. Facts only. */
export const dynamic = 'force-static';

const PAGES: { label: string; path: string; description: string }[] = [
  {
    "label": "Home",
    "path": "/",
    "description": "Sampéa perfume oil: 40 percent perfume oil in every scent, 30 ml in clear glass. Opening first to a private list in Canada and the US."
  },
  {
    "label": "Request access",
    "path": "/shop",
    "description": "Request access to Sampéa perfume oil. Join the private list in Canada and the US and hear first. Price on release. Names on release."
  },
  {
    "label": "The bottle",
    "path": "/the-bottle",
    "description": "A 30 ml rectangular bottle in clear glass on a heavy base, with SAMPÉA and a lotus in gold. Every scent is 40 percent perfume oil."
  },
  {
    "label": "About",
    "path": "/about",
    "description": "Why Sampéa keeps it simple: a high concentration of perfume oil, one bottle for every scent, and a private list in Canada and the US first."
  },
  {
    "label": "FAQ",
    "path": "/faq",
    "description": "What 40 percent perfume oil means, where Sampéa will be available in Canada and the US, when it opens, and how to reach us by email."
  },
  {
    "label": "Contact",
    "path": "/contact",
    "description": "Write to Sampéa at contact@houseofsampea.com with questions about the bottle, the perfume oil or the private list for Canada and the US."
  }
];

export function GET() {
  const lines = [
    `# ${siteConfig.name}`,
    '',
    `> ${siteConfig.description}`,
    '',
    ...(FULL_ADDRESS ? [`- Address: ${FULL_ADDRESS}`] : []),
    ...(siteConfig.contact.phoneDisplay ? [`- Phone: ${siteConfig.contact.phoneDisplay}`] : []),
    ...(siteConfig.contact.email ? [`- Email: ${siteConfig.contact.email}`] : []),
    ...(siteConfig.hours.summary ? [`- Hours: ${siteConfig.hours.summary}`] : []),
    '',
    '## Pages',
    ...PAGES.map((p) => `- [${p.label}](${SITE_URL}${p.path === '/' ? '' : p.path}): ${p.description}`),
    '',
  ];
  return new Response(lines.join('\n'), {
    headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=3600' },
  });
}
