import type { MetadataRoute } from "next";

import { primaryNav } from "@/content/navigation";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { theme } from "@/lib/theme";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!theme.fullSite) return [{ url: profile.url, changeFrequency: "monthly", priority: 1 }];

  const pages = ["/", ...primaryNav.map(({ href }) => href)];

  return [
    ...pages.map((path) => ({ url: new URL(path, profile.url).href, changeFrequency: "monthly" as const })),
    ...projects.map(({ slug }) => ({ url: `${profile.url}/projects/${slug}` })),
  ];
}
