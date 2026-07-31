import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Northstar Field Archive",
    short_name: "Northstar",
    description: "Synthetic field records and a controlled AI retrieval benchmark.",
    start_url: "/",
    display: "standalone",
    background_color: "#f2efe6",
    theme_color: "#16221f",
    orientation: "portrait-primary",
    categories: ["education", "research", "developer tools"],
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
