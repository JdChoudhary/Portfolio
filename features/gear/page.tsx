import type { Metadata } from "next";

import { X_HANDLE } from "@/config/site";
import {
  PageHeading,
  PageHeadingTagline,
  PageHeadingTitle,
} from "@/components/page-heading";
import { Gear } from "./components";

const title = "Gear";
const description = "My gear and tools I use to get my work done.";

const ogImage = `/og/simple?title=${encodeURIComponent(title)}&description=${encodeURIComponent(description)}`;

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/gear",
  },
  openGraph: {
    url: "/gear",
    type: "website",
    images: {
      url: ogImage,
      width: 1200,
      height: 630,
      alt: title,
    },
  },
  twitter: {
    card: "summary_large_image",
    site: X_HANDLE,
    creator: X_HANDLE,
    images: [ogImage],
  },
};

export default function GearPage() {
  return (
    <div className="min-h-svh">
      <PageHeading>
        <PageHeadingTagline>Gear</PageHeadingTagline>
        <PageHeadingTitle>{description}</PageHeadingTitle>
      </PageHeading>

      <div className="h-4" />

      <Gear />

      <div className="h-8" />
    </div>
  );
}
