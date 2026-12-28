import { LICENSE, SOURCE_CODE_GITHUB_URL } from "@/config/site";
import { cn } from "@/lib/utils";
import type { BuildInfo } from "@/lib/build-info";
import { getBuildInfo, getStack } from "@/lib/build-info";
import { FluidGradientText } from "@/components/fluid-gradient-text";
import AnimatedSignature from "@/components/signature";
import { getProjectPosts } from "@/features/blog/data/documents";
import { SOCIAL } from "@/features/portfolio/data/social-links";
import { USER } from "@/features/portfolio/data/user";
import DrawSignature from "./DrawSignature";

const INSPIRED_BY = [
  "Tailwind CSS",
  "shadcn/ui",
  "Vercel",
  "Apple",
  "Evil Charts",
  "Devouring Details",
  "Skiper UI",
  "Making Software",
  "shadcncraft",
];

const OPENPANEL_URL =
  "https://openpanel.dev?utm_source=jdchoudhary.com&utm_medium=referral&utm_campaign=footer";

const SITE_TITLE = "jdchoudhary.com";

export function SiteFooter() {
  const xLink = SOCIAL.x;
  const githubLink = SOCIAL.github;
  const linkedinLink = SOCIAL.linkedin;

  const build = getBuildInfo();
  const stack = getStack();
  const projectCount = getProjectPosts().length;

  return (
    <footer className="max-w-screen overflow-x-clip px-3 sm:px-6">
      <div className="-mx-3 sm:-mx-6">
        <div className="px-3 sm:px-6">
          <div className="mx-auto group-data-[layout=wide]/layout:container md:max-w-3xl">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 px-4 py-3 text-sm">
              <span className="font-medium">{SITE_TITLE}</span>
              <span className="text-muted-foreground">{USER.bio}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="-mx-3 sm:-mx-6">
        <div className="px-3 sm:px-6">
          <div className="mx-auto group-data-[layout=wide]/layout:container md:max-w-3xl">
            <dl className="grid grid-cols-2 font-mono md:grid-cols-4">
              <Field label="Crafted by">
                <FooterLink href={xLink.href}>{xLink.handle}</FooterLink>
              </Field>

              <Field label="Build">
                <BuildValue build={build} />
              </Field>

              <Field label="Build date">
                <time dateTime={build.date}>{build.date}</time>
              </Field>

              <Field label="Projects">{projectCount} items</Field>

              <Field label="Deployed on">
                <span className="font-sans" aria-hidden>
                  ▲
                </span>
                <span className="sr-only">Vercel</span>
              </Field>

              <Field label="Source code">
                <FooterLink href={SOURCE_CODE_GITHUB_URL}>GitHub</FooterLink>
              </Field>

              <Field label="License">
                <FooterLink href={LICENSE.url}>{LICENSE.name}</FooterLink>
              </Field>

              <Field label="Typeface">
                <FooterLink href="https://rsms.me/inter/">Inter</FooterLink>
              </Field>

              <Field className="col-span-2" label="Stack">
                <ul className="flex flex-col gap-1">
                  {stack.map(({ name, version }) => (
                    <li key={name}>
                      {name}@{version}
                    </li>
                  ))}
                </ul>
              </Field>

              <Field label="Analytics">
                <FooterLink href={OPENPANEL_URL}>OpenPanel</FooterLink>
              </Field>

              <Field label="For agents">
                <ul className="flex flex-col gap-1">
                  <li>
                    <FooterLink href="/llms.txt">llms.txt</FooterLink>
                  </li>
                  <li>
                    <FooterLink href="/index.md">index.md</FooterLink>
                  </li>
                  <li>
                    <FooterLink href="/rss">RSS Feed</FooterLink>
                  </li>
                </ul>
              </Field>

              <Field className="col-span-2" label="Inspired by">
                <ul className="grid grid-cols-2 gap-x-6 gap-y-1">
                  {INSPIRED_BY.map((name) => (
                    <li key={name}>{name}</li>
                  ))}
                </ul>
              </Field>

              <Field label="Social">
                <ul className="flex flex-col gap-1">
                  <li>
                    <FooterLink href={xLink.href}>X</FooterLink>
                  </li>
                  <li>
                    <FooterLink href={githubLink.href}>GitHub</FooterLink>
                  </li>
                  <li>
                    <FooterLink href={linkedinLink.href}>LinkedIn</FooterLink>
                  </li>
                </ul>
              </Field>

              <Field label="Approved by">
                <div className="flex h-full flex-col justify-end gap-2">
                  {/* <AnimatedSignature className="h-auto w-28 self-start p-0 text-foreground sm:w-32" /> */}
                  <DrawSignature className="max-w-md" />

                  <a
                    className="w-fit rounded-full bg-muted px-3 py-1.5 font-sans text-sm/none font-medium tracking-wide transition-colors hover:bg-muted/80"
                    href={xLink.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {USER.displayName}
                  </a>
                </div>
              </Field>
            </dl>
          </div>
        </div>
      </div>

      <FluidGradientText text="JD ChoudharY" svgViewBoxHeight={150} />

      <div className="pb-[env(safe-area-inset-bottom,0)]" />
    </footer>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const isExternal = href.startsWith("http");

  return (
    <a
      className="link-underline"
      href={href}
      {...(isExternal ? { target: "_blank", rel: "noopener" } : {})}
    >
      {children}
    </a>
  );
}

function BuildValue({ build }: { build: BuildInfo }) {
  if (!build.commitShortSha) {
    return (
      <span className="text-muted-foreground">
        {build.environment === "development" ? "local" : "unavailable"}
      </span>
    );
  }

  return (
    <>
      {build.commitUrl ? (
        <FooterLink href={build.commitUrl}>{build.commitShortSha}</FooterLink>
      ) : (
        build.commitShortSha
      )}

      {build.environment !== "production" && (
        <span className="text-muted-foreground">
          {" "}
          ({build.environment === "development" ? "local" : build.environment})
        </span>
      )}
    </>
  );
}

function Field({
  className,
  label,
  children,
}: {
  className?: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "group/field relative flex min-w-0 flex-col gap-1.5 bg-background px-4 py-3",
        className,
      )}
    >
      <span
        className="pointer-events-none absolute inset-px rounded-xl bg-accent-muted opacity-0 transition-opacity duration-200 ease-out group-hover/field:opacity-100"
        aria-hidden
      />

      <dt className="relative text-[0.625rem]/4 font-medium tracking-wider text-muted-foreground uppercase">
        {label}
      </dt>
      <dd className="relative flex-1 text-sm">{children}</dd>
    </div>
  );
}
