import type { Metadata } from "next";

import { OG_IMAGE, X_HANDLE } from "@/config/site";
import {
  PageHeading,
  PageHeadingTagline,
  PageHeadingTitle,
} from "@/components/page-heading";
import { Gear } from "./components";

const title = "Gear";
const description = "My gear and tools I use to get my work done.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/gear",
  },
  openGraph: {
    url: "/gear",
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
