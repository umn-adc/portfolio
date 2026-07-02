# Abdullahi Abdoullah — Portfolio v2

Personal portfolio built with **Next.js 15 (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion**, designed to deploy on **Vercel**.

Live reference inspirations: [ramzibouzaiene.vercel.app](https://ramzibouzaiene.vercel.app/) · [dhruv-alpha.vercel.app](https://dhruv-alpha.vercel.app/)

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```



## Structure

```
app/            layout (fonts, SEO metadata), page, global styles/theme
components/     Navbar, Hero, About, Skills, Experience, Projects,
                Leadership, Contact, Footer, Reveal (scroll animation)
lib/data.ts     ← all site content
public/         resume.pdf, images
```

Theme colors are CSS variables in `app/globals.css` (`@theme` block) — change `--color-accent` / `--color-accent-2` to re-skin the whole site.
