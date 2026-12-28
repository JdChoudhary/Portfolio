import { visit } from "unist-util-visit";

import type { UnistNode, UnistTree } from "@/types/unist";

/**
 * Markdown wraps a standalone image in a `<p>`. The image component renders a
 * `figure`/zoom wrapper with block elements, which is not valid inside `<p>`.
 * This turns a paragraph whose only child is an image into a `<div>`.
 */
export function rehypeUnwrapImageParagraph() {
  return (tree: UnistTree) => {
    visit(tree, "element", (node: UnistNode, index, parent) => {
      if (node.tagName !== "p" || !parent || typeof index !== "number") {
        return;
      }

      const children = (node.children ?? []).filter(
        (child) => !(child.type === "text" && !child.value?.trim()),
      );

      if (
        children.length !== 1 ||
        children[0]?.type !== "element" ||
        children[0]?.tagName !== "img"
      ) {
        return;
      }

      parent.children[index] = {
        ...node,
        tagName: "div",
        properties: {
          ...node.properties,
          className: "not-prose",
        },
        children,
      };
    });
  };
}
