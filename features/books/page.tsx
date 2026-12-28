import type { Metadata } from "next";

import { OG_IMAGE, X_HANDLE } from "@/config/site";
import {
  PageHeading,
  PageHeadingTagline,
  PageHeadingTitle,
} from "@/components/page-heading";
import { Books } from "./components";

const title = "Books";
const description =
  "A collection of books that have influenced my thinking and growth.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/books",
  },
  openGraph: {
    url: "/books",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    site: X_HANDLE,
    creator: X_HANDLE,
    images: [OG_IMAGE],
  },
};

export default function BooksPage() {
  return (
    <div className="min-h-svh">
      <PageHeading>
        <PageHeadingTagline>Books</PageHeadingTagline>
        <PageHeadingTitle>{description}</PageHeadingTitle>
      </PageHeading>

      <div className="h-6" />

      <Books />

      <div className="h-8" />
    </div>
  );
}
