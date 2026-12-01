import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { PROJECTS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  description: "Personal projects: Power BI models and reports, data pipelines in Python and SQL, and a browser app.",
};

export default function Projects() {
  return (
    <>
      <PageHeader kicker="Projects" title="Things I built in my own time">
        Each one runs on made-up or open data, so every number can be checked, and each page says why I built it the way I did.
      </PageHeader>
      <ul className="grid gap-5 sm:grid-cols-2">
        {PROJECTS.map(({ slug, meta }) => (
          <li key={slug}>
            <Link href={`/projects/${slug}/`} className="group block h-full overflow-hidden rounded-2xl bg-card ring-1 ring-line transition hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-12px_rgb(0_0_0/0.2)]">
              <div className="aspect-[16/9] overflow-hidden" style={{ background: `var(--${meta.tint}-bg)` }}>
                <Image src={meta.cover} alt="" width={meta.coverW} height={meta.coverH} sizes="(min-width: 640px) 50vw, 100vw" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]" />
              </div>
              <div className="p-5">
                <p className="text-xs font-medium uppercase tracking-wider" style={{ color: `var(--${meta.tint}-2)` }}>
                  {meta.year} · {meta.tags.slice(0, 3).join(" · ")}
                </p>
                <h2 className="mt-2 text-lg font-semibold tracking-tight group-hover:text-accent">{meta.title}</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{meta.summary}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
