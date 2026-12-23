import { visit } from 'unist-util-visit';
import { u } from 'unist-builder';

/**
 *  @import {root} from 'nlcst'
 * @import {Vfile} from 'vfile'
 */
export default function remarkNewlinesToBrs() {
  /**
   * @param {Root} tree;
   * @param {Vfile} file;
   * @return {undefined}
   */
  return function (tree, file) {
    visit(tree, 'text', function (node, index, parent) {
      console.log(node);
      if (!parent || typeof index !== 'number' || !node.value.includes('\n')) {
        return;
      }

      if (node.value.includes('\n')) {
        // Split the text in newlines
        const parts = node.value.split('\n');
        const newNodes = [];
        parts.forEach((part, i) => {
          if (part) {
            newNodes.push(u('text', part));
          }
          if (i < parts.length - 1) {
            // newNodes.push(u('element', { tagName: 'br' }, []));
            newNodes.push({
              type: 'element',
              tagName: 'br',
              properties: {},
              children: [],
            });
          }
        });
        parent.children.splice(index, 1, ...newNodes);
        return index + replacement.length;
      }
    });
  };
}
