import type { Doc } from "@/features/blog/types/document";

import { ProjectItem } from "./project-item";

export function ProjectList({ projects }: { projects: Doc[] }) {
  return (
    <div className="relative pt-2">
      <ul className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2">
        {projects.map((project, index) => (
          <li key={project.slug}>
            <ProjectItem
              project={project}
              imageLoading={index <= 3 ? "eager" : "lazy"}
            />
          </li>
        ))}

        {projects.length === 0 && (
          <li className="p-4">
            <p className="font-mono text-sm">No projects found.</p>
          </li>
        )}
      </ul>
    </div>
  );
}
