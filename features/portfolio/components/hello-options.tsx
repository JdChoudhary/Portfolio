import {
  BookOpenIcon,
  BriefcaseIcon,
  HammerIcon,
  MousePointerClickIcon,
  RocketIcon,
  ServerIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";
import {
  BunIcon,
  ClaudeIcon,
  CursorIcon,
  GitHubIcon,
  OpenAIIcon,
  ReactIcon,
  ResendIcon,
  ShadcnIcon,
  TailwindCssIcon,
  TsIcon,
  VercelIcon,
} from "@/components/icons";

const ICON_CHIP_CLASS =
  "flex size-6 shrink-0 items-center justify-center rounded-md border border-muted-foreground/15 bg-muted text-muted-foreground ring-1 ring-line ring-offset-1 ring-offset-background select-none [&_svg]:size-3.5";

const LINK_CLASS =
  "link-underline font-medium text-foreground decoration-current/30 hover:decoration-current";

/* -------------------------------------------------------------------------- */
/* Option 1 — Short "Now" strip                                                */
/* -------------------------------------------------------------------------- */

export function HelloOptionNowStrip() {
  return (
    <section className="px-4 pt-12 pb-6">
      <div className="divide-y divide-line overflow-hidden rounded-xl bg-surface/50 inset-ring-1 inset-ring-border">
        <div className="flex items-center gap-3 px-4 py-3">
          <div className={ICON_CHIP_CLASS} aria-hidden>
            <HammerIcon />
          </div>
          <span className="w-20 shrink-0 text-sm text-muted-foreground">
            Building
          </span>
          <span className="min-w-0 text-sm font-medium">
            <a href="/projects/formyst" className={LINK_CLASS}>
              Formyst
            </a>
            {" & "}
            <a href="/projects/prlens" className={LINK_CLASS}>
              PRLens
            </a>
          </span>
        </div>

        <div className="flex items-center gap-3 px-4 py-3">
          <div className={ICON_CHIP_CLASS} aria-hidden>
            <BookOpenIcon />
          </div>
          <span className="w-20 shrink-0 text-sm text-muted-foreground">
            Learning
          </span>
          <span className="min-w-0 text-sm font-medium">
            Backend systems
          </span>
        </div>

        <div className="flex items-center gap-3 px-4 py-3">
          <div className={ICON_CHIP_CLASS} aria-hidden>
            <BriefcaseIcon />
          </div>
          <span className="w-20 shrink-0 text-sm text-muted-foreground">
            Open to
          </span>
          <span className="flex min-w-0 items-center gap-2 text-sm font-medium">
            <span className="size-1.5 shrink-0 rounded-full bg-success" aria-hidden />
            Full-time roles and internships
          </span>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Option 2 — Handwritten note + focus list                                    */
/* -------------------------------------------------------------------------- */

export function HelloOptionHandwritten() {
  return (
    <section className="relative px-4 pt-12 pb-6">
      <div className="flex items-end gap-2" aria-hidden>
        <p className="-rotate-2 font-handwriting text-2xl leading-none text-foreground/80">
          currently obsessed with
        </p>

        <svg
          viewBox="0 0 46 34"
          className="h-8 w-10 text-muted-foreground/60"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M6 4C14 16 24 24 38 28" />
          <path d="M30 28L38 28L35 20" />
        </svg>
      </div>

      <ul className="mt-4 flex flex-wrap gap-2">
        <li className="inline-flex items-center gap-2 rounded-xl bg-muted/50 px-3 py-2 text-sm font-medium inset-ring-1 inset-ring-border">
          <ServerIcon className="size-4 text-muted-foreground" aria-hidden />
          clean backend systems
        </li>

        <li className="inline-flex items-center gap-2 rounded-xl bg-muted/50 px-3 py-2 text-sm font-medium inset-ring-1 inset-ring-border">
          <MousePointerClickIcon
            className="size-4 text-muted-foreground"
            aria-hidden
          />
          small interface details
        </li>

        <li className="inline-flex items-center gap-2 rounded-xl bg-muted/50 px-3 py-2 text-sm font-medium inset-ring-1 inset-ring-border">
          <RocketIcon className="size-4 text-muted-foreground" aria-hidden />
          shipping and learning
        </li>
      </ul>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Option 3 — Text-only statement                                              */
/* -------------------------------------------------------------------------- */

export function HelloOptionStatement() {
  return (
    <section className="px-4 pt-12 pb-6">
      <p className="max-w-2xl font-heading text-[1.6rem]/[1.25] font-medium tracking-tight text-balance sm:text-[2rem]/[1.2]">
        I build products end to end, from the first idea{" "}
        <span className="text-muted-foreground">to the last detail.</span>
      </p>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Option 4 — Marquee of tools                                                 */
/* -------------------------------------------------------------------------- */

const TOOLS = [
  { name: "TypeScript", icon: <TsIcon /> },
  { name: "React", icon: <ReactIcon /> },
  { name: "Tailwind CSS", icon: <TailwindCssIcon /> },
  { name: "shadcn/ui", icon: <ShadcnIcon /> },
  { name: "GitHub", icon: <GitHubIcon /> },
  { name: "Vercel", icon: <VercelIcon /> },
  { name: "Cursor", icon: <CursorIcon /> },
  { name: "Claude", icon: <ClaudeIcon /> },
  { name: "OpenAI", icon: <OpenAIIcon /> },
  { name: "Bun", icon: <BunIcon /> },
  { name: "Resend", icon: <ResendIcon /> },
];

export function HelloOptionMarquee() {
  return (
    <section className="pt-12 pb-6">
      <p className="px-4 text-sm text-muted-foreground">
        tools I reach for daily
      </p>

      <div className="relative mt-4 overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          <ToolGroup />
          <ToolGroup aria-hidden />
        </div>
      </div>
    </section>
  );
}

function ToolGroup({ ...props }: React.ComponentProps<"ul">) {
  return (
    <ul className="flex shrink-0 gap-2 pr-2" {...props}>
      {TOOLS.map((tool) => (
        <li
          key={tool.name}
          className="flex h-8 items-center gap-1.5 rounded-full bg-zinc-50/80 px-3 font-mono text-xs text-foreground inset-ring-1 inset-ring-border dark:bg-zinc-900/80 [&_svg]:size-3.5 [&_svg]:shrink-0 [&_svg]:text-muted-foreground/80"
        >
          {tool.icon}
          {tool.name}
        </li>
      ))}
    </ul>
  );
}

/* -------------------------------------------------------------------------- */
/* Option 5 — Two-column mini grid                                             */
/* -------------------------------------------------------------------------- */

const CARE_POINTS = [
  "Details that make software feel right",
  "Simple systems that are easy to change",
  "Building things people actually use",
];

const CURRENT_POINTS = [
  "Building Formyst and PRLens",
  "Learning backend and distributed systems",
  "Open to full-time roles and internships",
];

export function HelloOptionGrid() {
  return (
    <section className="px-4 pt-12 pb-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <MiniPanel title="I care about" points={CARE_POINTS} />
        <MiniPanel title="Currently" points={CURRENT_POINTS} />
      </div>
    </section>
  );
}

function MiniPanel({
  title,
  points,
}: {
  title: string;
  points: string[];
}) {
  return (
    <div className="rounded-xl bg-surface/50 p-4 inset-ring-1 inset-ring-border">
      <h3 className="font-heading text-xl font-medium tracking-tight">
        {title}
      </h3>

      <ul className="mt-3 space-y-1">
        {points.map((point, index) => (
          <li
            key={point}
            className="flex items-start gap-3 rounded-lg p-2 transition-colors duration-200 ease-out hover:bg-accent-muted"
          >
            <span
              className={cn(
                "mt-px flex size-5 shrink-0 items-center justify-center rounded-md border border-muted-foreground/15 bg-muted font-mono text-[10px] text-muted-foreground ring-1 ring-line ring-offset-1 ring-offset-background select-none",
              )}
              aria-hidden
            >
              {(index + 1).toString().padStart(2, "0")}
            </span>
            <span className="text-sm leading-snug text-muted-foreground">
              {point}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
