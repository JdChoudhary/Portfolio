import { SITE_INFO } from "@/config/site";
import { getBlogPosts, getProjectPosts } from "@/features/blog/data/documents";
import { BOOKMARKS } from "@/features/portfolio/data/bookmarks";

export const revalidate = false;
export const dynamic = "force-static";

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

type FeedItem = {
  title: string;
  url: string;
  description: string;
  date: Date;
  categories?: string[];
};

export async function GET() {
  const siteUrl = SITE_INFO.url.replace(/\/$/, "");

  const projects: FeedItem[] = getProjectPosts().map((project) => ({
    title: project.metadata.title,
    url: `${siteUrl}/projects/${project.slug}`,
    description: project.metadata.description,
    date: new Date(project.metadata.updatedAt || project.metadata.createdAt),
    categories: project.metadata.skills,
  }));

  const posts: FeedItem[] = getBlogPosts().map((post) => ({
    title: post.metadata.title,
    url: `${siteUrl}/blog/${post.slug}`,
    description: post.metadata.description,
    date: new Date(post.metadata.updatedAt || post.metadata.createdAt),
    categories: post.metadata.tags,
  }));

  const bookmarks: FeedItem[] = BOOKMARKS.map((bookmark) => ({
    title: bookmark.title,
    url: bookmark.url,
    description: `${bookmark.author ? `By ${bookmark.author}. ` : ""}Saved in ${bookmark.category}.`,
    date: new Date(bookmark.bookmarkedAt),
    categories: ["Bookmark", bookmark.category],
  }));

  const items = [...projects, ...posts, ...bookmarks].sort(
    (a, b) => b.date.getTime() - a.date.getTime(),
  );

  const itemXml = items
    .map((item) => {
      const categories = (item.categories ?? [])
        .map((category) => `      <category>${escapeXml(category)}</category>`)
        .join("\n");

      return [
        "    <item>",
        `      <title>${escapeXml(item.title)}</title>`,
        `      <link>${item.url}</link>`,
        `      <guid isPermaLink="true">${item.url}</guid>`,
        `      <description>${escapeXml(item.description)}</description>`,
        categories,
        `      <pubDate>${item.date.toUTCString()}</pubDate>`,
        "    </item>",
      ]
        .filter(Boolean)
        .join("\n");
    })
    .join("\n");

  const lastBuildDate = items.length
    ? new Date(
        Math.max(...items.map((item) => item.date.getTime())),
      ).toUTCString()
    : new Date().toUTCString();

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_INFO.name)} | Projects, Blog &amp; Bookmarks</title>
    <link>${siteUrl}/</link>
    <description>${escapeXml(SITE_INFO.description)}</description>
    <language>en</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${siteUrl}/rss" rel="self" type="application/rss+xml" />
${itemXml}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
}
