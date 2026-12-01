import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { POSTS, post, readingMinutes } from "@/lib/content";
import { formatDate } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/writing/[slug]">): Promise<Metadata> {
  const p = post((await params).slug);
  return p ? { title: p.meta.title, description: p.meta.summary, openGraph: { type: "article", publishedTime: p.meta.date } } : {};
}

export default async function PostPage({ params }: PageProps<"/writing/[slug]">) {
  const slug = (await params).slug;
  const entry = post(slug);
  if (!entry) notFound();
  const { meta, Body } = entry;
  const others = POSTS.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <article className="mx-auto max-w-[42rem]">
      <Link href="/writing/" className="text-sm text-ink-3 hover:text-ink">
        ← All writing
      </Link>
      <p className="mt-8 text-sm text-ink-3">
        <time dateTime={meta.date}>{formatDate(meta.date)}</time> · {readingMinutes(slug)} min read
      </p>
      <h1 className="mt-2 font-serif text-4xl leading-tight tracking-tight sm:text-[44px]">{meta.title}</h1>
      <p className="mt-4 font-serif text-xl italic leading-relaxed text-ink-2">{meta.summary}</p>
      <hr className="my-10 border-line" />
      <div className="prose prose-site max-w-none">
        <Body />
      </div>
      {others.length > 0 && (
        <nav aria-label="More writing" className="mt-16 border-t border-line pt-8">
          <p className="text-sm text-ink-3">More writing</p>
          <ul className="mt-3 space-y-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/writing/${o.slug}/`} className="font-serif text-xl text-ink hover:text-accent">
                  {o.meta.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </article>
  );
}
