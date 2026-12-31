import type { MetadataRoute } from "next";
import { getBlogPosts, getProjectPosts } from "@/features/blog/data/documents";
import { absoluteUrl } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["/", "/projects", "/resume", "/blog", "/bookmarks"].map((path) => ({
      url: absoluteUrl(path),
    })),
    ...[...getProjectPosts(), ...getBlogPosts()].map(({ slug, metadata }) => ({
      url: absoluteUrl(`/${metadata.category}/${slug}`),
      lastModified: metadata.updatedAt,
    })),
  ];
}
