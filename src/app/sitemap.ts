import type { MetadataRoute } from "next";
import { POSTS, PROJECTS } from "@/lib/content";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/projects/", "/writing/", "/about/"].map((p) => ({ url: `${SITE.url}${p}` }));
  const projects = PROJECTS.map((p) => ({ url: `${SITE.url}/projects/${p.slug}/` }));
  const posts = POSTS.map((p) => ({ url: `${SITE.url}/writing/${p.slug}/`, lastModified: p.meta.date }));
  return [...pages, ...projects, ...posts];
}
