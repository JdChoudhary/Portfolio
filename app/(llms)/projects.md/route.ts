import { getProjectPosts } from "@/features/blog/data/documents"
import { getLLMText } from "@/features/blog/lib/get-llm-text"

export const revalidate = false
export const dynamic = "force-static"

async function getContent() {
  const projects = getProjectPosts()

  const sections = await Promise.all(
    projects.map(async (project) => getLLMText(project))
  )

  return `# Projects

${sections.join("\n\n")}`
}

export async function GET() {
  return new Response(await getContent(), {
    headers: {
      "Content-Type": "text/markdown;charset=utf-8",
    },
  })
}
