import { GraduationCapIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import {
  Panel,
  PanelHeader,
  PanelTitle,
  PanelTitleSup,
} from "@/features/portfolio/components/panel";
import { PanelTitleCopy } from "@/features/portfolio/components/panel-title-copy";
import { EDUCATION } from "@/features/portfolio/data/education";
import type { Education } from "@/features/portfolio/types/education";

const ID = "education";

export function EducationPanel() {
  return (
    <Panel id={ID}>
      <PanelHeader>
        <PanelTitle>
          <a href={`#${ID}`}>Education</a>
          <PanelTitleSup>({EDUCATION.length})</PanelTitleSup>
          <PanelTitleCopy id={ID} />
        </PanelTitle>
      </PanelHeader>

      <div className="-mx-4 pb-2">
        <ul className="space-y-1">
          {EDUCATION.map((item, index) => (
            <li key={item.id}>
              <EducationItem
                education={item}
                isLast={index === EDUCATION.length - 1}
              />
            </li>
          ))}
        </ul>
      </div>
    </Panel>
  );
}

function EducationItem({
  education,
  isLast,
}: {
  education: Education;
  isLast: boolean;
}) {
  const { school, degree, fieldOfStudy, period, description, skills } =
    education;

  return (
    <div className="flex gap-4 rounded-xl p-4 transition-colors duration-200 ease-out hover:bg-accent-muted">
      <div className="flex flex-col items-center self-stretch">
        <div
          className={cn(
            "flex size-6 shrink-0 items-center justify-center rounded-md select-none",
            "border border-muted-foreground/15 ring-1 ring-line ring-offset-1 ring-offset-background",
            "bg-muted text-muted-foreground [&_svg]:size-3.5",
          )}
          aria-hidden
        >
          <GraduationCapIcon />
        </div>

        {!isLast && (
          <div
            className="mt-2 w-px flex-1 bg-line"
            aria-hidden
          />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="leading-snug font-medium text-balance">{school}</h3>

        <dl className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
          <div>
            <dt className="sr-only">Period</dt>
            <dd>
              <time>
                {period.start}
                {period.end ? ` — ${period.end}` : " — Present"}
              </time>
            </dd>
          </div>

          {degree && (
            <>
              <span aria-hidden className="text-muted-foreground/40">
                ·
              </span>
              <div>
                <dt className="sr-only">Degree</dt>
                <dd>{degree}</dd>
              </div>
            </>
          )}

          {fieldOfStudy && (
            <>
              <span aria-hidden className="text-muted-foreground/40">
                ·
              </span>
              <div>
                <dt className="sr-only">Field of study</dt>
                <dd>{fieldOfStudy}</dd>
              </div>
            </>
          )}
        </dl>

        {description && (
          <p className="mt-2 text-sm text-muted-foreground">{description}</p>
        )}

        {skills && skills.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {skills.map((skill) => (
              <li
                key={skill}
                className="inline-flex items-center rounded-md bg-muted/60 px-2 py-1 font-mono text-xs text-muted-foreground inset-ring-1 inset-ring-border"
              >
                {skill}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
