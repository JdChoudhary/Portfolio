/** Category identifiers, derived from the doc's content subfolder. */
export const BLOG_CATEGORY = "blog"
export const PROJECTS_CATEGORY = "projects"

export type DocMetadata = {
  title: string
  description: string
  /**
   * Social/OG image URL for the post.
   * Use an absolute URL or a path under /public. Recommended size: 1200x630.
   */
  image?: string
  /**
   * Category identifier, derived from the doc's content subfolder
   * (e.g. `content/components/*` → "components"). Not declared in frontmatter;
   * injected when docs are read. Used for filtering (see getDocsByCategory).
   */
  category?: string
  /**
   * Flag to show a "New" badge/highlight in the UI.
   */
  new?: boolean
  updated?: boolean
  /**
   * Flag to pin the post to the top of the list.
   */
  pinned?: boolean
  /**
   * Flag to show a lock icon (locked/private project) in the UI.
   */
  locked?: boolean
  /**
   * Post creation date as an ISO date string (e.g. YYYY-MM-DD). Used for sorting.
   * Frontmatter `date` is accepted as an alias and normalized to this field.
   */
  createdAt: string
  /**
   * Last updated date as an ISO date string (e.g. YYYY-MM-DD).
   */
  updatedAt: string
  /**
   * Tags for blog posts. Displayed as chips on the post page.
   */
  tags?: string[]
  /**
   * Set to false to hide a doc from lists, routes and feeds.
   */
  isPublished?: boolean
  /**
   * Project period for display and sorting (projects only).
   */
  period?: {
    start: string
    end?: string
  }
  /**
   * Tags/technologies for chips or filtering (projects only).
   */
  skills?: string[]
  /**
   * Public URL (site, repository, demo, or video) (projects only).
   */
  link?: string
  /**
   * Logo image URL (absolute or path under /public) (projects only).
   */
  logo?: string
}

export type Doc = {
  /** Parsed frontmatter metadata from the MDX file. */
  metadata: DocMetadata
  /** Slug derived from the MDX filename (without extension). */
  slug: string
  /** MDX content body without frontmatter. */
  content: string
}

/**
 * Minimal doc data for client components that don't need the full content.
 * Reduces serialization overhead and bundle size.
 */
export type DocPreview = {
  slug: string
  title: string
  category?: string
  /** Project logo image URL (projects only). */
  logo?: string
  /** Project period for display (projects only). */
  period?: {
    start: string
    end?: string
  }
}
