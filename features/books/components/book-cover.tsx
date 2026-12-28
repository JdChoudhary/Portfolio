import { cn } from "@/lib/utils";

export function BookCover({
  src,
  title,
  className,
}: {
  src: string;
  title: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative [perspective:1000px]",
        className,
      )}
    >
      <div
        className={cn(
          "relative aspect-[3/4] w-full [transform-style:preserve-3d]",
          "transition-transform duration-500 ease-out will-change-transform",
          "group-hover/book-item:[transform:rotateY(-14deg)_translateY(-2px)]",
        )}
      >
        {/* Back cover */}
        <div
          className="absolute inset-0 rounded-r-md rounded-l-sm bg-zinc-200 shadow-[6px_10px_22px_rgba(0,0,0,0.18)] dark:bg-zinc-800 dark:shadow-[6px_10px_24px_rgba(0,0,0,0.55)]"
          style={{ transform: "translateZ(-10px)" }}
          aria-hidden
        />

        {/* Page block on the right edge */}
        <div
          className="absolute inset-y-[1.5%] -right-1 w-2 rounded-r-sm bg-white"
          style={{
            transform: "translateZ(-4px)",
            background:
              "repeating-linear-gradient(90deg, #fafafa 0px, #fafafa 1px, #e4e4e7 1px, #e4e4e7 2px)",
          }}
          aria-hidden
        />

        {/* Front cover */}
        <div
          className="absolute inset-0 overflow-hidden rounded-r-md rounded-l-sm bg-muted shadow-[3px_5px_12px_rgba(0,0,0,0.16)] dark:shadow-[3px_5px_16px_rgba(0,0,0,0.5)]"
          style={{ transform: "translateZ(8px)" }}
          aria-hidden
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={`${title} cover`}
            loading="lazy"
            decoding="async"
            className="size-full object-cover"
          />

          {/* Spine / binding highlight */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-2.5 bg-linear-to-r from-black/30 via-white/15 to-transparent" />

          <div className="pointer-events-none absolute inset-0 rounded-[inherit] inset-ring-1 inset-ring-black/10 dark:inset-ring-white/10" />
        </div>
      </div>
    </div>
  );
}
