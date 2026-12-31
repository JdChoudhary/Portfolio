import { SITE_INFO } from "@/config/site";
import { getBlogPosts, getProjectPosts } from "@/features/blog/data/documents";
import { USER } from "@/features/portfolio/data/user";
import { BOOKMARKS } from "@/features/portfolio/data/bookmarks";

const allProjects = getProjectPosts();
const allPosts = getBlogPosts();

const content = `# ${USER.displayName}

> ${USER.bio}

## Pages

- [Home](${SITE_INFO.url}/)
- [Projects](${SITE_INFO.url}/projects)
- [Blog](${SITE_INFO.url}/blog)
- [Resume](${SITE_INFO.url}/resume)
- [Bookmarks](${SITE_INFO.url}/bookmarks)

## Markdown

- [About](${SITE_INFO.url}/about.md)
- [Experience](${SITE_INFO.url}/experience.md)
- [Projects](${SITE_INFO.url}/projects.md)
- [Certifications](${SITE_INFO.url}/certifications.md)
- [Awards](${SITE_INFO.url}/awards.md)
- [Full content](${SITE_INFO.url}/llms-full.txt)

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
