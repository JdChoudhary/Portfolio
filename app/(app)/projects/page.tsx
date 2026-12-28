import { Suspense } from "react";
import type { Metadata } from "next";
import type { CollectionPage, WithContext } from "schema-dts";

import { JSON_LD_ID } from "@/config/json-ld";
import { OG_IMAGE, X_HANDLE } from "@/config/site";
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
const description =
  "Explore JD Choudhary’s full-stack projects, from a form builder and AI code reviewer to event management and personal finance apps.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    url: "/projects",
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

function getProjectsJsonLd(projects: ReturnType<typeof getProjectPosts>): WithContext<CollectionPage> {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": absoluteUrl("/projects"),
    name: title,
    description,
    url: absoluteUrl("/projects"),
    isPartOf: { "@id": JSON_LD_ID.website },
    author: { "@id": JSON_LD_ID.person },
    hasPart: projects.map(({ slug, metadata }) => ({
      "@type": "CreativeWork" as const,
      "@id": absoluteUrl(`/projects/${slug}`),
      name: metadata.title,
      url: absoluteUrl(`/projects/${slug}`),
    })),
  };
}

export default function Page() {
  const allProjects = getProjectPosts();

  return (
    <>
      <JsonLdScript data={getProjectsJsonLd(allProjects)} />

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
