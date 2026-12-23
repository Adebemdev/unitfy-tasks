import fs from 'node:fs/promises';
import { retext } from 'retext';
import { remark } from 'remark';
import retextNotTabsNewlines from './plugin2.js';
import remarkNewlinesToBrs from './plugin3.js';
import { reporter } from 'vfile-reporter';

const document = await fs.readFile('example.md', 'utf8');

const file = await remark().use(remarkNewlinesToBrs).process(document);
console.error(reporter(file));
console.log(file.value);
