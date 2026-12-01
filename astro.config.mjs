// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { subjects } from './src/data/subjects.ts';

// Override only when intentionally targeting a different hosting origin.
const site = process.env.SITE_URL || 'https://tharindu-dhanushka.github.io';
if (site && new URL(site).pathname !== '/') {
  throw new Error('SITE_URL must contain only the origin; base is configured separately.');
}
export default defineConfig({
  site,
  base: '/my-study-notes',
  trailingSlash: 'always',
  output: 'static',
  markdown: {
    processor: unified({ remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex] }),
  },
  integrations: [starlight({
    title: 'My Study Notes',
    description: 'Your University Study and Revision Hub',
    customCss: ['katex/dist/katex.min.css', './src/styles/custom.css'],
    routeMiddleware: './src/route-data.ts',
    sidebar: [
      { label: 'Home', slug: '' },
      { label: 'Short Notes', items: [
        { label: 'All subjects', slug: 'short-notes' },
        ...subjects.map(({slug, title, categories}) => ({
          label: title, collapsed: true, items: [
            { label: 'Overview', slug: 'short-notes/' + slug },
            ...categories.map((category) => ({
              label: category, collapsed: true,
              items: [{ autogenerate: { directory: 'short-notes/' + slug + '/' + category.toLowerCase() } }],
            })),
          ],
        })),
      ] },
      { label: 'Past Papers & Answers', slug: 'past-papers' },
    ],
  })],
});
