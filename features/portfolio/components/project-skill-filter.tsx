"use client"

import { useMemo } from "react"
import { useQueryState } from "nuqs"
import { Tag } from "@/components/ui/tag"

import type { Doc } from "@/features/blog/types/document"

interface ProjectSkillFilterProps {
  projects: Doc[]
}

export function ProjectSkillFilter({ projects }: ProjectSkillFilterProps) {
  const [selectedSkills, setSelectedSkills] = useQueryState("skills", {
    defaultValue: "",
  })

  const allSkills = useMemo(() => {
    const skillSet = new Set<string>()
    projects.forEach((project) => {
      if (project.metadata.skills) {
        project.metadata.skills.forEach((skill) => skillSet.add(skill))
      }
    })
    return Array.from(skillSet).sort()
  }, [projects])

  const selectedSkillsArray = selectedSkills
    ? selectedSkills.split(",").filter(Boolean)
    : []

  const toggleSkill = (skill: string) => {
    const newSelected = selectedSkillsArray.includes(skill)
      ? selectedSkillsArray.filter((s) => s !== skill)
      : [...selectedSkillsArray, skill]

    setSelectedSkills(newSelected.length > 0 ? newSelected.join(",") : null)
  }

  if (allSkills.length === 0) {
    return null
  }

  return (
    <div className="flex flex-wrap gap-1.5">
      {allSkills.map((skill) => (
        <button
          key={skill}
          onClick={() => toggleSkill(skill)}
          className="transition-opacity hover:opacity-80"
        >
          <Tag
            className={
              selectedSkillsArray.includes(skill)
                ? "bg-primary text-primary-foreground border-primary"
                : ""
            }
          >
            {skill}
          </Tag>
        </button>
      ))}
    </div>
  )
}
