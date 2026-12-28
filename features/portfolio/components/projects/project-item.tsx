import Image from "next/image";
import Link from "next/link";
import { BoxIcon, LockIcon } from "lucide-react";

import { cn } from "@/lib/utils";

import type { Project } from "../../types/projects";
import { ProjectNewBadge } from "./new-badge";

export function ProjectItem({
  className,
  project,
}: {
  className?: string;
  project: Project;
}) {
  return (
    <Link
      href={`/projects/${project.id}`}
      className={cn(
        "group/project flex items-center gap-4 rounded-xl p-4 transition-colors duration-200 ease-out hover:bg-accent-muted focus-visible:bg-accent-muted",
        className
      )}
    >
      {project.logo ? (
        <Image
          src={project.logo}
          alt={project.title}
          width={32}
          height={32}
          quality={100}
          className="size-6 shrink-0 grayscale select-none transition-[filter] duration-300 ease-out group-hover/project:grayscale-0"
          unoptimized
          aria-hidden
        />
      ) : (
        <div className="flex size-6 shrink-0 items-center justify-center rounded-md border border-muted-foreground/15 bg-muted text-muted-foreground ring-1 ring-line ring-offset-1 ring-offset-background select-none">
          <BoxIcon className="size-4" />
        </div>
      )}

      <div className="min-w-0 flex-1">
        <h3 className="leading-snug font-medium text-balance">
          {project.title}
        </h3>

        {project.description && (
          <p className="mt-0.5 line-clamp-2 text-sm text-muted-foreground">
            {project.description}
          </p>
        )}
      </div>

      {project.isNew ? (
        <ProjectNewBadge className="mr-1" />
      ) : project.locked ? (
        <LockIcon
          className="mr-1 size-4 shrink-0 text-muted-foreground"
          aria-label="Locked"
        />
      ) : null}
    </Link>
  );
}
