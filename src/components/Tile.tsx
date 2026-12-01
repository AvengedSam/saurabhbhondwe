// One tile on the home page. Every tile is a link, in one of the site's tints.
import Link from "next/link";
import type { ReactNode } from "react";
import type { Tint } from "@/lib/content";

export default function Tile({
  href,
  tint,
  className = "",
  children,
  label,
}: {
  href: string;
  tint: Tint;
  className?: string;
  children: ReactNode;
  label?: string;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      style={{ background: `var(--${tint}-bg)`, color: `var(--${tint}-ink)`, ["--tile-2" as string]: `var(--${tint}-2)` }}
      className={`group relative flex flex-col overflow-hidden rounded-2xl p-5 transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-12px_rgb(0_0_0/0.25)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--tile-2)] sm:p-6 ${className}`}
    >
      <span
        aria-hidden
        className="absolute right-4 top-4 text-lg opacity-40 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
        style={{ color: "var(--tile-2)" }}
      >
        ↗
      </span>
      {children}
    </Link>
  );
}
