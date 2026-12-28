import type { Metadata } from "next";
import type { WebPage, WithContext } from "schema-dts";
import { DownloadIcon, ExternalLinkIcon } from "lucide-react";

import { OG_IMAGE, X_HANDLE } from "@/config/site";
import { JSON_LD_ID } from "@/config/json-ld";
import { jsonLdBreadcrumbList, JsonLdScript } from "@/lib/json-ld";
import { absoluteUrl } from "@/lib/utils";
import {
  PageHeading,
  PageHeadingTagline,
  PageHeadingTitle,
} from "@/components/page-heading";
import { Button } from "@/components/ui/button";

const title = "Resume";
const description =
  "View or download Jagdeep Choudhary’s resume for full-stack development experience, technical skills, projects, and education.";

const RESUME_FILE_ID = "19SpvE4_WjXLjbJdpDI_5zOtfHywx3APc";
const RESUME_FILE_URL = `https://drive.google.com/file/d/${RESUME_FILE_ID}`;
const RESUME_VIEW_URL = `${RESUME_FILE_URL}/view`;
const RESUME_DOWNLOAD_URL = `https://drive.google.com/uc?export=download&id=${RESUME_FILE_ID}`;

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/resume",
  },
  openGraph: {
    url: "/resume",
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

const resumeJsonLd: WithContext<WebPage> = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": absoluteUrl("/resume"),
  url: absoluteUrl("/resume"),
  name: title,
  description,
  isPartOf: { "@id": JSON_LD_ID.website },
  about: { "@id": JSON_LD_ID.person },
  mainEntity: {
    "@type": "DigitalDocument",
    name: title,
    author: { "@id": JSON_LD_ID.person },
    url: RESUME_VIEW_URL,
    encodingFormat: "application/pdf",
  },
};

export default function ResumePage() {
  return (
    <div className="min-h-svh">
      <JsonLdScript data={resumeJsonLd} />
      <JsonLdScript
        data={jsonLdBreadcrumbList([
          { name: "Home", href: "/" },
          { name: title, href: "/resume" },
        ])}
      />
      <PageHeading>
        <PageHeadingTagline>Resume</PageHeadingTagline>
        <PageHeadingTitle>
          My experience, education, and skills in one place.
        </PageHeadingTitle>
      </PageHeading>

      <div className="h-4" />

      <div className="px-4 py-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-muted-foreground">
            Latest version — PDF.
          </p>

          <div className="flex items-center gap-1">
            <Button
              className="h-7 border-none"
              variant="secondary"
              size="sm"
              nativeButton={false}
              render={
                <a
                  href={RESUME_VIEW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open resume in a new tab"
                >
                  <ExternalLinkIcon />
                  View
                </a>
              }
            />

            <Button
              className="h-7 border-none"
              variant="secondary"
              size="sm"
              nativeButton={false}
              render={
                <a
                  href={RESUME_DOWNLOAD_URL}
                  rel="noopener"
                  aria-label="Download resume PDF"
                >
                  <DownloadIcon />
                  Download
                </a>
              }
            />
          </div>
        </div>
      </div>

      <div className="px-4 py-2">
        <a
          href={RESUME_VIEW_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open resume in a new tab"
          className="relative block overflow-hidden rounded-xl border border-border bg-white"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://drive.google.com/thumbnail?id=${RESUME_FILE_ID}&sz=w2000`}
            alt="Preview of my resume"
            className="block h-auto w-full"
          />
          <div className="pointer-events-none absolute inset-0 rounded-xl inset-ring-1 inset-ring-black/10 dark:inset-ring-white/10" />
        </a>
      </div>

      <div className="h-8" />
    </div>
  );
}
