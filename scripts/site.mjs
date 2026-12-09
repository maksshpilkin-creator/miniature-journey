import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { createViews, escape } from '../src/components.mjs';

export const root = fileURLToPath(new URL('../', import.meta.url));
export const publicDir = path.join(root, 'public');
const source = path.join(root, 'src');

export async function renderSite(requestedRoute) {
  const [business, catalog, works] = await Promise.all(['business', 'catalog', 'works'].map(async name =>
    JSON.parse(await readFile(path.join(source, 'data', name + '.json'), 'utf8'))));
  const { base, views, services, photos } = createViews(business, catalog, works);
  const files = new Map();

  function expand(file, context) {
    if (!files.has(file)) files.set(file, readFile(path.join(source, file + '.html'), 'utf8'));
    return files.get(file).then(async input => {
      const tokens = [...new Set(input.match(/\{\{[\w.:-]+\}\}/g))];
      const values = await Promise.all(tokens.map(async token => {
        const key = token.slice(2, -2);
        if (key.includes(':')) {
          const [type, name] = key.split(':');
          const folder = { include: 'partials', section: 'sections' }[type];
          if (!folder) throw new Error('Неизвестный тип шаблона: ' + type);
          return expand(folder + '/' + name, context);
        }
        if (Object.hasOwn(context.html, key)) return context.html[key];
        const value = key.split('.').reduce((result, part) => result?.[part], context);
        if (value == null) throw new Error(file + ': отсутствует ' + key);
        return escape(value);
      }));
      const lookup = new Map(tokens.map((token, index) => [token, values[index]]));
      return input.replace(/\{\{[\w.:-]+\}\}/g, token => lookup.get(token));
    });
  }

  const pages = new Map();
  async function add(route, page, title, item, html, description = business.description) {
    if (requestedRoute && requestedRoute !== route) return;
    const context = { business, page, title, item, description, html: { ...base, ...html } };
    context.html.content = await expand('pages/' + page, context);
    pages.set(route, await expand('layout', context));
  }
  await add('/', 'home', business.name + ' в Санкт-Петербурге', null, views.home());
  for (const [page, title] of Object.entries({
    services: 'Услуги детейлинга', pricing: 'Цены', gallery: 'Галерея', book: 'Запись на детейлинг',
    '404': 'Страница не найдена', 'design-system': 'Дизайн-система'
  })) {
    if (!requestedRoute || requestedRoute === '/' + page) {
      await add('/' + page, page, title + ' | ' + business.brand, null, views[page]());
    }
  }
  for (const item of services) {
    const route = '/services/' + item.slug;
    if (!requestedRoute || requestedRoute === route) {
      await add(route, 'service', item.name + ' | ' + business.brand, item, views.service(item), item.description);
    }
  }
  for (const item of photos) {
    const route = '/gallery/' + item.slug;
    if (!requestedRoute || requestedRoute === route) {
      await add(route, 'photo', item.name + ' | ' + business.brand, item, views.photo(item), item.description);
    }
  }
  return pages;
}
