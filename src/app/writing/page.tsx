import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { POSTS, readingMinutes } from "@/lib/content";
import { formatDate } from "@/lib/site";

export const metadata: Metadata = {
  title: "Writing",
  description: "Notes on Power BI modelling, testing data and the things that caught me out.",
};

export default function Writing() {
  return (
    <>
      <PageHeader kicker="Writing" title="Notes from the projects">
        What I learnt building them, mostly the parts that didn&apos;t work the first time.
      </PageHeader>
      <ul className="max-w-3xl divide-y divide-line border-y border-line">
        {POSTS.map(({ slug, meta }) => (
          <li key={slug}>
            <Link href={`/writing/${slug}/`} className="group grid gap-1 py-7 sm:grid-cols-[9rem_1fr] sm:gap-6">
              <span className="pt-1 text-sm text-ink-3">{formatDate(meta.date)}</span>
              <span>
                <span className="block font-serif text-2xl leading-snug text-ink group-hover:text-accent">{meta.title}</span>
                <span className="mt-2 block text-[15px] leading-relaxed text-ink-2">{meta.summary}</span>
                <span className="mt-3 block text-xs font-medium uppercase tracking-wider text-ink-3">
                  {readingMinutes(slug)} min read · {meta.tags.join(" · ")}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
