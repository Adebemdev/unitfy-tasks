import fs from 'node:fs/promises';
import { rehype } from 'rehype';
import rehypeSlug from './attributePlugin.js';

const document = await fs.readFile('input.html', 'utf8');

const file = await rehype()
  .data('settings', { fragment: true })
  .use(rehypeSlug)
  .process(document);

await fs.writeFile('output.html', String(file));
