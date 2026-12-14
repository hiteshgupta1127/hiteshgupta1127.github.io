import type { MetadataRoute } from "next";

import { morePages, primaryNav, secondaryNav } from "@/content/navigation";
import { notes } from "@/content/notes";
import { posts } from "@/content/posts";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { theme } from "@/lib/theme";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!theme.fullSite) return [{ url: profile.url, changeFrequency: "monthly", priority: 1 }];

  const navItems = [...primaryNav, ...secondaryNav, ...morePages];
  const pages = [...new Set(["/", ...navItems.map(({ href }) => href)])];

  return [
    ...pages.map((path) => ({ url: new URL(path, profile.url).href, changeFrequency: "monthly" as const })),
    ...projects.map(({ slug }) => ({ url: `${profile.url}/projects/${slug}` })),
    ...posts.map(({ slug, date }) => ({ url: `${profile.url}/writing/${slug}`, lastModified: date })),
    ...notes.map(({ slug, date }) => ({ url: `${profile.url}/notes/${slug}`, lastModified: date })),
  ];
}
