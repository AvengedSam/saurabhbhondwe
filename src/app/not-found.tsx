import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-xl py-16">
      <p className="text-sm font-medium text-accent">404</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">This page isn&apos;t here</h1>
      <p className="mt-4 font-serif text-xl leading-relaxed text-ink-2">It may have moved, or the link has a typo.</p>
      <div className="mt-8 flex gap-5 text-sm">
        <Link href="/" className="text-accent underline underline-offset-4">Home</Link>
        <Link href="/projects/" className="text-accent underline underline-offset-4">Projects</Link>
        <Link href="/writing/" className="text-accent underline underline-offset-4">Writing</Link>
      </div>
    </div>
  );
}
