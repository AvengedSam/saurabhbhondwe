"use client";

// Name, one line and the section links. A fixed panel on the left on wide screens, a top bar on phones.
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV, SITE } from "@/lib/site";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href.replace(/\/$/, ""));
}

function ExternalLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`flex gap-4 text-sm ${className}`}>
      <a href={SITE.github} className="text-panel-2 transition-colors hover:text-panel-ink">
        GitHub <span aria-hidden>↗</span>
      </a>
      <a href={SITE.linkedin} className="text-panel-2 transition-colors hover:text-panel-ink">
        LinkedIn <span aria-hidden>↗</span>
      </a>
    </div>
  );
}

export default function SidePanel() {
  const pathname = usePathname();
  return (
    <>
      <header className="sticky top-0 z-20 bg-panel px-5 pt-4 pb-3 text-panel-ink lg:hidden">
        <Link href="/" className="block text-[17px] font-semibold tracking-tight">
          {SITE.name}
        </Link>
        <nav aria-label="Main" className="mt-2 flex gap-5 text-sm">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(pathname, item.href) ? "page" : undefined}
              className={`border-b-2 pb-1 transition-colors ${
                isActive(pathname, item.href) ? "border-mint text-panel-ink" : "border-transparent text-panel-2 hover:text-panel-ink"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>

      <aside className="hidden bg-panel text-panel-ink lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-72 lg:shrink-0 lg:flex-col lg:px-8 lg:py-12">
        <Link href="/" className="text-2xl font-semibold leading-tight tracking-tight">
          {SITE.name}
        </Link>
        <p className="mt-2 text-sm leading-relaxed text-mint">{SITE.line}</p>
        <nav aria-label="Main" className="mt-12">
          <ul className="space-y-1">
            {NAV.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`group flex items-center gap-3 py-1.5 text-[15px] transition-colors ${
                      active ? "text-panel-ink" : "text-panel-2 hover:text-panel-ink"
                    }`}
                  >
                    <span
                      aria-hidden
                      className={`h-px transition-all ${active ? "w-8 bg-mint" : "w-4 bg-panel-2/60 group-hover:w-8 group-hover:bg-panel-ink"}`}
                    />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <ExternalLinks className="mt-auto" />
      </aside>
    </>
  );
}
