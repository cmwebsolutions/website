import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { execSync } from 'child_process';
import { existsSync } from 'fs';

// The plan pages are built from shared prices and components, so a change to
// any of these is a change to every plan page.
const planPageSources = ['src/data/plans.ts', 'src/components/plans', 'src/components/PlanTable.astro'];

/**
 * Get the last commit date for a page's source files.
 * Returns an ISO 8601 date string, or undefined if unavailable.
 */
function getLastMod(url) {
  const pathname = new URL(url).pathname.replace(/\/+$/, '') || '/';

  const staticPages = {
    '/': 'src/pages/index.astro',
    '/about': 'src/pages/about.astro',
    '/blog': 'src/pages/blog/index.astro',
    '/contact': 'src/pages/contact.astro',
    '/managed-website-plan': 'src/pages/managed-website-plan.astro',
    '/plans': ['src/pages/plans.astro', ...planPageSources],
    '/plans/static': ['src/pages/plans/static.astro', ...planPageSources],
    '/plans/retainer': ['src/pages/plans/retainer.astro', ...planPageSources],
    '/privacy': 'src/pages/privacy.astro',
    '/services': 'src/pages/services.astro',
    '/terms': 'src/pages/terms.astro',
    '/websites': 'src/pages/websites.astro',
    '/work': 'src/pages/work.astro',
  };

  let file = staticPages[pathname];

  if (!file && pathname.startsWith('/blog/')) {
    const slug = pathname.replace('/blog/', '');
    // Category pages all come from the [category].astro template
    file = slug.includes('/')
      ? 'src/pages/blog/category/[category].astro'
      : `src/content/blog/${slug}.mdx`;
  }

  // Pages not listed above: fall back to the matching file in src/pages,
  // so a new page still gets a lastmod if it's missed from the list.
  if (!file) {
    file = [`src/pages${pathname}.astro`, `src/pages${pathname}/index.astro`].find((candidate) => existsSync(candidate));
  }

  if (!file) return undefined;

  // One path or several: git gives the most recent commit touching any of them.
  const paths = (Array.isArray(file) ? file : [file]).map((path) => `"${path}"`).join(' ');

  try {
    return execSync(`git log -1 --format=%cI -- ${paths}`, {
      encoding: 'utf-8',
      timeout: 3000,
    }).trim();
  } catch {
    return undefined;
  }
}

// https://astro.build/config
export default defineConfig({
  site: 'https://www.ellveren.com',
  trailingSlash: 'never',
  redirects: {
    '/services/managed-website-plan': '/managed-website-plan',
  },
  vite: {
    resolve: {
      alias: [
        // @formspree/ajax's "browser" field points at a global IIFE with no exports.
        // Resolve the ESM build so `import { initForm }` keeps working.
        { find: /^@formspree\/ajax$/, replacement: '@formspree/ajax/dist/index.mjs' },
      ],
    },
  },
  integrations: [
    mdx(),
    sitemap({
      serialize(item) {
        const lastmod = getLastMod(item.url);
        if (lastmod) item.lastmod = lastmod;
        return item;
      },
    }),
  ],
});