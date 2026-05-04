# Thanh Long TANG — Portfolio (skeleton v0.1)

Motion-rich Next.js portfolio inspired by `dennissnellenberg.com` and `mahmoudashrf.vercel.app`. FR/EN routing baked in. Cloudflare-ready.

## ⚠️ Read this first — OneDrive / node_modules

Running `npm install` inside a OneDrive-synced folder will:
- Try to sync ~50,000 tiny files to the cloud
- Slow your machine to a crawl
- Occasionally corrupt the project

**Fix one of two ways:**

**Option A (recommended):** move the project out of OneDrive entirely.
```powershell
# Move from OneDrive to a normal Dev folder
Move-Item "C:\Users\shino\OneDrive\Documents\Claude\Projects\Portfolio builder" "C:\Users\shino\Dev\portfolio"
cd C:\Users\shino\Dev\portfolio\portfolio-site
```

**Option B:** keep it in OneDrive but exclude `node_modules` and `.next` from sync.
```powershell
# Right-click the portfolio-site folder in File Explorer → "Free up space" won't help.
# Instead, after the folders exist, run:
attrib +h +s node_modules
attrib +h +s .next
# Then in OneDrive settings, Account → Choose folders → unselect these.
```

## Run it

```bash
cd portfolio-site
npm install
npm run dev
```

Open http://localhost:3000 — it will redirect to `/en` (or `/fr` based on browser).

## Routes

- `/en` and `/fr` — homepage
- `/en/work` and `/fr/work` — projects index
- `/en/work/[slug]` and `/fr/work/[slug]` — case study (template only)
- `/en/about` and `/fr/about`
- `/en/contact` and `/fr/contact`

## Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS** for styling
- **Framer Motion** for component-level motion
- **Lenis** for smooth scroll
- **next-intl** for FR/EN routing + content
- **Geist + Bricolage Grotesque + Instrument Serif** (free Google Fonts)

## Project structure

```
src/
├── app/
│   ├── [locale]/        # locale-scoped routes
│   │   ├── layout.tsx   # fonts, header/footer, smooth scroll, cursor
│   │   ├── page.tsx     # homepage (Hero + Work + About + Contact)
│   │   ├── work/        # projects index + case study template
│   │   ├── about/       # about page
│   │   └── contact/     # contact page
│   └── globals.css      # tailwind + design tokens
├── components/
│   ├── layout/          # header, footer, locale switcher
│   ├── motion/          # smooth scroll, reveal text, marquee
│   └── ui/              # cursor, project card, magnetic button
├── data/
│   └── projects.ts      # Canal+, ProspectIQ, PDFForge data
├── i18n/
│   └── request.ts       # next-intl config
└── messages/
    ├── en.json
    └── fr.json
```

## What's a placeholder vs. real

**Placeholder:**
- All project images (using gradient blocks until you drop real exports)
- Case study content (just template, no real narrative yet)
- Photo of you on About page
- Bio copy (rough draft, will rewrite once we lock the angle)

**Real:**
- Project metadata (titles, stack, year, role) for Canal+, ProspectIQ, PDFForge
- Bilingual UI strings (nav, buttons, labels)
- Motion patterns (text reveal, magnetic buttons, marquee, smooth scroll, custom cursor)
- Color + typography system
- Routing + locale switching

## Drop your assets here

```
public/
├── photo.jpg              # your portrait (replaces placeholder on About + Hero)
├── projects/
│   ├── canal-plus/
│   │   ├── hero.jpg       # primary card image (3:4 or 4:5 ratio)
│   │   ├── 01.jpg, 02.jpg ... # gallery shots
│   │   └── cover.mp4      # optional video loop
│   ├── prospectiq/
│   └── pdfforge/
```

Once images are in those folders, the placeholders will swap automatically.

## Design tokens (open `globals.css` to tweak)

```
--bg:        #0E0E0E    /* deep dark */
--fg:        #EAE8E1    /* warm off-white */
--muted:     #6B6961    /* secondary text */
--accent:    #FF5722    /* coral — for hover, links, focus */
--surface:   #161614    /* cards, slightly lifted */
```

## Deploy to Cloudflare Pages

After `npm install`:

```bash
npm install -D @cloudflare/next-on-pages
npx @cloudflare/next-on-pages
# Then connect this repo to Cloudflare Pages dashboard,
# build command: npx @cloudflare/next-on-pages
# output: .vercel/output/static
```

## Honest status

This is **skeleton v0.1** — the bones, the motion vocabulary, the routing. It's deliberately not finished. Next iterations:

1. **You drop assets** → swap placeholders for real images
2. **We write case study narratives** → each project gets a real story, not template
3. **Visual polish pass** → tighten typography, motion timing, micro-interactions
4. **Bilingual content QA** → real FR ↔ EN, not literal translations
5. **Performance + a11y audit** → Lighthouse, motion-prefers-reduced, WCAG AA
6. **Deploy + domain** → Cloudflare Pages + buy domain
