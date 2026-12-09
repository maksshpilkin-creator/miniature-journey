import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { publicDir, renderSite, root } from './site.mjs';

const pages = await renderSite();
const output = path.join(root, 'dist');
await rm(output, { recursive: true, force: true });
await cp(publicDir, output, { recursive: true });
for (const [route, html] of pages) {
  const directory = path.join(output, route);
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, 'index.html'), html);
}
await writeFile(path.join(output, '404.html'), pages.get('/404'));
console.log('Готово: ' + pages.size + ' страниц, изображения, стили и шрифты в dist/.');
