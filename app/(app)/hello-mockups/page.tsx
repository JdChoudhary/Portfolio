import type { Metadata } from "next";

import {
  PageHeading,
  PageHeadingTagline,
  PageHeadingTitle,
} from "@/components/page-heading";
import {
  HelloOptionGrid,
  HelloOptionHandwritten,
  HelloOptionMarquee,
  HelloOptionNowStrip,
  HelloOptionStatement,
} from "@/features/portfolio/components/hello-options";

export const metadata: Metadata = {
  title: "Hello mockups",
  robots: {
    index: false,
    follow: false,
  },
};

export default function HelloMockupsPage() {
  return (
    <div className="min-h-svh">
      <PageHeading>
        <PageHeadingTagline>Hello mockups</PageHeadingTagline>
        <PageHeadingTitle>
          Choose the block that goes after Hello.
        </PageHeadingTitle>
      </PageHeading>

      <div className="h-6" />

      <div className="divide-y divide-line">
        <Option label="Option 1" title="Short “Now” strip">
          <HelloOptionNowStrip />
        </Option>

        <Option label="Option 2" title="Handwritten note + focus list">
          <HelloOptionHandwritten />
        </Option>

        <Option label="Option 3" title="Text-only statement">
          <HelloOptionStatement />
        </Option>

        <Option label="Option 4" title="Marquee of tools">
          <HelloOptionMarquee />
        </Option>

        <Option label="Option 5" title="Two-column mini grid">
          <HelloOptionGrid />
        </Option>
      </div>

      <div className="h-12" />
    </div>
  );
}

function Option({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex items-center gap-2 px-4 pt-4 text-sm">
        <span className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-xs text-muted-foreground inset-ring-1 inset-ring-border">
          {label}
        </span>
        <span className="font-medium">{title}</span>
      </div>

      {children}
    </div>
  );
}
