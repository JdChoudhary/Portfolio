import dynamic from "next/dynamic";
import Link from "next/link";

import { MAIN_NAV } from "@/config/site";
import { NavDesktop } from "@/components/nav-desktop";
// import { NavItemGitHub } from "@/components/nav-item-github"
import { ThemeToggle } from "@/components/theme-toggle";
import AnimatedSignature from "./signature";
// import blocks from "@/registry/__blocks__.json"
import { getDocPreviews } from "@/features/blog/data/documents";

// const BrandContextMenu = dynamic(
//   () => import("@/components/brand-context-menu")
// )

const CommandMenu = dynamic(() => import("@/components/command-menu"));

export function SiteHeader() {
  // Minimize data serialized to client component - only send necessary fields
  const docPreviews = getDocPreviews();

  return (
    <header className="sticky top-0 z-50 max-w-screen overflow-x-clip bg-background px-3 sm:px-6">
      <div className="mx-auto flex h-(--header-height) items-center gap-2 px-4 group-has-data-[slot=layout-wide]/layout:container sm:gap-4 md:max-w-3xl">
        {/* <BrandContextMenu> */}
        <Link href="/" aria-label="Home">
          <AnimatedSignature className="h-8 shrink-0" />
        </Link>
        {/* </BrandContextMenu> */}

        <div className="flex-1" />

        <NavDesktop items={MAIN_NAV} />

        <div className="flex items-center gap-1 max-sm:*:data-[slot=command-menu-trigger]:hidden">
          <CommandMenu docs={docPreviews} enabledHotkeys />
          {/* <NavItemGitHub /> */}
          <ThemeToggle />
        </div>

      </div>
    </header>
  );
}
