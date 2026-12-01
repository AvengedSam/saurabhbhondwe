import type { Metadata } from "next";
import Image from "next/image";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Saurabh Bhondwe builds Power BI semantic models and the pipelines that ship them, and is working towards data platform architecture.",
};

export default function About() {
  return (
    <div className="mx-auto grid max-w-4xl gap-10 md:grid-cols-[15rem_1fr] md:gap-14">
      <div>
        <Image src="/images/me.webp" alt="Saurabh Bhondwe" width={480} height={480} priority className="w-40 rounded-2xl ring-1 ring-line md:w-full" />
        <div className="mt-6 flex flex-col gap-2 text-sm">
          <a href={SITE.linkedin} className="text-ink-2 hover:text-accent">LinkedIn ↗</a>
          <a href={SITE.github} className="text-ink-2 hover:text-accent">GitHub ↗</a>
        </div>
      </div>
      <div>
        <p className="text-sm font-medium text-accent">About</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Hello, I&apos;m Saurabh</h1>
        <div className="prose prose-site mt-6 max-w-none">
          <p>
            I build Power BI semantic models and everything that gets them to people safely: star schemas, DAX, SQL, incremental refresh, row-level
            security and CI/CD. The design side is the part I enjoy most, working out what a model should look like before anyone writes a measure.
          </p>
          <p>
            The projects here are ones I built in my own time on made-up or open data, so every number can be checked. Each one has the reasoning written
            down, including the things that went wrong.
          </p>
          <p>
            At the moment I&apos;m working towards data platform architecture, and finding out how far AI coding agents can go when the design is clear. The
            finance dashboard is that test: I designed it, and the agents wrote every line of code.
          </p>
          <p>Away from data I make ambient and post-rock music as Aestherian.</p>
        </div>
      </div>
    </div>
  );
}
