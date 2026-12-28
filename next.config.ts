import { initOpenNextCloudflareForDev } from '@opennextjs/cloudflare';
initOpenNextCloudflareForDev();

// The project's Tyashin slug subdomain — where the platform serves the
// platform-owned paths (brand-kit.css, sitemap.xml, robots.txt, RSS). In
// production via Tyashin dispatch these rewrites are no-ops (dispatch
// intercepts first); they only matter for direct *.workers.dev access.
const SLUG_HOST = "https://sampea.sites.tyashin.com";

const nextConfig = {
  images: {
    remotePatterns: [
      // Exact hosts only, never '**': a wildcard makes /_next/image an open proxy.
      { protocol: 'https' as const, hostname: 'website-api.tyashin.com' },
      { protocol: 'https' as const, hostname: '*.tyashin.com' },
      { protocol: 'https' as const, hostname: '*.thridify.com' },
    ],
  },
  // Type errors fail the build on purpose. (No eslint key: Next 16 removed
  // it and next build no longer lints.)
  typescript: { ignoreBuildErrors: false },
  env: {
    NEXT_PUBLIC_SITE_DOMAIN: process.env.NEXT_PUBLIC_SITE_DOMAIN || "sampea.sites.tyashin.com",
  },
  async redirects() {
    return [
      { source: '/products', destination: '/shop', permanent: true },
      { source: '/shop/:category', destination: '/shop', permanent: true },
    ];
  },
  async rewrites() {
    return [
      { source: '/brand-kit.css', destination: `${SLUG_HOST}/brand-kit.css` },
      { source: '/tyashin-runtime.js', destination: `${SLUG_HOST}/tyashin-runtime.js` },
      { source: '/sitemap.xml', destination: `${SLUG_HOST}/sitemap.xml` },
      { source: '/blog/rss.xml', destination: `${SLUG_HOST}/blog/rss.xml` },
      // The blog is platform-served. A preview runs on workers.dev with no
      // dispatch in front, so without these a link to /blog was a 404 there
      // (issue 123).
      { source: '/blog', destination: `${SLUG_HOST}/blog` },
      { source: '/blog/:path*', destination: `${SLUG_HOST}/blog/:path*` },
      { source: '/rss.xml', destination: `${SLUG_HOST}/rss.xml` },
      { source: '/feed', destination: `${SLUG_HOST}/feed` },
      { source: '/feed.xml', destination: `${SLUG_HOST}/feed.xml` },
    ];
  },
};

export default nextConfig;
