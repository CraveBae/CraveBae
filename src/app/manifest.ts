import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Cravebae",
    short_name: "Cravebae",
    description: "Saw it. Craved it. Found it. Paste a food reel, find the spot.",
    start_url: "/",
    display: "standalone",
    background_color: "#0d0a09",
    theme_color: "#0d0a09",
    orientation: "portrait",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    // Android: once installed, Cravebae shows up in the Instagram share sheet.
    share_target: {
      action: "/",
      method: "GET",
      params: { title: "title", text: "text", url: "url" },
    },
  };
}
