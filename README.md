# My Study Notes

A minimal university examination preparation and short-note revision website built with Astro, Starlight, Markdown/MDX, and CSS. It produces static HTML for GitHub Pages, without a backend, database, authentication, or frontend framework.

Batch 1 establishes the website and subject architecture. Batch 2 adds automatic lesson listings and category counts from the content collection. Batch 3 prepares GitHub Pages deployment. Empty categories retain a coming-soon message; populated categories display their lessons automatically. Past Papers & Answers remains a separate section marked coming soon.

Production website: [My Study Notes](https://tharindu-dhanushka.github.io/my-study-notes/).

## Installation and commands

Use Node.js 24 LTS and npm, matching CI (Astro requires Node.js 22.23.4 or later). Run from the project root:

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
|-- .github/workflows/deploy.yml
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
4. Run `npm run build`, `npm run verify`, and `npm run test:lessons`, then check the production preview. The lesson automatically joins the category lesson list, subject category count, sidebar, search index, table of contents, and category-specific Previous/Next sequence. No overview or sidebar configuration change is required.
5. When ready, commit the supplied lesson and publishable assets and push to `main` yourself. The deployment workflow rebuilds and publishes the updated site automatically.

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

## GitHub Pages deployment

Repository: `tharindu-dhanushka/my-study-notes`. Production branch: `main`.
Production URL: https://tharindu-dhanushka.github.io/my-study-notes/

`astro.config.mjs` defaults `site` to `https://tharindu-dhanushka.github.io`, with `base: '/my-study-notes'`, static output, and trailing slashes. Existing Starlight and math settings are preserved. `SITE_URL` remains an optional origin-only override for intentional alternate hosting; normal local builds need no environment file or variable. The workflow explicitly uses the production origin.

One-time GitHub setup:

1. In the repository's **Settings → Pages → Build and deployment**, select **GitHub Actions** as the source. No publishing branch or `gh-pages` branch is needed.
2. In **Settings → Actions → General**, ensure Actions is enabled and repository/organization policy allows `actions/checkout`, `actions/deploy-pages`, `withastro/action`, and the official Astro action's nested actions. The workflow declares its required token permissions; no personal access token or deployment secret is needed.
3. If the `github-pages` environment has deployment branch rules, allow `main`. Configure any required reviewers intentionally; they will pause deployments pending approval. Leave the custom domain empty for this URL and enable **Enforce HTTPS** when available.
4. Review and commit these changes yourself, then push to `main`. Watch **Actions → Deploy to GitHub Pages** for the build and deployment results. Alternatively, choose **Run workflow** with branch `main` after the workflow exists on the default branch.

`.github/workflows/deploy.yml` runs on pushes to `main` and manual dispatch. It uses `actions/checkout@v7`, `withastro/action@v6` with Node 24, and `actions/deploy-pages@v5`, following the [official Astro GitHub Pages guide](https://docs.astro.build/en/guides/deploy/github/). The Astro action detects npm from the committed `package-lock.json`, installs dependencies, builds, and uploads the Pages artifact. Its custom build command first runs `npm ci` to enforce the exact lockfile, then runs the build, production verifier, and lesson tests before upload. This intentionally replaces the action's initial install before building.

The build also rejects any lockfile changes made by the initial install. The deployment job requires a successful build and `main`, uses the `github-pages` environment, and receives `pages: write` and `id-token: write`. Build checkout has `contents: read`. The `github-pages` concurrency group serializes runs without canceling an active deployment. Manual runs from other branches can validate a build but cannot deploy.

The artifact contains the contents of `dist/`, including `_astro/`, local KaTeX fonts, and `pagefind/`. Do not nest it inside another `my-study-notes/` folder: GitHub Pages supplies the repository URL prefix. Do not commit build output. Preparing this workflow does not deploy the website; publication begins only when you push or manually run it.

Git ignores `node_modules/`, `dist/`, `.astro/`, local environment files, PDFs, and designated private lecture folders. Keep private material out of `src/content/docs`, `src/assets`, and `public` too: Git ignores do not prevent Astro from publishing files copied into a public source directory.

### Deployment troubleshooting

- **Dependency/build failure:** inspect the failing Actions step. Use Node 24, run `npm ci`, and repeat the build and both checks locally. Commit `package-lock.json` with intentional dependency changes; do not delete it to bypass a mismatch.
- **Deployment permission or environment failure:** confirm Pages uses GitHub Actions, the relevant actions are permitted, and `github-pages` allows `main`. Approve the run if your environment requires reviewers. Preserve the workflow's Pages/OIDC permissions.
- **404 or missing styles/images:** use the full production URL including `/my-study-notes/`. Keep `site` as the origin and `base` as the repository path. Check that local `SITE_URL` has no stale override. Confirm internal/public asset links include the base, run `npm run verify`, and ensure the artifact root contains `index.html`, `_astro/`, and `pagefind/`.
- **Search missing or stale:** build and preview production output; development does not generate the index. Confirm the latest deployment succeeded and includes `pagefind/`, then refresh the browser cache.
- **New lesson missing:** check its existing subject/category folder, valid frontmatter, unique numeric order, and draft/hidden settings; run the checks and push the source to `main`. A new deployment is required.
- **Run queued or website unchanged:** inspect Actions concurrency, environment approvals, and the latest deployment commit. Wait for the current run to finish; use a manual run on `main` to retry after fixing the cause.

## Manual testing

After building and verifying, start preview and open `/my-study-notes/`:

1. Follow Start Studying, all seven subject cards, every category link, and Past Papers & Answers. Confirm Home/site-title links return home.
2. Search for `KBS`, `SQA`, and `Coming Soon`. Open a result and confirm its URL retains `/my-study-notes/`. The formatting demo should not appear.
3. Select Light, Dark, and Auto (system) themes. Inspect text, cards, tables, callouts, code, and formulas.
4. At 375px, 768px, and desktop widths, check the mobile menu, active subject expansion, reading layout, and scrolling inside wide tables/code/formulas. The whole page should not scroll sideways.
5. On the formatting demo, use the code copy button, heading/table-of-contents links, and expandable answer. Check images and keyboard focus.
6. After adding lessons, confirm numeric ordering and category-specific Previous/Next. The category overview has no previous lesson; the last lesson has no next lesson.

Automated HTML checks do not establish visual/browser behavior; record those checks separately.

Batch 3 validation (2026-12-01): a clean lockfile install, production build, `npm run verify`, and all three lesson tests passed. Verification covered 54 HTML pages, 4,470 internal link/asset references, seven subjects, ten categories, lesson listings/counts, pagination boundaries, rendered math/images, theme/menu markup, production Pagefind searches, canonical/sitemap URLs, CSS fonts/images, and private-file exclusion from the output. Workflow YAML parsing and Git exclusion checks passed; no package or lockfile changes were needed. Local checks used Node 26.13.0/npm 11.21.0; CI is configured for Node 24. The build emits a non-fatal missing `docs → 404` content-entry warning while successfully generating Starlight's `404.html`. Visual layout and interactive theme/menu/search/clipboard checks were not repeated in this batch; the existing manual test results were supplied by the user. GitHub-hosted execution and the live deployment remain untested until the workflow is pushed and run. No deployment, commit, or push was performed.

Reference: [Astro documentation](https://docs.astro.build) and [Starlight documentation](https://starlight.astro.build).
