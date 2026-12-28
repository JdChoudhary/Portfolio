import { remarkHeading } from "fumadocs-core/mdx-plugins/remark-heading";
import type { MDXRemoteProps } from "next-mdx-remote/rsc";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypeExternalLinks from "rehype-external-links";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";

import { UTM_PARAMS } from "@/config/site";
import { generator } from "@/lib/auto-type-table";
import { rehypeAddQueryParams } from "@/lib/rehype-add-query-params";
import {
  rehypeCodeRawString,
  rehypeHighlightCode,
  rehypeHighlightCodeRawString,
} from "@/lib/rehype-code-block";
// import { rehypeComponent } from "@/lib/rehype-component";
import { rehypeNpmCommand } from "@/lib/rehype-npm-command";
import { rehypeUnwrapImageParagraph } from "@/lib/rehype-unwrap-image-paragraph";
import { remarkCodeImport } from "@/lib/remark-code-import";
import { cn } from "@/lib/utils";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Tabs,
  TabsContent,
  TabsIndicator,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Code } from "@/components/ui/typography";
import { CodeCollapsibleWrapper } from "@/components/code-collapsible-wrapper";
import { ComponentSource } from "@/components/component-source";
import { AutoTypeTable } from "@/features/blog/components/auto-type-table";
// import { DocSponsors } from "@/features/blog/components/doc-sponsors";
// import { DocTestimonial } from "@/features/blog/components/doc-testimonial";
// import { DocTestimonial2 } from "@/features/blog/components/doc-testimonial-2";

import { Callout } from "./callout";
import { CodeTabs } from "./code-tabs";
import { ComponentPreview } from "./component-preview";
import {
  FramedImage,
  getYouTubeId,
  IframeEmbed,
  VideoEmbed,
  YouTubeEmbed,
} from "./embed";
import { Heading } from "./heading";
import { mdxCodeBlockComponents } from "./mdx-code-block";

const components: MDXRemoteProps["components"] = {
  h1: (props: React.ComponentProps<"h1">) => <Heading as="h1" {...props} />,
  h2: (props: React.ComponentProps<"h2">) => <Heading as="h2" {...props} />,
  h3: (props: React.ComponentProps<"h3">) => <Heading as="h3" {...props} />,
  h4: (props: React.ComponentProps<"h4">) => <Heading as="h4" {...props} />,
  h5: (props: React.ComponentProps<"h5">) => <Heading as="h5" {...props} />,
  h6: (props: React.ComponentProps<"h6">) => <Heading as="h6" {...props} />,
  table: Table,
  thead: TableHeader,
  tbody: TableBody,
  tr: TableRow,
  th: TableHead,
  td: TableCell,
  ...mdxCodeBlockComponents,
  code: Code,
  img: ({
    className,
    width,
    height,
    title,
    alt,
    caption,
    ...props
  }: React.ComponentProps<"img"> & { caption?: React.ReactNode }) => {
    // Raw HTML images (e.g. inside custom grids) keep their explicit size
    // and classes. Markdown images get the framed, zoomable treatment.
    if (className || width !== undefined || height !== undefined) {
      return (
        <img
          {...props}
          alt={alt ?? ""}
          title={title}
          width={width}
          height={height}
          className={cn("not-prose h-auto max-w-full rounded-xl", className)}
        />
      );
    }

    return (
      <FramedImage
        {...props}
        alt={alt ?? ""}
        caption={caption ?? title ?? (alt || undefined)}
      />
    );
  },
  video: ({ className, ...props }: React.ComponentProps<"video">) => (
    <VideoEmbed {...props} className={cn("h-auto w-full", className)} />
  ),
  iframe: (props: React.ComponentProps<"iframe">) => {
    const src = typeof props.src === "string" ? props.src : undefined;
    const youtubeId = getYouTubeId(src);

    if (youtubeId) {
      return (
        <YouTubeEmbed
          videoId={youtubeId}
          title={props.title || "YouTube video"}
        />
      );
    }

    const { className, height, width, style, ...rest } = props;
    const hasFixedHeight = height !== undefined && height !== "";

    return (
      <div className="not-prose relative my-[1.25em]">
        <iframe
          {...rest}
          width={width ?? "100%"}
          height={height}
          style={style}
          className={cn(
            hasFixedHeight ? "w-full" : "aspect-video w-full",
            "rounded-xl",
            className
          )}
        />

        <div className="pointer-events-none absolute inset-0 rounded-xl inset-ring-1 inset-ring-black/10 dark:inset-ring-white/10" />
      </div>
    );
  },
  ComponentPreview,
  ComponentSource,
  CodeCollapsibleWrapper,
  CodeTabs,
  Callout,
  Steps: ({ className, ...props }: React.ComponentProps<"div">) => (
    <div
      className={cn(
        "relative md:ml-3 md:pl-7 prose-h3:text-base",
        className,
      )}
      {...props}
    />
  ),
  Step: ({ className, ...props }: React.ComponentProps<"h3">) => (
    <h3 className={cn("step font-medium", className)} {...props} />
  ),
  Tabs,
  TabsList,
  TabsIndicator,
  TabsTrigger,
  TabsContent,
  TabsListInstallType: () => (
    <TabsList>
      <TabsTrigger value="cli">Command</TabsTrigger>
      <TabsTrigger value="manual">Manual</TabsTrigger>
      <TabsIndicator />
    </TabsList>
  ),
  YouTubeEmbed,
  IframeEmbed,
  VideoEmbed,
  FramedImage,
  // DocTestimonial,
  // DocTestimonial2,
  // DocSponsors,
  AutoTypeTable: (props) => <AutoTypeTable {...props} generator={generator} />,
};

const options: MDXRemoteProps["options"] = {
  mdxOptions: {
    remarkPlugins: [remarkGfm, remarkCodeImport, remarkHeading],
    rehypePlugins: [
      [rehypeExternalLinks, { target: "_blank", rel: "nofollow noopener" }],
      rehypeSlug,
      rehypeUnwrapImageParagraph,
      // rehypeComponent,
      rehypeCodeRawString,
      rehypeHighlightCode,
      rehypeHighlightCodeRawString,
      rehypeNpmCommand,
      [rehypeAddQueryParams, UTM_PARAMS],
    ],
  },
};

export function MDX({ code }: { code: string }) {
  return <MDXRemote source={code} components={components} options={options} />;
}
