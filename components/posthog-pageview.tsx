"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

import { capturePostHogEvent } from "@/lib/events";

export function PostHogPageview() {
  const pathname = usePathname();
  const previousPath = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname || previousPath.current === pathname) return;
    previousPath.current = pathname;
    capturePostHogEvent("$pageview", { $pathname: pathname });
  }, [pathname]);

  return null;
}
