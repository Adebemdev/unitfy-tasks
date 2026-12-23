// import fs from 'node:fs/promise';
import { readFile, writeFile } from 'node:fs/promises';
import rehypeStringify from 'rehype-stringify';
import remarkParse from 'remark-parse';
import remarkText from 'remark-retext';
import remarkRehype from 'remark-rehype';
import rehypeDocument from 'rehype-document';
import rehypeFormat from 'rehype-format';
import rehypeSlug from 'rehype-slug';
import rehypeToc from 'remark-toc';
import retextEnglish from 'retext-english';
import retextIndefiniteArticle from 'retext-indefinite-article';
import { read, write } from 'to-vfile';
import { reporter } from 'vfile-reporter';
import { unified } from 'unified';

// const document = await readFile('example.md', 'utf8');

const file = await read('example.md');

const processor = await unified()
  .use(remarkParse) // to read Markdown
  .use(remarkText, unified().use(retextEnglish).use(retextIndefiniteArticle))
  .use(rehypeToc) // to give Markdown content.
  .use(remarkRehype) // to convert to HTML syntax
  .use(rehypeSlug) // perform the same task as the toc
  .use(rehypeDocument, { title: 'Pluto' }) // give the content proper html structure
  .use(rehypeFormat)
  .use(rehypeStringify) // to output HTML text
  // .process(document);
  .process(file);

// console.log(String(file));
console.error(reporter(file));
file.extname = '.html';
await write(file);

// const html = String(file);

// async function saveFile() {
//   try {
//     await writeFile('example.html', html, 'utf8');
//     console.log('File saved successfully! as a makeup language');
//   } catch (err) {
//     console.log(`Error writing file: ${err}`);
//   }
// }

// saveFile();

// console.log('Hello Bem');
