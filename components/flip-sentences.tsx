"use client";

import { useRef } from "react";
import { useInView, usePageInView } from "motion/react";

import { cn } from "@/lib/utils";
import { TextFlip } from "./text-flip";

export function FlipSentences({
  children,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "ref"> & {
  children: string[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isPageInView = usePageInView();
  const isInView = useInView(ref);

  return (
    <div
      ref={ref}
      className={cn("grid font-mono text-sm text-balance text-muted-foreground", className)}
      {...props}
    >
      {/* Reserve the tallest wrapped sentence so rotations don't shift the page. */}
      {children.map((sentence) => (
        <span key={sentence} aria-hidden className="invisible col-start-1 row-start-1">
          {sentence}
        </span>
      ))}
      <TextFlip
        className="shimmer col-start-1 row-start-1 self-start shimmer-duration-1500 shimmer-once not-dark:shimmer-color-foreground"
        interval={3}
        play={isPageInView && isInView}
      >
        {children}
      </TextFlip>
    </div>
  );
}
