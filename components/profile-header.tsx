import { AvatarLights } from "@/features/portfolio/components/avatar-lights";
import { USER } from "@/features/portfolio/data/user";

import { AvatarLightsToggle } from "@/features/portfolio/components/avatar-lights-toggle";
import { FlipSentences } from "./flip-sentences";
import { PronounceMyName } from "./pronounce-my-name";
import { VerifiedIcon } from "./verified-icon";

export function ProfileHeader() {
  return (
    <div className="grid grid-cols-[auto_1fr] items-end gap-x-4 gap-y-2 p-4 sm:gap-x-5 sm:gap-y-4 sm:p-8">
      {/* <figure className="relative col-span-2 min-w-0 sm:col-span-1 sm:col-start-2">
        <GitHubContributions className="pointer-events-none" />
        <figcaption className="pointer-events-none absolute right-4 bottom-4 font-mono text-xs leading-none text-zinc-400 select-none dark:text-zinc-700">
          FIG_001
        </figcaption>
      </figure> */}

      <div className="flex">
        <AvatarLightsToggle className="mx-0.5 flex outline-none sm:mx-0">
          <AvatarLights
            className="ring-border ring-offset-background group-focus-visible/avatar-lights-toggle:ring-1 group-focus-visible/avatar-lights-toggle:ring-offset-2"
            variants={USER.avatarVariants}
          />
        </AvatarLightsToggle>
      </div>

      <div className="flex min-w-0 flex-col">
        <div className="flex flex-nowrap items-center gap-x-1.5 sm:gap-x-2">
          <h1 className="-translate-y-px font-heading text-[clamp(1.2rem,5.6vw,2rem)]/none font-medium tracking-tight whitespace-nowrap">
            {USER.displayName}
          </h1>

          <VerifiedIcon
            className="size-4 shrink-0 select-none sm:size-4.5"
            aria-hidden
          />

          {USER.namePronunciationUrl && (
            <PronounceMyName namePronunciationUrl={USER.namePronunciationUrl} />
          )}
        </div>

        <FlipSentences className="py-0.5 sm:py-1">
          {USER.flipSentences}
        </FlipSentences>
      </div>
    </div>
  );
}
