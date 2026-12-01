# saurabhbhondwe.vercel.app

My personal site, live at https://saurabhbhondwe.vercel.app: the projects I build in my own time and notes on what I learnt from them.

It's a static Next.js site with TypeScript and Tailwind. Posts and project write-ups are MDX files in `src/content`, so a new post is one file plus one line in `src/lib/content.ts`. Every page is built to plain HTML, with an RSS feed at `/rss.xml`.

```
npm install
npm run dev
```

Then open http://localhost:3000. `npm run build` writes the whole site to `out/`.
