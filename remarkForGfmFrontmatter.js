import rehypeStringify from 'rehype-stringify';
import remarkFrontmatter from 'remark-frontmatter';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import remarkHype from 'remark-rehype';
import { unified } from 'unified';

const value = `---
layout: solar-system
---

# Hi ~~Mars~~Venus!
`;

const file = await unified()
  .use(remarkParse)
  .use(remarkFrontmatter)
  .use(remarkGfm)
  .use(remarkHype)
  .use(rehypeStringify)
  .process(value);

console.log(String(file));
