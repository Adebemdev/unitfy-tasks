import fs from 'node:fs/promises';
import { remark } from 'remark';
// import remarkPluginToIncreaseHeadings from './remarkPluginToIncreaseHeadings.js';
import remarkGemoji from './remarkGEmoji.js';
const document = await fs.readFile('input-2.html', 'utf8');

const file = await remark().use(remarkGemoji).process(document);

await fs.writeFile('output-2.html', String(file));
