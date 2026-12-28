import type { Doc } from "@/features/blog/types/document"

import { PostItem } from "./post-item"

export function PostList({ posts }: { posts: Doc[] }) {
  return (
    <div className="relative -mx-4 pt-2">
      <ul className="space-y-1">
        {posts.map((post, index) => (
          <li key={post.slug}>
            <PostItem
              post={post}
              imageLoading={index <= 3 ? "eager" : "lazy"}
            />
          </li>
        ))}

        {posts.length === 0 && (
          <li className="p-4">
            <p className="font-mono text-sm">No posts found.</p>
          </li>
        )}
      </ul>
    </div>
  )
}
