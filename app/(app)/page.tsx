import { Suspense } from "react";
import type { Metadata } from "next";
import type { ProfilePage, WithContext } from "schema-dts";

import { JSON_LD_ID } from "@/config/json-ld";
import { OG_IMAGE, SITE_INFO } from "@/config/site";
import { JsonLdScript } from "@/lib/json-ld";
import { absoluteUrl, cn } from "@/lib/utils";
// import { Awards } from "@/features/portfolio/components/awards"
import { Blog } from "@/features/portfolio/components/blog";
import { Bookmarks } from "@/features/portfolio/components/bookmarks";
import { Certifications } from "@/features/portfolio/components/certifications";
// import { Components } from "@/features/portfolio/components/components"
import { EducationPanel } from "@/features/portfolio/components/education";
// import { Experiences } from "@/features/portfolio/components/experiences"
import { Hello } from "@/features/portfolio/components/hello";
// import {
//   Insights,
//   InsightsSkeleton,
// } from "@/features/portfolio/components/insights"
// import { Overview } from "@/features/portfolio/components/overview"
// import { ProfileHeader } from "@/features/portfolio/components/profile-header"
import { Projects } from "@/features/portfolio/components/projects";
// import { SocialLinks } from "@/features/portfolio/components/social-links"
// import { Sponsors } from "@/features/portfolio/components/sponsors"
import { TechStack } from "@/features/portfolio/components/tech-stack";
// import { Testimonials } from "@/features/portfolio/components/testimonials"
import { USER } from "@/features/portfolio/data/user";
import { ProfileHeader } from "@/components/profile-header";
import { Overview } from "@/features/portfolio/components/overview";
import { SocialLinks } from "@/features/portfolio/components/social-links";
import { GitHubContributions } from "@/features/portfolio/components/github-contributions"

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": "/rss",
    },
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLdScript data={getProfilePageJsonLd()} />

      <div className="[--separator-height:--spacing(10)] **:data-[slot=panel]:scroll-mt-[calc(var(--header-height)+var(--separator-height))]">
        <div className="mx-auto md:max-w-3xl">
          <ProfileHeader />
            <Overview />
            <SocialLinks />
            <Hello />
              <GitHubContributions />
          <div className="mt-24">
            <Blog />
          </div>

          <div className="mt-24">
            <TechStack />
          </div>

          {/* <Experiences /> */}

          <div className="mt-24">
            <EducationPanel />
          </div>

          <div className="mt-24">
            <Projects />
          </div>

          {/* <Awards /> */}

          <div className="mt-24">
            <Certifications />
          </div>

          <div className="mt-24">
            <Bookmarks />
          </div>
        

          {/* <Suspense fallback={<InsightsSkeleton />}>
            <Insights />
          </Suspense> */}
          {/* <Separator /> */}

          {/* <Sponsors /> */}
        </div>
      </div>
    </>
  );
}

function getProfilePageJsonLd(): WithContext<ProfilePage> {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": absoluteUrl("/"),
    name: SITE_INFO.title,
    description: SITE_INFO.description,
    url: absoluteUrl("/"),
    image: absoluteUrl(OG_IMAGE.url),
    inLanguage: "en",
    isPartOf: { "@id": JSON_LD_ID.website },
    about: { "@id": JSON_LD_ID.person },
    dateCreated: new Date(USER.dateCreated).toISOString(),
    // Reference the Person defined in the WebSite node (rendered globally in
    // the root layout) so both blocks resolve to the same entity.
    mainEntity: { "@id": JSON_LD_ID.person },
  };
}

function Separator({ className }: { className?: string }) {
  return (
    <div
      className={cn("h-(--separator-height) w-full", className)}
      aria-hidden
    />
  );
}
