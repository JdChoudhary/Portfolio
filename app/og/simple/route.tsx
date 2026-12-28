import { ImageResponse } from "next/og";

import { SITE_INFO } from "@/config/site";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = (searchParams.get("title") || SITE_INFO.name).slice(0, 80);
  const description = (
    searchParams.get("description") || SITE_INFO.ogDescription
  ).slice(0, 160);

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          height: "100%",
          width: "100%",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#09090b",
          color: "#fafafa",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 28, color: "#a1a1aa" }}>jdchoudhary.com</div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 68,
              fontWeight: 600,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
            }}
          >
            {title}
          </div>

          <div
            style={{
              fontSize: 30,
              color: "#a1a1aa",
              lineHeight: 1.4,
            }}
          >
            {description}
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 26, color: "#a1a1aa" }}>
          JD Choudhary · Jagdeep Boadlia
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    },
  );
}
