import type { Metadata } from "next";

import {
  PageHeading,
  PageHeadingTagline,
  PageHeadingTitle,
} from "@/components/page-heading";
import { BookmarksBrowser } from "@/features/portfolio/components/bookmarks/bookmarks-browser";

export const metadata: Metadata = {
  title: "Bookmarks",
  description: "A collection of design resources, developer tools, and useful references.",
  alternates: { canonical: "/bookmarks" },
};

export default function BookmarksPage() {
  return (
    <div className="min-h-svh pb-24">
      <PageHeading>
        <PageHeadingTagline>Bookmarks</PageHeadingTagline>
        <PageHeadingTitle>
          Useful things I find and save along the way.
        </PageHeadingTitle>
      </PageHeading>

      <BookmarksBrowser />
    </div>
  );
}
