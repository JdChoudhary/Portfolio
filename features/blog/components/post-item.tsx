import type { ImageProps } from "next/image"
import Image from "next/image"
import Link from "next/link"
import { format } from "date-fns"
import { ArrowUpRightIcon } from "lucide-react"

import { NewsIcon } from "@/components/icons"
import type { Doc } from "@/features/blog/types/document"

type HeadingTypes = "h2" | "h3" | "h4"

export function PostItem({
  post,
  headingAs,
  imageLoading = "lazy",
}: {
  post: Doc
  headingAs?: HeadingTypes
  imageLoading?: ImageProps["loading"]
}) {
  const Heading = headingAs ?? "h2"

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group/post flex items-center gap-4 rounded-xl p-4 transition-colors duration-200 ease-out hover:bg-accent-muted focus-visible:bg-accent-muted"
    >
      <div className="relative aspect-video w-16 shrink-0 overflow-hidden rounded-md bg-muted select-none inset-ring-1 inset-ring-black/15 dark:inset-ring-white/15">
        {post.metadata.image ? (
          <Image
            src={post.metadata.image}
            alt={post.metadata.title}
            width={1200}
            height={630}
            quality={100}
            loading={imageLoading}
            unoptimized
            className="size-full object-cover grayscale transition-[filter] duration-300 ease-out group-hover/post:grayscale-0"
          />
        ) : (
          <div className="flex size-full items-center justify-center text-muted-foreground">
            <NewsIcon className="size-4" />
          </div>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <Heading className="leading-snug font-medium text-balance">
          {post.metadata.title}

          {(post.metadata.new || post.metadata.updated) && (
            <span className="pointer-events-none ml-2 inline-block size-2 -translate-y-px rounded-full bg-info align-middle">
              <span className="sr-only">
                {post.metadata.new ? "New" : "Updated"}
              </span>
            </span>
          )}
        </Heading>

        <dl className="mt-0.5 text-sm text-muted-foreground">
          <dt className="sr-only">Published on</dt>
          <dd>
            <time dateTime={new Date(post.metadata.createdAt).toISOString()}>
              {format(new Date(post.metadata.createdAt), "dd.MM.yyyy")}
            </time>
          </dd>
        </dl>
      </div>

      <ArrowUpRightIcon className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 ease-out group-hover/post:translate-x-0.5 group-hover/post:-translate-y-0.5" />
    </Link>
  )
}
