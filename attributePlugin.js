import { visit } from 'unist-util-visit';
import { toString } from 'hast-util-to-string';
import Slugger from 'github-slugger';
/**
 * @import {Root} from 'hast'
 */

/**
 * Add `id`s to headings.
 *
 * @return
 *
 * Transform
 */

export default function rehypeSlug() {
  /**
   * @param {Root} tree
   * @return {undefined}
   */
  return function (tree) {
    visit(tree, 'element', (node) => {
      const slugger = new Slugger();
      if (
        !node.properties.id &&
        (node.tagName === 'h1' ||
          node.tagName === 'h2' ||
          node.tagName === 'h3' ||
          node.tagName === 'h4' ||
          node.tagName === 'h5' ||
          node.tagName === 'h6')
      ) {
        const value = toString(node);
        const id = slugger.slug(value);
        node.properties.id = id;
      }
    });
  };
}
