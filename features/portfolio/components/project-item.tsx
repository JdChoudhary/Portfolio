import type { ImageProps } from "next/image";
import Image from "next/image";
import Link from "next/link";

import type { Doc } from "@/features/blog/types/document";

type HeadingTypes = "h2" | "h3" | "h4";

export function ProjectItem({
  project,
  headingAs,
  imageLoading = "lazy",
}: {
  project: Doc;
  headingAs?: HeadingTypes;
  imageLoading?: ImageProps["loading"];
}) {
  const Heading = headingAs ?? "h2";

  const { start, end } = project.metadata.period ?? {};
  const isSinglePeriod = end === start;

  return (
    <div className="group/project relative flex h-full flex-col gap-2 rounded-xl p-3 transition-[background-color] ease-out hover:bg-accent-muted sm:p-2">
      {project.metadata.logo && (
        <div className="relative select-none [--image-radius:var(--radius-xl)]">
          <Image
            className="aspect-square rounded-(--image-radius) bg-muted grayscale transition-[filter] duration-300 ease-[cubic-bezier(0.42,0,0.58,1)] group-hover/project:grayscale-0"
            src={project.metadata.logo}
            alt={project.metadata.title}
            width={300}
            height={300}
            quality={100}
            loading={imageLoading}
            unoptimized
          />
          <div className="pointer-events-none absolute inset-0 rounded-(--image-radius) inset-ring-1 inset-ring-black/15 dark:inset-ring-white/15" />
        </div>
      )}

      <div className="flex flex-col gap-1 p-1 sm:p-2">
        <Heading className="text-lg leading-snug font-medium text-balance">
          <Link href={`/projects/${project.slug}`}>
            <span className="absolute inset-0" aria-hidden />
            {project.metadata.title}
          </Link>
        </Heading>

        <dl>
          <dt className="sr-only">Period</dt>
          <dd className="text-sm text-muted-foreground">
            <span>{start}</span>
            {!isSinglePeriod && end && (
              <>
                <span className="font-mono"> — </span>
                <span>{end}</span>
              </>
            )}
          </dd>
        </dl>

        {project.metadata.skills && project.metadata.skills.length > 0 && (
          <ul className="flex flex-wrap gap-1 pt-1">
            {project.metadata.skills.slice(0, 3).map((skill) => (
              <li key={skill}>
                <span className="inline-flex items-center rounded-md bg-muted px-1.5 py-0.5 text-xs font-medium text-muted-foreground">
                  {skill}
                </span>
              </li>
            ))}
            {project.metadata.skills.length > 3 && (
              <li className="flex items-center text-xs text-muted-foreground">
                +{project.metadata.skills.length - 3}
              </li>
            )}
          </ul>
        )}
      </div>
    </div>
  );
}
