import type { ReactNode } from "react";

export default function PageHeader({ kicker, title, children }: { kicker: string; title: string; children?: ReactNode }) {
  return (
    <header className="mb-10 max-w-2xl">
      <p className="text-sm font-medium text-accent">{kicker}</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
      {children && <div className="mt-4 font-serif text-xl leading-relaxed text-ink-2">{children}</div>}
    </header>
  );
}
