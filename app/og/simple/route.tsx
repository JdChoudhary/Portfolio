import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

import { VerifiedIcon } from "@/components/verified-icon";
import { OG_IMAGE, SITE_INFO } from "@/config/site";

export const dynamic = "force-static";

export async function GET() {
  const portrait = await readFile(
    path.join(process.cwd(), "public", SITE_INFO.icon),
  );

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        justifyContent: "space-between",
        padding: "64px 72px",
        width: "100%",
        height: "100%",
        background: "#09090b",
        color: "#a1a1aa",
      }}
    >
      <div style={{ fontSize: 28 }}>{new URL(SITE_INFO.url).hostname}</div>

      <div style={{ display: "flex", alignItems: "center", gap: 36 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`data:image/png;base64,${portrait.toString("base64")}`}
          alt=""
          width={160}
          height={160}
          style={{ borderRadius: 80, border: "2px solid #3f3f46" }}
        />
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              color: "#fafafa",
              fontSize: 64,
              letterSpacing: -2,
            }}
          >
            {SITE_INFO.name}
            <VerifiedIcon width={34} height={34} />
          </div>
          <div style={{ fontSize: 26 }}>Next.js · TypeScript · PostgreSQL</div>
        </div>
      </div>

      <div style={{ fontSize: 26 }}>{SITE_INFO.title}</div>
    </div>,
    { width: OG_IMAGE.width, height: OG_IMAGE.height },
  );
}
