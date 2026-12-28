import "server-only";

import { unstable_cache } from "next/cache";

import { GITHUB_USERNAME } from "@/config/site";
import type { Activity } from "@/components/contribution-graph";

type GitHubContributionsResponse = {
  contributions: Activity[];
};

const GITHUB_CONTRIBUTIONS_API_URL =
  process.env.GITHUB_CONTRIBUTIONS_API_URL ||
  "https://github-contributions-api.jogruber.de";

export const getGitHubContributions = unstable_cache(
  async (): Promise<Activity[]> => {
    try {
      const res = await fetch(
        `${GITHUB_CONTRIBUTIONS_API_URL}/v4/${encodeURIComponent(GITHUB_USERNAME)}?y=last`,
      );

      if (!res.ok) {
        return [];
      }

      const data = (await res.json()) as Partial<GitHubContributionsResponse>;

      return Array.isArray(data.contributions) ? data.contributions : [];
    } catch {
      return [];
    }
  },
  ["github-contributions"],
  { revalidate: 86400 }, // Cache for 1 day (86400 seconds)
);
