import test from 'node:test';
import assert from 'node:assert/strict';
import { categoryLessons, docsHref } from '../src/utils/lessons.ts';

const prefix = 'short-notes/example/theory/';
const entry = (name, data = {}, id = prefix + name) => ({
  id, filePath: `src/content/docs/${prefix}${name}.md`,
  data: { title: name, ...data },
});

test('sorts by explicit order, then numeric filename, without mutating the collection', () => {
  const entries = [entry('10-last'), entry('02-second'),
    entry('03-tie', { sidebar: { order: 1 } }), entry('02-tie', { sidebar: { order: 1 } }),
    entry('01-first', { sidebar: { order: 0 } })];
  const original = [...entries];
  assert.deepEqual(categoryLessons(entries, 'example', 'theory').map((item) => item.data.title),
    ['01-first', '02-tie', '03-tie', '02-second', '10-last']);
  assert.deepEqual(entries, original);
});

test('excludes overviews, drafts, hidden files, unrelated categories and subjects', () => {
  const entries = [entry('lesson'), entry('index'), entry('unit/index'),
    entry('draft', { draft: true }), entry('hidden', { sidebar: { hidden: true } }),
    entry('_internal'), entry('.private'), entry('_private/lesson'),
    { ...entry('other'), filePath: 'src/content/docs/short-notes/other/theory/lesson.md' },
    { ...entry('practical'), filePath: 'src/content/docs/short-notes/example/practical/lesson.md' },
    { ...entry('subject'), filePath: 'src/content/docs/short-notes/example/index.md' },
  ];
  assert.deepEqual(categoryLessons(entries, 'example', 'theory').map((item) => item.data.title), ['lesson']);
  assert.deepEqual(categoryLessons(entries, 'empty', 'theory'), []);
});

test('uses source location for category membership, including nested MDX and custom slugs', () => {
  const custom = { ...entry('nested/lesson', {}, 'custom-route'),
    filePath: 'D:\\notes\\src\\content\\docs\\short-notes\\example\\theory\\nested\\lesson.mdx' };
  assert.deepEqual(categoryLessons([custom], 'example', 'theory'), [custom]);
  assert.equal(docsHref(custom.id, '/my-study-notes/'), '/my-study-notes/custom-route/');
  assert.equal(docsHref('short-notes/example/theory/a topic', '/my-study-notes'),
    '/my-study-notes/short-notes/example/theory/a%20topic/');
});
