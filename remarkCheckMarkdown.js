import { remark } from 'remark';
import remarkPresetLintConsistent from 'remark-preset-lint-consistent';
import remarkpresetLintRecommanded from 'remark-preset-lint-recommended';
import { reporter } from 'vfile-reporter';

const file = await remark()
  .use(remarkPresetLintConsistent)
  .use(remarkpresetLintRecommanded)
  .process('1) Hello, _Jupiter_ and *Neptune*!');
console.error(reporter(file));
