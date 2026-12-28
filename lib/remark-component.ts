import fs from "node:fs";
import path from "node:path";
import { visit } from "unist-util-visit";

import type { UnistNode, UnistTree } from "@/types/unist";

export function remarkComponent() {
  return async (tree: UnistTree) => {
    visit(tree, (node: UnistNode, index, parent) => {
      if (node.name !== "ComponentSource") return;

      const src = getNodeAttributeByName(node, "src")?.value as
        | string
        | undefined;

      if (!src) return;

      try {
        const filePath = path.join(process.cwd(), src);

        const source = fs.readFileSync(filePath, "utf8");

        const title = getNodeAttributeByName(node, "title");
        const showLineNumbers = getNodeAttributeByName(node, "showLineNumbers");

        const codeBlock = {
          type: "code",
          lang: path.extname(filePath).slice(1),
          meta: [
            title ? `title="${title.value}"` : "",
            showLineNumbers ? "showLineNumbers" : "",
          ]
            .filter(Boolean)
            .join(" "),
          value: source,
        };

        if (parent && typeof index === "number") {
          parent.children.splice(index, 1, codeBlock);
        }
      } catch (err) {
        console.error(err);
      }
    });
  };
}

function getNodeAttributeByName(node: UnistNode, name: string) {
  return node.attributes?.find((attr) => attr.name === name);
}
