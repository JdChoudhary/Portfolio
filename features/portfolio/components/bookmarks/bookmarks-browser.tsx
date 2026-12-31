"use client";

import { useMemo } from "react";
import { XIcon } from "lucide-react";

import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group";
import { SearchIcon } from "@/components/icons";
import { useSearchQuery } from "@/features/blog/hooks/use-search-query";
import { BOOKMARKS } from "@/features/portfolio/data/bookmarks";
import { BookmarkCategory } from "@/features/portfolio/types/bookmarks";

import { BookmarkItem } from "./bookmark-item";

const SECTIONS = [
  BookmarkCategory.DESIGN,
  BookmarkCategory.TOOL,
  BookmarkCategory.REFERENCE,
  BookmarkCategory.ARTICLE,
  BookmarkCategory.COURSE,
  BookmarkCategory.BOOK,
];

export function BookmarksBrowser() {
  const { query, setQuery } = useSearchQuery();
  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return BOOKMARKS;
    return BOOKMARKS.filter((bookmark) =>
      [bookmark.title, bookmark.author, bookmark.category, bookmark.url]
        .filter(Boolean)
        .some((value) => value!.toLowerCase().includes(normalized)),
    );
  }, [query]);

  return (
    <>
      <div className="px-4 py-2">
        <InputGroup className="rounded-lg shadow-none">
          <InputGroupInput
            placeholder="Search bookmarks by name, category, or author…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Search bookmarks"
          />
          <InputGroupAddon align="inline-start"><SearchIcon /></InputGroupAddon>
          <InputGroupAddon className="pr-2.25 data-[disabled=true]:hidden" align="inline-end" data-disabled={!query.length}>
            <InputGroupButton className="rounded-sm border-none" size="icon-xs" title="Clear search" aria-label="Clear search" onClick={() => setQuery("")}>
              <XIcon />
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </div>

      <div className="space-y-10 px-4 pt-4">
        {SECTIONS.map((category) => {
          const bookmarks = filtered.filter((bookmark) => bookmark.category === category);
          if (!bookmarks.length) return null;

          return (
            <section key={category} aria-labelledby={`bookmark-${category}`}>
              <h2 id={`bookmark-${category}`} className="mb-2 text-lg font-medium">
                {category}<span className="ml-2 text-sm text-muted-foreground">({bookmarks.length})</span>
              </h2>
              <ul className="-mx-4 space-y-1">
                {bookmarks.map((bookmark) => <li key={bookmark.url}><BookmarkItem bookmark={bookmark} /></li>)}
              </ul>
            </section>
          );
        })}
        {filtered.length === 0 && <p className="py-6 text-sm text-muted-foreground">No bookmarks found.</p>}
      </div>
    </>
  );
}
