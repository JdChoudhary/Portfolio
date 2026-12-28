export function DocCover({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="px-4 pt-2 pb-4">
      <div className="relative aspect-video overflow-hidden rounded-xl bg-muted inset-ring-1 inset-ring-black/10 dark:inset-ring-white/10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          loading="eager"
          className="size-full object-cover"
        />
      </div>
    </div>
  );
}
