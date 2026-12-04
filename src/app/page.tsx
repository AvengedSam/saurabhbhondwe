// Home: a grid of tiles. Every tile opens a project, a post or the About page.
import Image from "next/image";
import Tile from "@/components/Tile";
import { POSTS, project, type Entry, type ProjectMeta } from "@/lib/content";
import { SITE, formatDate } from "@/lib/site";

function ProjectTile({ entry, className = "", big = false }: { entry: Entry<ProjectMeta>; className?: string; big?: boolean }) {
  const m = entry.meta;
  return (
    <Tile href={`/projects/${entry.slug}/`} tint={m.tint} className={className}>
      <p className="pr-8 text-xs font-medium uppercase tracking-wider" style={{ color: "var(--tile-2)" }}>
        {m.tags.slice(0, 3).join(" · ")}
      </p>
      <h2 className={`mt-2 font-semibold tracking-tight ${big ? "text-2xl sm:text-[28px]" : "text-lg"}`}>{m.title}</h2>
      <p className={`mt-2 leading-relaxed opacity-85 ${big ? "max-w-xl text-[15px]" : "line-clamp-3 text-sm"}`}>{m.summary}</p>
      {m.live && big && (
        <span className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium" style={{ background: "var(--tile-2)", color: "var(--page)" }}>
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--page)" }} aria-hidden />
          Live demo
        </span>
      )}
      <div className={`mt-auto pt-5 ${big ? "-mb-6 sm:-mb-7 sm:pl-10" : "-mb-6 -mr-6 sm:-mb-7 sm:-mr-7"}`}>
        <Image
          src={m.cover}
          alt=""
          width={m.coverW}
          height={m.coverH}
          sizes={big ? "(min-width: 1024px) 640px, 100vw" : "(min-width: 1024px) 320px, 50vw"}
          className="h-auto w-full rounded-t-xl shadow-[0_-6px_24px_-10px_rgb(0_0_0/0.25)] transition-transform duration-300 group-hover:-translate-y-1"
          priority={big}
        />
      </div>
    </Tile>
  );
}

export default function Home() {
  const get = (slug: string) => project(slug)!;
  const latest = POSTS[0];
  return (
    <div className="grid grid-flow-dense grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-6">
      <Tile href="/about/" tint="sand" className="col-span-2 lg:col-span-4">
        <p className="text-sm font-medium" style={{ color: "var(--tile-2)" }}>
          Hello, I&apos;m Saurabh
        </p>
        <h1 className="mt-3 max-w-xl pr-6 text-[26px] font-semibold leading-tight tracking-tight sm:text-[32px]">
          I love building things, and I design them before I build them.
        </h1>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed opacity-85">
          Data models, pipelines and the odd app. I start the way an architect would: how the pieces fit together, which decisions matter and why, and what will
          break first. Then I build it. Everything here is a personal project, built in my own time on made-up or open data.
        </p>
      </Tile>

      <Tile href="/about/" tint="teal" label="About me" className="col-span-1 min-h-52 p-0! lg:col-span-2 lg:row-span-2">
        <Image src="/images/me.webp" alt="" fill sizes="(min-width: 1024px) 320px, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" priority />
      </Tile>

      <ProjectTile entry={get("pharma-lens")} big className="col-span-2 lg:col-span-4 lg:row-span-2" />
      <ProjectTile entry={get("larkspur-sales-model")} className="col-span-2 sm:col-span-1 lg:col-span-2" />

      <ProjectTile entry={get("personal-finance-dashboard")} big className="col-span-2 lg:col-span-4 lg:row-span-2" />
      <ProjectTile entry={get("northbeam-service-desk")} className="col-span-2 sm:col-span-1 lg:col-span-2" />
      <Tile href={`/writing/${latest.slug}/`} tint="night" className="col-span-1 lg:col-span-2">
        <p className="text-xs font-medium uppercase tracking-wider" style={{ color: "var(--tile-2)" }}>
          Latest writing
        </p>
        <h2 className="mt-2 pr-6 font-serif text-xl leading-snug">{latest.meta.title}</h2>
        <p className="mt-auto pt-4 text-sm opacity-70">{formatDate(latest.meta.date)}</p>
      </Tile>
      <ProjectTile entry={get("power-bi-agent-skills")} className="col-span-2 sm:col-span-1 lg:col-span-2" />
      <ProjectTile entry={get("nyc-taxi-trips")} className="col-span-2 sm:col-span-1 lg:col-span-2" />
      <ProjectTile entry={get("hotel-booking-cancellations")} className="col-span-2 lg:col-span-2" />

      <Tile href={SITE.linkedin} tint="night" className="col-span-2 lg:col-span-6">
        <p className="text-xs font-medium uppercase tracking-wider" style={{ color: "var(--tile-2)" }}>
          Power BI work
        </p>
        <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
          <div className="max-w-2xl">
            <h2 className="pr-6 text-2xl font-semibold tracking-tight">Need a hand with Power BI?</h2>
            <p className="mt-2 text-[15px] leading-relaxed opacity-85">
              Semantic models, DAX, report design, incremental refresh, row-level security, or getting a model into a deployment pipeline. If you&apos;d like to
              talk about a role or a project, send me a message on LinkedIn.
            </p>
          </div>
          <span className="inline-flex w-fit shrink-0 items-center rounded-full px-4 py-2 text-sm font-medium" style={{ background: "var(--tile-2)", color: "var(--night-bg)" }}>
            Message me on LinkedIn
          </span>
        </div>
      </Tile>
    </div>
  );
}
