import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Panel,
  PanelHeader,
  PanelTitle,
  PanelTitleSup,
} from "@/features/portfolio/components/panel";
import { PanelTitleCopy } from "@/features/portfolio/components/panel-title-copy";
import { BOOKMARKS } from "@/features/portfolio/data/bookmarks";

import { BookmarkItem } from "./bookmark-item";

const PINNED_BOOKMARKS = BOOKMARKS.filter((bookmark) => bookmark.pinned);

const ID = "bookmarks";

export function Bookmarks() {
  return (
    <Panel id={ID}>
      <PanelHeader>
        <PanelTitle>
          <Link href="/bookmarks">Bookmarks</Link>
          <PanelTitleSup>({PINNED_BOOKMARKS.length})</PanelTitleSup>
          <PanelTitleCopy id={ID} />
        </PanelTitle>
      </PanelHeader>

      <div className="-mx-4 pb-2">
        <ul className="space-y-1">
          {PINNED_BOOKMARKS.map((bookmark) => (
            <li key={bookmark.url}>
              <BookmarkItem bookmark={bookmark} />
            </li>
          ))}
        </ul>
        <div className="flex justify-center py-4">
          <Button variant="secondary" size="sm" className="gap-2" nativeButton={false} render={<Link href="/bookmarks">Explore all bookmarks <ArrowRightIcon /></Link>} />
        </div>
      </div>
    </Panel>
  );
}
