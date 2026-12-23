import { visit } from 'unist-util-visit';
/**
 * @import {Root} from 'mdast';
 */

export default function remarkPluginToIncreaseHeadings() {
  /**
   * @import {Root} tree
   * @return {undefined}
   */

  return function (tree) {
    visit(tree, 'heading', (node) => {
      console.log(node);
      if (node.type === 'heading') {
        node.depth++;
      }
      console.log(node);
    });
  };
}
