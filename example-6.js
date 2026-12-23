import fs from 'node:fs/promises';
import rehypeParse from 'rehype-parse';
import rehypeFormat from 'rehype-format';
import rehypeStringify from 'rehype-stringify';
import { unified } from 'unified';
import remarkYoutubeToUrl from './remarkYoutubeToUrl.js';

const document = await fs.readFile('task.md', 'utf8');

const file = await unified()
  .use(rehypeParse)
  .use(remarkYoutubeToUrl)
  .use(rehypeFormat)
  .use(rehypeStringify)
  .process(document);

console.log(String(file));

await fs.writeFile('outTask.md', String(file));
