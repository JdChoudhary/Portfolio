import {
  CalendarDaysIcon,
  ClipboardListIcon,
  GitPullRequestIcon,
  MailIcon,
  WalletIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { decodeEmail } from "@/lib/string";
import { XIcon } from "@/components/icons";
import { HelloTitle } from "@/features/portfolio/components/hello-title";
import {
  Panel,
  PanelContent,
  PanelHeader,
} from "@/features/portfolio/components/panel";
import { SOCIAL } from "@/features/portfolio/data/social-links";
import { USER } from "@/features/portfolio/data/user";

const ID = "hello";

export function Hello() {
  const email = decodeEmail(USER.emailB64);

  return (
    <Panel id={ID}>
      <PanelHeader className="flex items-end justify-between gap-3">
        <HelloTitle />

        <span
          className="mr-2 hidden items-center gap-1.5 pb-1 select-none sm:flex"
          aria-hidden
        >
          <svg
            viewBox="0 0 44 24"
            className="h-5 w-7 -scale-x-100 text-muted-foreground/60"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M2 8C14 6 28 10 40 18" />
            <path d="M32 18L40 18L37 11" />
          </svg>

          <span className="-rotate-2 font-handwriting text-lg leading-none text-muted-foreground">
            nice to meet you!
          </span>
        </span>
      </PanelHeader>

      <PanelContent className="space-y-4 pt-4 pb-6 text-[15px] leading-7 text-muted-foreground sm:text-base">
        <p>
          I&apos;m{" "}
          <strong className="font-medium text-foreground">
            Jagdeep Choudhary (JD)
          </strong>
          , a{" "}
          <strong className="font-medium text-foreground">
            full-stack developer
          </strong>{" "}
          and{" "}
          <strong className="font-medium text-foreground">
            B.Tech CSE student
          </strong>{" "}
          based in{" "}
          <strong className="font-medium text-foreground">
            Sonipat, Haryana, India
          </strong>
          . I build web apps and tools for people who care about the craft.
        </p>

        <p>
          I&apos;m currently open to{" "}
          <strong className="font-medium text-foreground">
            full-stack developer and software engineering roles and internships
          </strong>
          . You can reach out on{" "}
          <Chip
            href={SOCIAL.x.href}
            external
            icon={<XIcon />}
          >
            {SOCIAL.x.handle.replace(/^@/, "")}
          </Chip>{" "}
          or by{" "}
          <Chip
            href={`mailto:${email}`}
            icon={<MailIcon />}
          >
            Email
          </Chip>
          .
        </p>

        <div>
          <h3 className="font-heading text-base font-medium tracking-tight text-foreground">
            What I&apos;ve built
          </h3>

          <ul className="mt-2 list-disc space-y-1.5 pl-5 marker:text-muted-foreground/60">
            <li>
              <Chip
                href="/projects/formyst"
                icon={<ClipboardListIcon />}
                iconClassName="text-indigo-600 dark:text-indigo-400"
              >
                Formyst
              </Chip>{" "}
              — a form builder SaaS
            </li>
            <li>
              <Chip
                href="/projects/prlens"
                icon={<GitPullRequestIcon />}
                iconClassName="text-emerald-600 dark:text-emerald-400"
              >
                PRLens
              </Chip>{" "}
              — an AI code review platform
            </li>
            <li>
              <Chip
                href="/projects/eventallify"
                icon={<CalendarDaysIcon />}
                iconClassName="text-sky-600 dark:text-sky-400"
              >
                Eventallify
              </Chip>{" "}
              — a college event management platform
            </li>
            <li>
              <Chip
                href="/projects/ledgr"
                icon={<WalletIcon />}
                iconClassName="text-amber-600 dark:text-amber-400"
              >
                Ledgr
              </Chip>{" "}
              — a personal finance manager
            </li>
          </ul>
        </div>
      </PanelContent>
    </Panel>
  );
}

function Chip({
  href,
  icon,
  children,
  external = false,
  iconClassName,
  className,
}: {
  href: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  external?: boolean;
  iconClassName?: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      {...(external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      className={cn(
        "mx-0.5 inline-flex translate-y-[-1px] items-center gap-1 rounded-md bg-muted/70 py-0.5 pr-2 pl-1 align-baseline text-[0.92em] leading-normal font-medium text-foreground inset-ring-1 inset-ring-border transition-colors hover:bg-muted",
        className,
      )}
    >
      <span
        className={cn(
          "flex size-4 shrink-0 items-center justify-center text-muted-foreground [&_svg]:size-3",
          iconClassName,
        )}
        aria-hidden
      >
        {icon}
      </span>
      {children}
    </a>
  );
}
