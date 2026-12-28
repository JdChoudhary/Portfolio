import { TECH_STACK } from "../data/tech-stack";
import type { TechStack as TechStackType } from "../types/tech-stack";
import { Panel, PanelHeader, PanelTitle } from "./panel";
import { PanelTitleCopy } from "./panel-title-copy";

const ID = "stack";

export function TechStack() {
  return (
    <Panel id={ID}>
      <PanelHeader>
        <PanelTitle>
          <a href={`#${ID}`}>Stack</a>
          <PanelTitleCopy id={ID} />
        </PanelTitle>
      </PanelHeader>

      <div className="-mx-4 space-y-1 pb-2">
        {Object.entries(groupByCategory(TECH_STACK)).map(
          ([category, items], index) => {
            const categoryId = `${ID}-${category
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/(^-|-$)/g, "")}`;

            return (
              <div
                key={category}
                id={categoryId}
                className="flex items-start gap-4 rounded-xl p-4 transition-colors duration-200 ease-out hover:bg-accent-muted"
              >
                <div
                  className="flex size-6 shrink-0 items-center justify-center rounded-md border border-muted-foreground/15 bg-muted font-mono text-xs text-muted-foreground ring-1 ring-line ring-offset-1 ring-offset-background select-none"
                  aria-hidden
                >
                  {(index + 1).toString().padStart(2, "0")}
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="leading-snug font-medium">{category}</h3>

                  <ul
                    aria-labelledby={categoryId}
                    className="mt-2 flex flex-wrap gap-1.5"
                  >
                    {items.map((item) => {
                      return (
                        <li key={item.key} className="flex">
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noopener"
                            className="flex h-6 items-center justify-center gap-1.25 rounded-full bg-zinc-50/80 px-2 font-mono text-xs text-foreground inset-ring-1 inset-ring-border transition-colors hover:bg-zinc-100 dark:bg-zinc-900/80 dark:hover:bg-zinc-800 [&_svg]:pointer-events-none [&_svg]:size-3.5 [&_svg]:shrink-0 [&_svg]:text-muted-foreground/80"
                          >
                            {item.icon}
                            {item.title}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            );
          },
        )}
      </div>
    </Panel>
  );
}

function groupByCategory(
  items: TechStackType[],
): Record<string, TechStackType[]> {
  return items.reduce<Record<string, TechStackType[]>>((acc, item) => {
    for (const category of item.categories) {
      (acc[category] ??= []).push(item);
    }
    return acc;
  }, {});
}
