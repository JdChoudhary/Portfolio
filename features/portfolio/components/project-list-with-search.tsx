"use client"

import type { Doc } from "@/features/blog/types/document"

import { useFilteredProjects } from "../hooks/use-filtered-projects"
import { ProjectList } from "./project-list"

export function ProjectListWithSearch({ projects }: { projects: Doc[] }) {
  const filteredProjects = useFilteredProjects(projects)
  return <ProjectList projects={filteredProjects} />
}
