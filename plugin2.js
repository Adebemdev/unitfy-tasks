import { visit } from 'unist-util-visit';

/**
 * @import {root} from 'nlcst'
 * @import {Vfile} from 'vfile'
 */
export default function retextNotTabsNewlines() {
  /**
   * @param {Root} tree;
   * @param {Vfile} file;
   * @return {undefined}
   */

  return function (tree, file) {
    // return undefine
    visit(tree, 'WhiteSpaceNode', function (node) {
      console.log(node);
      // if (node.value.includes('\t')) {
      if (/\t/.test(node.value)) {
        file.message(
          'Unexpected tab character',
          node,
          'retext-no-tabs-newlines:tab',
        );
      }
      if (/[\r\n]/.test(node.value)) {
        file.message(
          'Unexpected newline character',
          node,
          'retext-no-tabs-newlines:newline',
        );
      }
    });
  };
}
