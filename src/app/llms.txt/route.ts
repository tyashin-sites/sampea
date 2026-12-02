import { siteConfig, FULL_ADDRESS } from '@/config/site';
import { SITE_URL } from '@/lib/seo';

/** /llms.txt — a plain, factual summary for AI answer engines. Facts only. */
export const dynamic = 'force-static';

const PAGES: { label: string; path: string; description: string }[] = [
  {
    "label": "Home",
    "path": "/",
    "description": "Sampéa is a perfume house of named scents, each 40% perfume oil in one clear 30 ml bottle, opening first to a private list in Canada and the US."
  },
  {
    "label": "The collection",
    "path": "/shop",
    "description": "Every Sampéa scent by name and meaning, each 40% perfume oil in the same clear 30 ml bottle. Open a scent to request access."
  },
  {
    "label": "The bottle",
    "path": "/bottle",
    "description": "One clear rectangular glass bottle with a heavy base, a gold SAMPÉA wordmark and lotus, for every scent. You choose by name."
  },
  {
    "label": "About",
    "path": "/about",
    "description": "What Sampéa keeps simple: named scents at 40% perfume oil, one 30 ml bottle for all of them, and a private list in Canada and the US."
  },
  {
    "label": "FAQ",
    "path": "/faq",
    "description": "Plain answers about Sampéa: what 40% perfume oil means, the 30 ml bottle, telling scents apart, and how to request access in Canada and the US."
  },
  {
    "label": "Contact",
    "path": "/contact",
    "description": "Write to Sampéa about a scent, the bottle or access to the private list in Canada and the US. Email is the quiet way to reach the house."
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
