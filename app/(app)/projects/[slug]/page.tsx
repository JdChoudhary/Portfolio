import type { Metadata, Route } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTableOfContents } from "fumadocs-core/content/toc";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ExternalLinkIcon,
} from "lucide-react";
import type { CreativeWork, WithContext } from "schema-dts";

import { JSON_LD_ID } from "@/config/json-ld";
import { X_HANDLE } from "@/config/site";
import { jsonLdBreadcrumbList, JsonLdScript } from "@/lib/json-ld";
import { absoluteUrl } from "@/lib/utils";
import type { Doc } from "@/features/blog/types/document";
import { Kbd } from "@/components/ui/kbd";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Prose } from "@/components/ui/typography";
import { MDX } from "@/components/mdx";
import { TOCInline } from "@/components/toc-inline";
import { TOCMinimap } from "@/components/toc-minimap";
import { DocCover } from "@/features/blog/components/doc-cover";
import { DocKeyboardShortcuts } from "@/features/blog/components/doc-keyboard-shortcuts";
import {
  DocContainer,
  DocContentCol,
  DocGrid,
  DocLeftCol,
  DocRightCol,
} from "@/features/blog/components/doc-layout";
import { LLMCopyButtonWithViewOptions } from "@/features/blog/components/doc-page-actions";
import { DocPageRoot } from "@/features/blog/components/doc-page-root";
import { DocShareMenu } from "@/features/blog/components/doc-share-menu";
import {
  findNeighbour,
  getProjectPosts,
} from "@/features/blog/data/documents";

export const revalidate = false;
export const dynamic = "force-static";
export const dynamicParams = false;

export async function generateStaticParams() {
  const projects = getProjectPosts();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const slug = (await params).slug;
  const project = getProjectPosts().find((p) => p.slug === slug);

  if (!project) {
    return notFound();
  }

  const { title, description, image, createdAt, updatedAt } = project.metadata;

  const postUrl = `/projects/${project.slug}`;
  const ogImage =
    image ||
    `/og/simple?title=${encodeURIComponent(title)}&description=${encodeURIComponent(description)}`;

  return {
    title,
    description,
    alternates: {
      canonical: postUrl,
    },
    openGraph: {
      url: postUrl,
      type: "article",
      publishedTime: new Date(createdAt).toISOString(),
      modifiedTime: new Date(updatedAt).toISOString(),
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
}

function getProjectJsonLd(project: Doc): WithContext<CreativeWork> {
  const projectUrl = `/projects/${project.slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": absoluteUrl(projectUrl),
    name: project.metadata.title,
    description: project.metadata.description,
    url: absoluteUrl(projectUrl),
    ...(project.metadata.link ? { sameAs: project.metadata.link } : {}),
    ...(project.metadata.skills && project.metadata.skills.length > 0
      ? { keywords: project.metadata.skills.join(", ") }
      : {}),
    dateCreated: new Date(project.metadata.createdAt).toISOString(),
    dateModified: new Date(project.metadata.updatedAt).toISOString(),
    author: { "@id": JSON_LD_ID.person },
    isPartOf: {
      "@type": "CollectionPage",
      "@id": absoluteUrl("/projects"),
      name: "Projects",
      url: absoluteUrl("/projects"),
    },
  };
}

export default async function Page({ params }: PageProps<"/projects/[slug]">) {
  const slug = (await params).slug;
  const project = getProjectPosts().find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const toc = getTableOfContents(project.content);

  const allProjects = getProjectPosts();
  const { previous, next } = findNeighbour(allProjects, slug);

  return (
    <>
      <JsonLdScript data={getProjectJsonLd(project)} />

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
          {
            name: project.metadata.title,
            href: `/projects/${slug}`,
          },
        ])}
      />

      <DocKeyboardShortcuts
        previous={previous ? (`/projects/${previous.slug}` as Route) : null}
        next={next ? (`/projects/${next.slug}` as Route) : null}
      />

      <DocPageRoot>
        <DocContainer>
          <div className="flex items-center justify-between px-4 py-3">
            <Button
              className="h-7 gap-2 border-none px-0 tracking-wider text-muted-foreground hover:text-foreground hover:no-underline"
              variant="link"
              size="sm"
              nativeButton={false}
              render={
                <Link href="/projects">
                  <ArrowLeftIcon />
                  Projects
                </Link>
              }
            />

            <div className="flex items-center gap-2">
              {project.metadata.link && (
                <Button
                  className="h-7 gap-1.5 border-none"
                  variant="secondary"
                  size="sm"
                  nativeButton={false}
                  render={
                    <a
                      href={project.metadata.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${project.metadata.title}`}
                    >
                      <ExternalLinkIcon />
                      Visit
                    </a>
                  }
                />
              )}

              <LLMCopyButtonWithViewOptions
                markdownUrl={`/projects/${project.slug}.mdx`}
              />

              <DocShareMenu
                title={project.metadata.title}
                url={`/projects/${project.slug}`}
              />

              {previous && (
                <Tooltip>
                  <TooltipTrigger
                    render={
                      <Button
                        className="size-7 border-none"
                        variant="secondary"
                        size="icon-sm"
                        nativeButton={false}
                        render={
                          <Link
                            href={`/projects/${previous.slug}`}
                            aria-label="Previous project"
                          >
                            <ArrowLeftIcon />
                          </Link>
                        }
                      />
                    }
                  />
                  <TooltipContent className="pr-2 pl-3">
                    <div className="flex items-center gap-3">
                      Previous project
                      <Kbd>
                        <ArrowLeftIcon />
                      </Kbd>
                    </div>
                  </TooltipContent>
                </Tooltip>
              )}

              {next && (
                <Tooltip>
                  <TooltipTrigger
                    render={
                      <Button
                        className="size-7 border-none"
                        variant="secondary"
                        size="icon-sm"
                        nativeButton={false}
                        render={
                          <Link
                            href={`/projects/${next.slug}`}
                            aria-label="Next project"
                          >
                            <ArrowRightIcon />
                          </Link>
                        }
                      />
                    }
                  />
                  <TooltipContent className="pr-2 pl-3">
                    <div className="flex items-center gap-3">
                      Next project
                      <Kbd>
                        <ArrowRightIcon />
                      </Kbd>
                    </div>
                  </TooltipContent>
                </Tooltip>
              )}
            </div>
          </div>

          <div className="h-4" />

          <h1
            data-slot="doc-title"
            className="px-4 pb-2 text-4xl font-medium tracking-tight text-balance"
          >
            {project.metadata.title}
          </h1>

          {project.metadata.image && (
            <DocCover src={project.metadata.image} alt={project.metadata.title} />
          )}
        </DocContainer>

        <DocGrid>
          <DocLeftCol />

          <DocContentCol>
            <Prose className="px-(--page-padding) pt-8 [--page-padding:--spacing(4)]">
              <p className="text-muted-foreground">
                {project.metadata.description}
              </p>

              {project.metadata.period && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span>Period:</span>
                  <span>{project.metadata.period.start}</span>
                  {project.metadata.period.end && (
                    <>
                      <span className="font-mono">—</span>
                      <span>{project.metadata.period.end}</span>
                    </>
                  )}
                </div>
              )}

              {project.metadata.skills && project.metadata.skills.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {project.metadata.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center rounded-md bg-muted px-2 py-1 text-xs font-medium text-muted-foreground"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}

              <TOCInline className="lg:hidden" items={toc} />

              <div>
                <MDX code={project.content} />
              </div>
            </Prose>

            <div className="h-8" />
          </DocContentCol>

          <DocRightCol>
            <div className="sticky top-[calc(var(--doc-cols-top,0)+(--spacing(3)))] translate-x-2 opacity-0 in-data-doc-cols-ready:opacity-100">
              <TOCMinimap items={toc} />
            </div>
          </DocRightCol>
        </DocGrid>
      </DocPageRoot>
    </>
  );
}
