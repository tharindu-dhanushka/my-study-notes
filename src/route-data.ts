import { defineRouteMiddleware } from '@astrojs/starlight/route-data';

export const onRequest = defineRouteMiddleware((context) => {
  const route = context.locals.starlightRoute;
  const category = context.url.pathname.match(
    /\/short-notes\/[^/]+\/(?:theory|practical|lessons)\//,
  );
  const prefix = category
    ? context.url.pathname.slice(0, category.index! + category[0].length)
    : undefined;

  // Retain Starlight's generated lesson ordering; stop at category boundaries.
  for (const direction of ['prev', 'next'] as const) {
    const link = route.pagination[direction];
    if (!prefix || !link?.href.startsWith(prefix)) {
      route.pagination[direction] = undefined;
    }
  }

  // Open the active subject/category while keeping unrelated groups collapsed.
  const visit = (entries: typeof route.sidebar): boolean => {
    let active = false;
    for (const entry of entries) {
      if (entry.type === 'link') {
        active = entry.isCurrent || active;
      } else {
        const containsCurrent = visit(entry.entries);
        entry.collapsed = !containsCurrent;
        active = containsCurrent || active;
      }
    }
    return active;
  };
  visit(route.sidebar);
});
