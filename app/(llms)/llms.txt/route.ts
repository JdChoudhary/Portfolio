import { SITE_INFO } from "@/config/site";
import { getBlogPosts, getProjectPosts } from "@/features/blog/data/documents";
import { USER } from "@/features/portfolio/data/user";
import { BOOKMARKS } from "@/features/portfolio/data/bookmarks";

// const allComponents = getComponentDocs()
const allPosts = getBlogPosts();
const allProjects = getProjectPosts();

const content = `# ${USER.displayName}

> Portfolio of ${USER.displayName}: ${SITE_INFO.description}

- [About](${SITE_INFO.url}/about.md): A quick intro to me, my tech stack, and how to connect.
- [Experience](${SITE_INFO.url}/experience.md): Highlights from my career and key roles I've taken on.
- [Projects](${SITE_INFO.url}/projects.md): Selected projects that show my skills and creativity.
- [Awards](${SITE_INFO.url}/awards.md): My key awards and honors.
- [Certifications](${SITE_INFO.url}/certifications.md): Certifications and credentials I've earned.
- [Bookmarks](${SITE_INFO.url}/bookmarks): A curated collection of design resources, developer tools, and references.

## Projects

${allProjects.map((item) => `- [${item.metadata.title}](${SITE_INFO.url}/projects/${item.slug}.mdx): ${item.metadata.description}`).join("\n")}

## Blog

${allPosts.map((item) => `- [${item.metadata.title}](${SITE_INFO.url}/blog/${item.slug}.mdx): ${item.metadata.description}`).join("\n")}

## Bookmarks

${BOOKMARKS.map((item) => `- [${item.title}](${item.url}) — ${item.category}${item.author ? ` · ${item.author}` : ""}`).join("\n")}
`;

export const revalidate = false;
export const dynamic = "force-static";

export async function GET() {
  return new Response(content, {
    headers: {
      "Content-Type": "text/markdown;charset=utf-8",
    },
  });
}
