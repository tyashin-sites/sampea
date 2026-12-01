import { siteConfig, FULL_ADDRESS } from '@/config/site';
import { SITE_URL } from '@/lib/seo';

/** /llms.txt — a plain, factual summary for AI answer engines. Facts only. */
export const dynamic = 'force-static';

const PAGES: { label: string; path: string; description: string }[] = [
  {
    "label": "Home",
    "path": "/",
    "description": "Sampéa perfume oil for Canada and the US. Every scent is 40% perfume oil in the same 30 ml clear glass bottle. Request access to the private list."
  },
  {
    "label": "The collection",
    "path": "/shop",
    "description": "The Sampéa collection: named scents, each 40% perfume oil in the same 30 ml clear glass bottle. Price on release. Request access to hear first."
  },
  {
    "label": "The bottle",
    "path": "/the-bottle",
    "description": "One bottle for every Sampéa scent: 30 ml of 40% perfume oil in rectangular clear glass on a heavy base, with SAMPÉA and a lotus in gold."
  },
  {
    "label": "About",
    "path": "/about",
    "description": "Sampéa keeps it simple: 40% perfume oil, one 30 ml bottle for every scent, and a private list that hears first. For Canada and the US."
  },
  {
    "label": "FAQ",
    "path": "/faq",
    "description": "What 40% perfume oil means, what is in the 30 ml bottle, where Sampéa is offered, how the private list works and how to write to the house."
  },
  {
    "label": "Contact",
    "path": "/contact",
    "description": "Write to Sampéa at contact@houseofsampea.com about the perfume oil, the 30 ml bottle or the private list for Canada and the US."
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
