// Every project and post on the site. Each is an MDX file in src/content that exports `meta` next to its text.
// A new post is a new MDX file plus one line in POSTS below.
import fs from "node:fs";
import path from "node:path";
import type { MDXContent } from "mdx/types";
import * as pharma from "@/content/projects/pharma-lens.mdx";
import * as finance from "@/content/projects/personal-finance-dashboard.mdx";
import * as larkspur from "@/content/projects/larkspur-sales-model.mdx";
import * as northbeam from "@/content/projects/northbeam-service-desk.mdx";
import * as skills from "@/content/projects/power-bi-agent-skills.mdx";
import * as taxi from "@/content/projects/nyc-taxi-trips.mdx";
import * as hotel from "@/content/projects/hotel-booking-cancellations.mdx";
import * as lateEdits from "@/content/posts/incremental-refresh-late-edits.mdx";
import * as modelCi from "@/content/posts/checking-a-power-bi-model-in-ci.mdx";
import * as statements from "@/content/posts/reading-bank-statements-in-the-browser.mdx";

export type Tint = "teal" | "violet" | "sky" | "lime" | "amber" | "coral" | "sand" | "night";

export interface ProjectMeta {
  title: string;
  summary: string;
  year: string;
  tags: string[];
  cover: string;
  coverAlt: string;
  coverW: number;
  coverH: number;
  tint: Tint;
  repo: string;
  live?: string;
}

export interface PostMeta {
  title: string;
  summary: string;
  date: string; // yyyy-mm-dd
  tags: string[];
}

export interface Entry<M> {
  slug: string;
  meta: M;
  Body: MDXContent;
}

type Module = { meta: Record<string, unknown>; default: MDXContent };
const entry = <M,>(slug: string, mod: Module): Entry<M> => ({ slug, meta: mod.meta as unknown as M, Body: mod.default });

export const PROJECTS: Entry<ProjectMeta>[] = [
  entry("pharma-lens", pharma),
  entry("personal-finance-dashboard", finance),
  entry("larkspur-sales-model", larkspur),
  entry("northbeam-service-desk", northbeam),
  entry("power-bi-agent-skills", skills),
  entry("nyc-taxi-trips", taxi),
  entry("hotel-booking-cancellations", hotel),
];

export const POSTS: Entry<PostMeta>[] = [
  entry<PostMeta>("incremental-refresh-late-edits", lateEdits),
  entry<PostMeta>("checking-a-power-bi-model-in-ci", modelCi),
  entry<PostMeta>("reading-bank-statements-in-the-browser", statements),
].sort((a, b) => b.meta.date.localeCompare(a.meta.date)); // newest first; same date keeps the order above

export const project = (slug: string) => PROJECTS.find((p) => p.slug === slug);
export const post = (slug: string) => POSTS.find((p) => p.slug === slug);

/** Reading time from the post's own words, at about 220 a minute. */
export function readingMinutes(slug: string): number {
  const file = fs.readFileSync(path.join(process.cwd(), "src/content/posts", `${slug}.mdx`), "utf8");
  const text = file.replace(/export const meta = \{[\s\S]*?\n\};/, "").replace(/<[^>]+>/g, " ").replace(/```[\s\S]*?```/g, " ");
  return Math.max(1, Math.round(text.split(/\s+/).filter(Boolean).length / 220));
}
