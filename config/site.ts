import type { Route } from "next";

import type { NavItem } from "@/types/nav";
import { SOCIAL } from "@/features/portfolio/data/social-links";
import { USER } from "@/features/portfolio/data/user";

export const SITE_INFO = {
  name: USER.displayName,
  title: `${USER.displayName} (Jagdeep Choudhary) | ${USER.jobTitle}`,
  url: new URL(process.env.NEXT_PUBLIC_APP_URL || USER.website).origin,
  shareTitle: `${USER.displayName} | ${USER.jobTitle}`,
  icon: USER.avatar,
  description:
    "JD Choudhary, also known as Jagdeep Choudhary and Jagdeep Boadlia, is a full-stack developer building web apps with Next.js, TypeScript, and PostgreSQL.",
};

export const OG_IMAGE = {
  url: "/og/simple",
  type: "image/png",
  width: 1200,
  height: 630,
  alt: SITE_INFO.title,
};

export const LICENSE = {
  name: "MIT License",
  url: "https://github.com/JdChoudhary/Portfolio/blob/main/LICENSE",
};

export const META_THEME_COLORS = {
  light: "#ffffff",
  dark: "#09090b",
};

export const MAIN_NAV: NavItem<Route>[] = [
  {
    title: "Projects",
    href: "/projects",
  },
  {
    title: "Blog",
    href: "/blog",
  },
  {
    title: "Resume",
    href: "/resume",
  },
];

export const MOBILE_NAV: NavItem<Route>[] = [
  {
    title: "Home",
    href: "/",
  },
  ...MAIN_NAV,
];

export const X_HANDLE = SOCIAL.x.handle;
export const GITHUB_USERNAME = SOCIAL.github.handle;
export const SOURCE_CODE_GITHUB_REPO = "JdChoudhary/Portfolio";
export const SOURCE_CODE_GITHUB_URL = "https://github.com/JdChoudhary/Portfolio";

// export const SPONSORSHIP_URL = "https://github.com/sponsors/jdchoudhary";

export const UTM_PARAMS = {
  utm_source: "jdchoudhary.com",
};
