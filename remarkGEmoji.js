// import { visit } from 'unist-util-visit';
import { findAndReplace } from 'mdast-util-find-and-replace';
import { nameToEmoji } from 'gemoji';

/**
 * @import {Root} from 'mdast'
 */
/**
 * Turn gemoji shortcodes (`:+1:`) into emoji (`🌚`)
 *
 * @returns
 *  Transform
 */

export default function remarkGemoji() {
  /**
   * @param {Root} tree
   * @return {undefined}
   */

  return function (tree) {
    findAndReplace(tree, [
      /:(\+1|[-\w]+):/g,
      /**
       * @param {string} _
       * @param {string} $1
       * @return {string | false}
       */
      function (_, $1) {
        // console.log(arguments);
        return Object.hasOwn(nameToEmoji, $1) ? nameToEmoji[$1] : false;
      },
    ]);
  };
}
