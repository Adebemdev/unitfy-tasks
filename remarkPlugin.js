import rehypeString from 'rehype-stringify';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import { unified } from 'unified';

const file = await unified()
  .use(remarkParse)
  .use(remarkRehype)
  .use(rehypeString)
  .process('# Hello, *Mercury*!');

console.log(String(file));
