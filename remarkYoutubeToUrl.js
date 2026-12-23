import { visit } from 'unist-util-visit';
/***
 * @import {Root} from 'mdast'
 */

export default function remarkYoutubeToUrl() {
  /**
   * @import {Root} tree
   * @return {string}
   */

  const pattern = /\{\{youtube:([^}\s]+)\}\}/g;
  return function (tree) {
    visit(tree, 'text', (node, index, parent) => {
      if (!parent || index === undefined) return;

      const matches = [...node.value.matchAll(pattern)];
      if (matches.length === 0) return;

      let replacements = []; // store the node values inside here.
      let lastIndex = 0; //

      for (let match of matches) {
        const [fullMatch, id] = match;
        const start = match.index;

        if (start > lastIndex) {
          replacements.push({
            type: 'text',
            value: node.value.slice(lastIndex, start),
          });
        }
        const url = new URL('https://www.youtube.com/watch');
        url.searchParams.set('v', id);
        replacements.push({
          type: 'text',
          value: url.toString(),
        });
        lastIndex = start + fullMatch.length;
      }

      if (lastIndex < node.value.length) {
        replacements.push({
          type: 'text',
          value: node.value.slice(lastIndex),
        });
      }

      parent.children.splice(index, 1, ...replacements);
      return index + replacements.length;
    });
  };
}
