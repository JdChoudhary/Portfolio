import { cn } from "@/lib/utils"

import { ImageZoom } from "./kibo-ui/image-zoom"

export function getYouTubeId(src?: string) {
  if (!src) {
    return null
  }

  const match = src.match(
    /(?:youtube\.com\/(?:embed\/|shorts\/|watch\?.*v=)|youtu\.be\/)([\w-]{11})/
  )

  return match?.[1] ?? null
}

export function YouTubeEmbed({
  videoId,
  title,
}: {
  videoId: string
  title: string
}) {
  return (
    <div className="relative my-[1.25em] overflow-hidden rounded-xl">
      <iframe
        className="aspect-video w-full"
        src={`https://www.youtube.com/embed/${videoId}`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />

      <div className="pointer-events-none absolute inset-0 rounded-xl inset-ring-1 inset-ring-black/10 dark:inset-ring-white/10" />
    </div>
  )
}

export function IframeEmbed({
  className,
  ...props
}: React.ComponentProps<"iframe">) {
  return (
    <div className="relative my-[1.25em]">
      <iframe
        className={cn("aspect-video w-full rounded-xl", className)}
        {...props}
      />

      <div className="pointer-events-none absolute inset-0 rounded-xl inset-ring-1 inset-ring-black/10 dark:inset-ring-white/10" />
    </div>
  )
}

export function VideoEmbed({
  caption,
  className,
  ...props
}: React.ComponentProps<"video"> & {
  caption?: React.ReactNode
}) {
  return (
    <figure className="not-prose my-[1.5em]">
      <div className="relative overflow-hidden rounded-xl bg-black">
        <video
          controls
          playsInline
          preload="metadata"
          className={cn("h-auto w-full", className)}
          {...props}
        />

        <div className="pointer-events-none absolute inset-0 rounded-xl inset-ring-1 inset-ring-black/10 dark:inset-ring-white/10" />
      </div>

      {caption && (
        <figcaption className="mt-2 text-center text-sm text-muted-foreground">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}

export function FramedImage({
  canZoom = true,
  caption,
  className,
  ...props
}: React.ComponentProps<"img"> & {
  canZoom?: boolean
  caption?: React.ReactNode
}) {
  // eslint-disable-next-line jsx-a11y/alt-text
  const image = (
    <img
      {...props}
      className={cn("h-auto max-w-full", className)}
    />
  )

  // Spans keep this valid inside the <p> that markdown wraps images in.
  return (
    <span className="not-prose my-[1.5em] block">
      <span className="relative mx-auto block w-fit max-w-full overflow-hidden rounded-xl">
        {canZoom ? <ImageZoom>{image}</ImageZoom> : image}

        <span className="pointer-events-none absolute inset-0 rounded-xl inset-ring-1 inset-ring-black/10 dark:inset-ring-white/10" />
      </span>

      {caption && (
        <span className="mt-2 block text-center text-sm text-muted-foreground">
          {caption}
        </span>
      )}
    </span>
  )
}
