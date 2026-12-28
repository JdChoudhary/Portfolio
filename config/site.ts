import type { Route } from "next";

import type { NavItem } from "@/types/nav";
import { SOCIAL } from "@/features/portfolio/data/social-links";
import { USER } from "@/features/portfolio/data/user";

export const SITE_INFO = {
  name: USER.displayName,
  title: "JD Choudhary | Jagdeep Boadlia - Personal Website",
  url: process.env.NEXT_PUBLIC_APP_URL || "https://jdchoudhary.com",
  ogImage:
    "https://res.cloudinary.com/dq9phb7ge/image/upload/t_Profile/v1725972490/xkuimowrf4uur606tqij_c_crop_w_1200_h_1200_ar_1_1_g_auto_ajdip4.jpg",
  description:
    "Official website of JD Choudhary, also known as Jagdeep Boadlia. Explore JD's portfolio, projects, and professional journey.",
  ogDescription:
    "Explore the work and life of JD Choudhary (Jagdeep Boadlia). Discover projects, achievements, and more.",
  keywords: USER.keywords,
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
