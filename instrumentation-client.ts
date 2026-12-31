import posthog from "posthog-js";

const token = process.env.NEXT_PUBLIC_POSTHOG_KEY;

if (token) {
  posthog.init(token, {
    api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com",
    defaults: "2026-08-30",
    capture_pageview: false,
    autocapture: true,
    capture_pageleave: true,
    enable_heatmaps: true,
  });
}
