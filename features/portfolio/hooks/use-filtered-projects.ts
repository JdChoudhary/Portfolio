import { useMemo } from "react"
import { useQueryState } from "nuqs"
import type { Doc } from "@/features/blog/types/document"

import { useSearchQuery } from "@/features/blog/hooks/use-search-query"

const normalize = (text: string) => text.toLowerCase().replaceAll(" ", "")

const matchesQuery = (project: Doc, normalizedQuery: string) => {
  const normalizedTitle = normalize(project.metadata.title)
  const normalizedDescription = normalize(project.metadata.description || "")
  const normalizedSkills = project.metadata.skills
    ? normalize(project.metadata.skills.join(" "))
    : ""

  return (
    normalizedTitle.includes(normalizedQuery) ||
    normalizedDescription.includes(normalizedQuery) ||
    normalizedSkills.includes(normalizedQuery)
  )
}

const matchesSkills = (project: Doc, selectedSkills: string[]) => {
  if (selectedSkills.length === 0) return true
  if (!project.metadata.skills) return false

  return selectedSkills.some((skill) =>
    project.metadata.skills!.some(
      (s) => normalize(s) === normalize(skill)
    )
  )
}

const searchProjects = (
  projects: Doc[],
  query: string | null,
  selectedSkills: string[]
) => {
  let filtered = projects

  if (query) {
    const normalizedQuery = normalize(query)
    filtered = filtered.filter((project) => matchesQuery(project, normalizedQuery))
  }

  if (selectedSkills.length > 0) {
    filtered = filtered.filter((project) => matchesSkills(project, selectedSkills))
  }

  return filtered
}

export function useFilteredProjects(projects: Doc[]) {
  const { query } = useSearchQuery()
  const [selectedSkillsString] = useQueryState("skills", {
    defaultValue: "",
  })

  const selectedSkills = useMemo(
    () => (selectedSkillsString ? selectedSkillsString.split(",").filter(Boolean) : []),
    [selectedSkillsString]
  )

  const filteredProjects = useMemo(
    () => searchProjects(projects, query, selectedSkills),
    [projects, query, selectedSkills]
  )

  return filteredProjects
}
