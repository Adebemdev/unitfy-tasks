import { visit } from 'unist-util-visit';
/**
 * @import {root} from 'nlcst'
 * @import {Vfile} from 'vfile'
 */

export default function retextSentenceSpacing() {
  /**
   * @param {Root} tree;
   * @param {Vfile} file;
   * @return {undefined}
   */
  return function (tree, file) {
    visit(tree, 'ParagraphNode', function (node) {
      // console.log(node);

      let index = -1;
      while (++index < node.children.length) {
        const previous = node.children[index - 1];
        const child = node.children[index];
        const next = node.children[index + 1];

        if (
          previous &&
          next &&
          previous.type === 'SentenceNode' &&
          child.type === 'WhiteSpaceNode' &&
          next.type === 'SentenceNode' &&
          child.value.length !== 1
        ) {
          file.message(
            'Unexpected `' +
              child.value.length +
              '` spaces between sentences, expected `1` space',
            child,
          );
        }
      }
    });
  };
}
