import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS, project } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const p = project((await params).slug);
  return p ? { title: p.meta.title, description: p.meta.summary, openGraph: { images: [p.meta.cover] } } : {};
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const slug = (await params).slug;
  const entry = project(slug);
  if (!entry) notFound();
  const { meta, Body } = entry;
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <article className="mx-auto max-w-[44rem]">
      <Link href="/projects/" className="text-sm text-ink-3 hover:text-ink">
        ← All projects
      </Link>
      <p className="mt-8 text-xs font-medium uppercase tracking-wider" style={{ color: `var(--${meta.tint}-2)` }}>
        {meta.year} · {meta.tags.join(" · ")}
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{meta.title}</h1>
      <p className="mt-4 font-serif text-xl leading-relaxed text-ink-2">{meta.summary}</p>
      <div className="mt-6 flex flex-wrap gap-3 text-sm">
        {meta.live && (
          <a href={meta.live} className="rounded-full bg-accent px-4 py-2 font-medium text-page transition-opacity hover:opacity-90">
            Open the live demo ↗
          </a>
        )}
        <a href={meta.repo} className="rounded-full px-4 py-2 font-medium ring-1 ring-line transition-colors hover:bg-card">
          Code on GitHub ↗
        </a>
      </div>

      <figure className="my-10 lg:-mx-24">
        <div className="overflow-hidden rounded-2xl p-3 sm:p-5" style={{ background: `var(--${meta.tint}-bg)` }}>
          <Image src={meta.cover} alt={meta.coverAlt} width={meta.coverW} height={meta.coverH} priority sizes="(min-width: 1024px) 900px, 100vw" className="h-auto w-full rounded-lg shadow-[0_8px_30px_-12px_rgb(0_0_0/0.3)]" />
        </div>
      </figure>

      <div className="prose prose-site max-w-none">
        <Body />
      </div>

      <nav aria-label="Next project" className="mt-16 border-t border-line pt-8">
        <Link href={`/projects/${next.slug}/`} className="group block">
          <span className="text-sm text-ink-3">Next project</span>
          <span className="mt-1 block text-xl font-semibold tracking-tight group-hover:text-accent">{next.meta.title} →</span>
        </Link>
      </nav>
    </article>
  );
}
