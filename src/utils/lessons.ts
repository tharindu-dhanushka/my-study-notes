import type { CollectionEntry } from 'astro:content';

type LessonEntry = Pick<CollectionEntry<'docs'>, 'id' | 'data' | 'filePath'>;
const filenames = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });

/** Use file location for membership, and collection id for the public URL.
 * This also supports lessons with a custom frontmatter slug. */
export function contentPath(entry: LessonEntry): string {
  const path = (entry.filePath ?? entry.id).replaceAll('\\', '/');
  const marker = 'src/content/docs/';
  const start = path.lastIndexOf(marker);
  return (start < 0 ? path : path.slice(start + marker.length))
    .replace(/\.(?:md|mdx|markdown|mdown|mkdn|mkd|mdwn)$/i, '');
}

export function categoryLessons<T extends LessonEntry>(entries: T[], subject: string, category: string): T[] {
  const prefix = `short-notes/${subject}/${category}/`;
  return entries.filter((entry) => {
    const path = contentPath(entry);
    return path.startsWith(prefix)
      && !/(?:^|\/)index$/i.test(path)
      && !path.split('/').some((part) => /^[_.]/.test(part))
      && !entry.data.draft
      && !entry.data.sidebar?.hidden;
  }).sort((a, b) => {
    const aOrder = a.data.sidebar?.order ?? Infinity;
    const bOrder = b.data.sidebar?.order ?? Infinity;
    if (aOrder !== bOrder) return aOrder < bOrder ? -1 : 1;
    const aPath = contentPath(a), bPath = contentPath(b);
    return filenames.compare(aPath, bPath) || (aPath < bPath ? -1 : aPath > bPath ? 1 : 0);
  });
}

export function docsHref(id: string, base: string): string {
  const slug = id.replace(/^\/+|\/+$/g, '').replace(/(?:^|\/)index$/, '');
  return `${base.replace(/\/$/, '')}/${slug ? slug.split('/').map(encodeURIComponent).join('/') + '/' : ''}`;
}
