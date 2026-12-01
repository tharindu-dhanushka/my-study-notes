# My Study Notes

A minimal university examination preparation and short-note revision website built with Astro, Starlight, Markdown/MDX, and CSS. It produces static HTML for GitHub Pages, without a backend, database, authentication, or frontend framework.

Batch 1 establishes the website and subject architecture. Batch 2 adds automatic lesson listings and category counts from the content collection. Empty categories retain a coming-soon message; populated categories display their lessons automatically. Past Papers & Answers remains a separate section marked coming soon.

## Installation and commands

Use Node.js 22.23.4 or later, and npm. Run from the project root:

```sh
npm ci
npm run dev -- --background
npm run astro -- dev status
npm run astro -- dev logs
npm run astro -- dev stop
npm run build
npm run verify
npm run test:lessons
npm run preview
```

Open `http://localhost:4321/my-study-notes/` (use the port printed by Astro if different). Development uses the background server; manage it with the status, logs, and stop commands above. Preview serves `dist/`; stop preview with Ctrl+C.

On Windows PowerShell, use `npm.cmd` if execution policy blocks `npm.ps1`. If the npm wrapper hangs, run `node "C:/Program Files/nodejs/node_modules/npm/bin/npm-cli.js"` with the same arguments.

The production build generates the Pagefind search index. Test search using preview rather than development mode. `npm run verify` checks production HTML, internal links, assets, formatting, and navigation structure; visual/browser interactions need separate testing.

## Folder structure

```text
my-study-notes/
|-- AGENTS.md
|-- README.md
|-- astro.config.mjs
|-- package.json
|-- package-lock.json
|-- tsconfig.json
|-- public/favicon.svg
|-- scripts/verify-build.mjs
|-- scripts/lessons.test.mjs
|-- src/
|   |-- assets/formatting-flow.svg
|   |-- components/SubjectCards.astro
|   |-- components/SubjectOverview.astro
|   |-- components/CategoryOverview.astro
|   |-- components/LessonList.astro
|   |-- utils/lessons.ts
|   |-- data/subjects.ts
|   |-- styles/custom.css
|   |-- content.config.ts
|   |-- route-data.ts
|   `-- content/docs/
|       |-- index.mdx
|       |-- formatting-demo.md
|       |-- short-notes/
|       |   |-- index.md
|       |   |-- it-3113-kbs/    # index.mdx, theory/index.mdx, practical/index.mdx
|       |   |-- it-3122-cs/    # index.mdx, lessons/index.mdx
|       |   |-- it-1233-mcc/   # index.mdx, theory/index.mdx, practical/index.mdx
|       |   |-- it-3143-dip/   # index.mdx, theory/index.mdx, practical/index.mdx
|       |   |-- it-3152-sqa/   # index.mdx, lessons/index.mdx
|       |   |-- it-2133-awp/   # index.mdx, practical/index.mdx
|       |   `-- it-2153-cg/   # index.mdx, theory/index.mdx
|       `-- past-papers/index.md
`-- templates/
    |-- theory-note.md
    `-- practical-note.md
```

`subjects.ts` is the ordered registry shared by homepage cards and sidebar configuration. Starlight loads Markdown/MDX through `src/content.config.ts`; category sidebar links are generated from their folders. `route-data.ts` limits Previous/Next to the current category and opens active groups. Starlight supplies the table of contents, active-page indication, mobile menu, themes, callouts, syntax highlighting, code copy buttons, and search.

## Add a lesson

1. Copy the appropriate file from `templates/` into an existing category, for example `src/content/docs/short-notes/it-3113-kbs/theory/01-topic-name.md`.
2. Set a descriptive `title`, short `description`, and numeric `sidebar.order`. Use unique order values `1`, `2`, `3`, etc. for the teaching sequence. Category overviews use `0`.
3. Replace template prompts with supplied content. Begin body headings at `##`; Starlight supplies the page's `h1`.
4. Build and verify. The lesson automatically joins the category lesson list, subject category count, sidebar, search index, table of contents, and category-specific Previous/Next sequence. No overview or sidebar configuration change is required.

Subject/category overviews are thin MDX wrappers around `SubjectOverview.astro` and `CategoryOverview.astro`. Both read the `docs` content collection and share `categoryLessons()` in `src/utils/lessons.ts`; `LessonList.astro` renders compact, numbered, fully clickable rows with the frontmatter title and optional description. Lesson numbers indicate position in the sorted list.

Listings sort by numeric `sidebar.order` first, then naturally by filename/path (for example `02-topic` before `10-topic`) for ties and unordered files. Unordered lessons follow explicitly ordered lessons. Category/subject index pages, `draft: true`, `sidebar.hidden: true`, and files/folders beginning with `_` or `.` are excluded. Hidden and draft lessons do not contribute to counts. Membership follows the source folder; links use the collection ID so custom frontmatter slugs work too.

The placeholder disappears automatically when a category gains its first visible lesson. This is a static website: publishing new files later still requires a fresh production build. `npm run test:lessons` checks ordering, filtering, nested lessons, and URL handling; `npm run verify` also checks generated category rows, empty states, subject counts, and links.

Use Markdown lists, tables, language-labelled code fences, and Starlight `:::note`, `:::tip`, and `:::caution` blocks. Use `$a^2$` for inline math and `$$` on separate lines for display math. Remark parses the notation and KaTeX renders it at build time; styles and fonts are bundled locally. MDX also supports these features and can import Astro/Starlight components when needed.

Use page links such as `/my-study-notes/short-notes/it-3113-kbs/theory/01-topic-name/`, including the repository prefix and trailing slash. Do not link to source `.md` filenames. In Astro components derive the prefix from `import.meta.env.BASE_URL`.

## Images and diagrams

Put publishable images in `src/assets/` and reference them relative to the Markdown file. For a lesson inside a category:

```md
![A clear description of the diagram.](../../../../../assets/example-diagram.png)
```

Astro resolves and bundles these images. Static files in `public/` are copied as-is; reference them with `/my-study-notes/...`. Provide meaningful alt text and keep diagrams legible in both themes. Responsive styles constrain images and let wide tables, code, and display formulas scroll inside the content column.

The temporary formatting page is at `/my-study-notes/formatting-demo/`. It sits outside subject lessons and is excluded from search and the subject sidebar. It can be removed after formatting validation; update the verification script if removing it.

## Prepare for GitHub Pages

The repository base is `/my-study-notes/` in `astro.config.mjs`. The GitHub username is intentionally unspecified. Before deployment, set `SITE_URL` to your GitHub Pages origin, for example `https://YOUR-USERNAME.github.io`, without the repository path. The config combines the origin with the separate `base`.

PowerShell example:

```powershell
$env:SITE_URL = 'https://YOUR-USERNAME.github.io'
npm.cmd run build
npm.cmd run verify
npm.cmd run preview
```

Alternatively, set the final `site` value directly in `astro.config.mjs`. Set the origin before building in a future CI workflow. Without it, local builds intentionally omit the sitemap and cannot generate final canonical URLs.

When deployment is authorized later, configure GitHub Pages to publish the contents of `dist/` using an Astro-compatible GitHub Actions workflow. Include `_astro/` and `pagefind/`. Do not nest `dist/` inside another `my-study-notes/` directory: GitHub Pages supplies the repository URL prefix. No deployment workflow or publication is performed in Batch 1.

Git ignores `node_modules/`, `dist/`, `.astro/`, local environment files, PDFs, and designated private lecture folders. Keep private material out of `src/content/docs`, `src/assets`, and `public` too: Git ignores do not prevent Astro from publishing files copied into a public source directory.

## Manual testing

After building and verifying, start preview and open `/my-study-notes/`:

1. Follow Start Studying, all seven subject cards, every category link, and Past Papers & Answers. Confirm Home/site-title links return home.
2. Search for `KBS`, `SQA`, and `Coming Soon`. Open a result and confirm its URL retains `/my-study-notes/`. The formatting demo should not appear.
3. Select Light, Dark, and Auto (system) themes. Inspect text, cards, tables, callouts, code, and formulas.
4. At 375px, 768px, and desktop widths, check the mobile menu, active subject expansion, reading layout, and scrolling inside wide tables/code/formulas. The whole page should not scroll sideways.
5. On the formatting demo, use the code copy button, heading/table-of-contents links, and expandable answer. Check images and keyboard focus.
6. After adding lessons, confirm numeric ordering and category-specific Previous/Next. The category overview has no previous lesson; the last lesson has no next lesson.

Automated HTML checks do not establish visual/browser behavior; record those checks separately.

Reference: [Astro documentation](https://docs.astro.build) and [Starlight documentation](https://starlight.astro.build).
