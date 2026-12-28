import { Suspense } from "react";
import type { Metadata } from "next";
import type { CollectionPage, WithContext } from "schema-dts";

import { JSON_LD_ID } from "@/config/json-ld";
import { X_HANDLE } from "@/config/site";
import { jsonLdBreadcrumbList, JsonLdScript } from "@/lib/json-ld";
import { absoluteUrl } from "@/lib/utils";

import {
  PageHeading,
  PageHeadingTagline,
  PageHeadingTitle,
} from "@/components/page-heading";
import { ProjectList } from "@/features/portfolio/components/project-list";
import { ProjectListWithSearch } from "@/features/portfolio/components/project-list-with-search";
import { ProjectSearchInput } from "@/features/portfolio/components/project-search-input";
import { getProjectPosts } from "@/features/blog/data/documents";

const title = "Projects";
const description = "Showcasing my work, side projects, and contributions.";

const ogImage = `/og/simple?title=${encodeURIComponent(title)}&description=${encodeURIComponent(description)}`;

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    url: "/projects",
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

function getProjectsJsonLd(): WithContext<CollectionPage> {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": absoluteUrl("/projects"),
    name: title,
    description,
    url: absoluteUrl("/projects"),
    isPartOf: { "@id": JSON_LD_ID.website },
  };
}

export default function Page() {
  const allProjects = getProjectPosts();

  return (
    <>
      <JsonLdScript data={getProjectsJsonLd()} />

      <JsonLdScript
        data={jsonLdBreadcrumbList([
          {
            name: "Home",
            href: "/",
          },
          {
            name: "Projects",
            href: "/projects",
          },
        ])}
      />

      <div className="min-h-svh">
        <PageHeading>
          <PageHeadingTagline>Projects</PageHeadingTagline>
          <PageHeadingTitle>
            Showcasing my work, side projects, and contributions.
          </PageHeadingTitle>
        </PageHeading>

        <div className="h-4" />

        <div className="px-4 py-2">
          <Suspense
            fallback={
              <div className="flex h-9 w-full rounded-lg border border-input dark:bg-input/30" />
            }
          >
            <ProjectSearchInput />
          </Suspense>
        </div>

        <Suspense fallback={<ProjectList projects={allProjects} />}>
          <ProjectListWithSearch projects={allProjects} />
        </Suspense>

        <div className="h-8" />
      </div>
    </>
  );
}
