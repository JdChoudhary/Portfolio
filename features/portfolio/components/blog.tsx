import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { BlogEmptyState } from "@/features/blog/components/blog-empty-state";
import { PostItem } from "@/features/blog/components/post-item";
import { getBlogPosts } from "@/features/blog/data/documents";
import {
  Panel,
  PanelHeader,
  PanelTitle,
  PanelTitleSup,
} from "@/features/portfolio/components/panel";
import { PanelTitleCopy } from "@/features/portfolio/components/panel-title-copy";

const ID = "blog";

export function Blog() {
  const allPosts = getBlogPosts();

  return (
    <Panel id={ID}>
      <PanelHeader>
        <PanelTitle>
          <a href={`#${ID}`}>Blog</a>
          <PanelTitleSup>({allPosts.length})</PanelTitleSup>
          <PanelTitleCopy id={ID} />
        </PanelTitle>
      </PanelHeader>

      {allPosts.length > 0 ? (
        <>
          <div className="relative -mx-4 pt-2 pb-4">
            <ul className="space-y-1">
              {allPosts.slice(0, 6).map((post) => (
                <li key={post.slug}>
                  <PostItem post={post} headingAs="h3" imageLoading="lazy" />
                </li>
              ))}
            </ul>
          </div>

          <div className="flex justify-center py-4">
            <Button
              className="gap-2 pr-2.5 pl-3"
              variant="secondary"
              size="sm"
              nativeButton={false}
              render={<Link href="/blog" />}
            >
              All posts
              <ArrowRightIcon />
            </Button>
          </div>
        </>
      ) : (
        <div className="px-4 pt-2 pb-4">
          <BlogEmptyState className="p-6" />
        </div>
      )}
    </Panel>
  );
}
