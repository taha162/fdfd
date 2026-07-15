import type { MetadataRoute } from "next";

import { content } from "@/lib/content";

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const profile = await content.getProfile();

  return {
    name: `${profile.fullName} — Portfolio`,
    short_name: profile.fullName.split(" ")[0],
    description: profile.shortBio,
    start_url: "/",
    display: "standalone",
    background_color: "#0b0c0e",
    theme_color: "#0b0c0e",
    icons: [{ src: "/favicon.ico", sizes: "any", type: "image/x-icon" }],
  };
}
