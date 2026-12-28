import fs from "fs";
import path from "path";
import { cache } from "react";
import matter from "gray-matter";

import {
  BLOG_CATEGORY,
  PROJECTS_CATEGORY,
} from "@/features/blog/types/document";
import type {
  Doc,
  DocMetadata,
  DocPreview,
} from "@/features/blog/types/document";

function toISODate(value: unknown): string | undefined {
  if (value === undefined || value === null || value === "") {
    return undefined;
  }

  const date = value instanceof Date ? value : new Date(String(value));

  if (Number.isNaN(date.getTime())) {
    return undefined;
  }

  return date.toISOString().slice(0, 10);
}

/**
 * Normalizes frontmatter so both the current field names (`createdAt`,
 * `updatedAt`, `tags`) and the short aliases (`date`, `updated`) work.
 */
function normalizeMetadata(
  raw: Record<string, unknown>,
  category: string,
): DocMetadata {
  const createdAt =
    toISODate(raw.createdAt) ??
    toISODate(raw.date) ??
    toISODate(raw.publishedAt) ??
    toISODate(raw.updatedAt) ??
    "1970-01-01";

  const updatedAt = toISODate(raw.updatedAt) ?? createdAt;

  const rawTags = raw.tags ?? raw.skills;
  const tags = Array.isArray(rawTags)
    ? rawTags.map((tag) => String(tag))
    : undefined;

  return {
    ...(raw as Partial<DocMetadata>),
    title:
      typeof raw.title === "string" && raw.title.trim()
        ? raw.title
        : "Untitled",
    description: typeof raw.description === "string" ? raw.description : "",
    image: typeof raw.image === "string" ? raw.image : undefined,
    createdAt,
    updatedAt,
    tags,
    category,
  } as DocMetadata;
}

function parseFrontmatter(fileContent: string, category: string) {
  const file = matter(fileContent);
  const raw = file.data as Record<string, unknown>;

  return {
    metadata: normalizeMetadata(raw, category),
    content: file.content,
    isPublished:
      raw.isPublished !== false &&
      raw.published !== false &&
      raw.draft !== true,
  };
}

function getMDXFiles(dir: string) {
  return fs.readdirSync(dir).filter((file) => path.extname(file) === ".mdx");
}

function readMDXFile(filePath: string, category: string) {
  const rawContent = fs.readFileSync(filePath, "utf-8");
  return parseFrontmatter(rawContent, category);
}

/**
 * Reads MDX docs from `dir`, grouping them by their immediate subfolder.
 * The subfolder name is the doc's category (e.g. `content/components/*.mdx`
 * yields docs with `category: "components"`), so category is derived from the
 * file location rather than declared in frontmatter. Files placed directly in
 * `dir` (e.g. shared `props.ts`) are ignored — only category folders are read.
 */
function getMDXData(dir: string) {
  const categoryDirs = fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory());

  return categoryDirs.flatMap((categoryDir) => {
    const category = categoryDir.name;
    const categoryPath = path.join(dir, category);

    return getMDXFiles(categoryPath).flatMap<Doc>((file) => {
      const { metadata, content, isPublished } = readMDXFile(
        path.join(categoryPath, file),
        category,
      );

      if (!isPublished) {
        return [];
      }

      const slug = path.basename(file, path.extname(file));

      return [
        {
          metadata,
          slug,
          content,
        },
      ];
    });
  });
}

export const getAllDocs = cache(() => {
  return getMDXData(path.join(process.cwd(), "features/blog/content")).sort(
    (a, b) => {
      if (a.metadata.pinned && !b.metadata.pinned) return -1;
      if (!a.metadata.pinned && b.metadata.pinned) return 1;

      return (
        new Date(b.metadata.createdAt).getTime() -
        new Date(a.metadata.createdAt).getTime()
      );
    },
  );
});

// export function getDocBySlug(slug: string) {
//   return getAllDocs().find((doc) => doc.slug === slug)
// }

export function getDocsByCategory(category: string) {
  return getAllDocs().filter((doc) => doc.metadata?.category === category);
}

// export const COMPONENTS_CATEGORY = "components";

/** Blog posts — docs under the `blog/` content folder. */
export function getBlogPosts() {
  return getDocsByCategory(BLOG_CATEGORY);
}

/** Component docs — docs under the `components/` content folder. */
// export function getComponentDocs() {
//   return getDocsByCategory(COMPONENTS_CATEGORY);
// }

/** Project docs — docs under the `projects/` content folder. */
export function getProjectPosts() {
  return getDocsByCategory(PROJECTS_CATEGORY);
}

/**
 * Minimal doc data for client components (command menu, nav) that don't need
 * the full MDX content. Reduces serialization overhead.
 */
export function getDocPreviews(): DocPreview[] {
  return getAllDocs().map((doc) => ({
    slug: doc.slug,
    title: doc.metadata.title,
    category: doc.metadata.category,
    logo: doc.metadata.logo,
    period: doc.metadata.period,
  }));
}

export function findNeighbour(docs: Doc[], slug: string) {
  const len = docs.length;

  for (let i = 0; i < len; ++i) {
    if (docs[i].slug === slug) {
      return {
        previous: i > 0 ? docs[i - 1] : null,
        next: i < len - 1 ? docs[i + 1] : null,
      };
    }
  }

  return { previous: null, next: null };
}
