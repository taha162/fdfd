import { ImageResponse } from "next/og";

import { content } from "@/lib/content";
import { siteUrl } from "@/lib/env";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Portfolio — engineering and design";

/**
 * Default Open Graph card for every route without its own image.
 * Rendered at build time; mirrors the site's instrument-panel aesthetic.
 */
export default async function OpengraphImage() {
  const profile = await content.getProfile();
  const host = new URL(siteUrl).host;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        backgroundColor: "#0b0c0e",
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), " +
          "linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
        color: "#edeff2",
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: 22,
          letterSpacing: 6,
          color: "#7e858e",
          textTransform: "uppercase",
        }}
      >
        Portfolio / Engineering + Design
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div
          style={{
            display: "flex",
            fontSize: 76,
            fontWeight: 700,
            lineHeight: 1.05,
          }}
        >
          {profile.fullName}
        </div>
        <div style={{ display: "flex", fontSize: 34, color: "#31c4ae" }}>
          {profile.headline}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "1px solid rgba(255,255,255,0.16)",
          paddingTop: 28,
          fontSize: 24,
          color: "#a9b0b8",
        }}
      >
        <div style={{ display: "flex" }}>{profile.location}</div>
        <div style={{ display: "flex", color: "#7e858e" }}>{host}</div>
      </div>
    </div>,
    size,
  );
}
