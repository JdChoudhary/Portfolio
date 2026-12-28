import { NewsIcon } from "@/components/icons";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { cn } from "@/lib/utils";

export function BlogEmptyState({ className }: { className?: string }) {
  return (
    <Empty className={cn("py-12", className)}>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <NewsIcon />
        </EmptyMedia>
        <EmptyTitle>No posts yet</EmptyTitle>
        <EmptyDescription>
          I am working on new writing. Check back soon for posts about code,
          design, and everything in between.
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
  );
}
