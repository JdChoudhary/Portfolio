import { Suspense } from "react";
import type { Metadata } from "next";
import type { CollectionPage, WithContext } from "schema-dts";

import { JSON_LD_ID } from "@/config/json-ld";
import {
  PageHeading,
  PageHeadingTagline,
  PageHeadingTitle,
} from "@/components/page-heading";
import { jsonLdBreadcrumbList, JsonLdScript } from "@/lib/json-ld";
import { absoluteUrl } from "@/lib/utils";
import { BookmarksBrowser } from "@/features/portfolio/components/bookmarks/bookmarks-browser";
import { BOOKMARKS } from "@/features/portfolio/data/bookmarks";

export const metadata: Metadata = {
  title: "Bookmarks",
  description: "A collection of design resources, developer tools, and useful references.",
  alternates: { canonical: "/bookmarks" },
};

function getBookmarksJsonLd(): WithContext<CollectionPage> {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": absoluteUrl("/bookmarks"),
    name: "Bookmarks",
    description: "A curated collection of design resources, developer tools, articles, and references.",
    url: absoluteUrl("/bookmarks"),
    isPartOf: { "@id": JSON_LD_ID.website },
    author: { "@id": JSON_LD_ID.person },
    hasPart: BOOKMARKS.map((bookmark) => ({
      "@type": "CreativeWork" as const,
      "@id": bookmark.url,
      name: bookmark.title,
      url: bookmark.url,
      genre: bookmark.category,
      ...(bookmark.author ? { creator: bookmark.author } : {}),
    })),
  };
}

export default function BookmarksPage() {
  return (
    <div className="min-h-svh pb-24">
      <JsonLdScript data={getBookmarksJsonLd()} />
      <JsonLdScript
        data={jsonLdBreadcrumbList([
          { name: "Home", href: "/" },
          { name: "Bookmarks", href: "/bookmarks" },
        ])}
      />
      <PageHeading>
        <PageHeadingTagline>Bookmarks</PageHeadingTagline>
        <PageHeadingTitle>
          Useful things I find and save along the way.
        </PageHeadingTitle>
      </PageHeading>

      <Suspense
        fallback={
          <div className="px-4 py-2">
            <div className="h-9 w-full rounded-lg border border-input dark:bg-input/30" />
          </div>
        }
      >
        <BookmarksBrowser />
      </Suspense>
    </div>
  );
}
