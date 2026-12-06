# Portfolio Setup — Fill-In Sheet

Fill in the `FILL:` lines below and hand this file back. Anything you leave blank
stays as-is. You do not need to touch any code — every item here maps to a JSON
field, an asset file, or an env var.

**Legend**

| Mark | Meaning |
|---|---|
| ✅ | Already your data. Skim it, correct anything wrong, otherwise skip. |
| ⚠️ | **Still the previous owner's data.** Must be replaced. |
| 📁 | A file to swap, not a value to type. |

---

## Status at a glance

| Area | File | Status |
|---|---|---|
| Name, email, roles, location | `data/profile.json` | ✅ yours |
| Tagline, description, bio | `data/profile.json` | ✅ yours |
| Stats, skills | `data/profile.json` | ✅ yours |
| Work experience (4 entries) | `data/profile.json` | ✅ yours |
| **Social links (5)** | `data/profile.json` | ⚠️ **all 5 are Vaibhav's** |
| **Projects (4)** | `data/profile.json` | ⚠️ **all 4 are Vaibhav's** |
| **Publications (4)** | `data/profile.json` | ⚠️ **all 4 are Vaibhav's Medium posts** |
| UI copy | `data/content.json` | ✅ yours (verify section E) |
| **Site URL** | env / `lib/siteConfig.js` | ⚠️ points at `vaibhav-create.vercel.app` |
| **PWA manifest** | `public/favicons/manifest.webmanifest` | ⚠️ says "Vaibhav Khushalani" |
| Images & video | `public/assets/` | 📁 check section G |
| Favicons | `public/favicons/` | 📁 check section H |

**Minimum to ship:** sections B, C, D, F, H2. Everything else is optional polish.

---

# SECTION A — Identity ✅

Already yours. Confirm or correct.

| Field | Current value | FILL (only if changing) |
|---|---|---|
| `name.first` | Himanshu | |
| `name.last` | Singh | |
| `name.full` | Himanshu Singh | |
| `email` | choudharyhimanshusingh966@gmail.com | |
| `roles.short` | Data Scientist | |
| `roles.detailed` | Data Engineer · Data Analyst · Backend Developer | |
| `location.based` | New Delhi, India | |
| `location.availability` | Worldwide | |
| `available` | `true` | |

> `roles.detailed` is split on the `·` character to generate SEO keywords — keep
> using `·` as the separator, with spaces around it.
> `name.first` + `name.last` initials also become the loader and footer monogram
> (currently **HS**).

### Prose

**`tagline`** — one line, appears in the hero and the social-share image
> Building intelligent AI systems, analytics platforms, and production-ready machine learning solutions.

FILL (or leave):

```

```

**`description`** — the SEO meta description, ~155 chars ideal
> Building AI-powered applications, scalable analytics platforms, and production-ready machine learning systems using Python, FastAPI, SQL, and modern cloud technologies.

FILL (or leave):

```

```

**`bio`** — the About section typewriter text
> Final-year B.Tech Computer Science (Data Science & Analytics) student with experience across AI, Machine Learning, Backend Development, Data Analytics, and Cloud platforms. Merged contributor to PyTorch Ignite and President of the Centre of Excellence in AI. Experienced in building production ML pipelines, scalable backend systems, analytics dashboards, and cloud-deployed AI applications.

FILL (or leave):

```

```

### Stats — exactly 3, shown in the hero and share image

| # | Value | Label | FILL value | FILL label |
|---|---|---|---|---|
| 1 | 5 | Internships | | |
| 2 | 10+ | Projects | | |
| 3 | 9.1 | CGPA | | |

### Skills — 22 currently; first 10 become SEO keywords, first 4 appear on the share image

Order matters. Put your strongest 4 first.

Current: `Artificial Intelligence, Machine Learning, Python, FastAPI, Flask, SQL,
PyTorch, TensorFlow, Scikit-Learn, YOLOv8, Power BI, Tableau, MongoDB, PostgreSQL,
MySQL, Docker, IBM Cloud, Git, Data Analytics, Backend Development, Computer Vision,
Data Pipelines`

FILL (comma-separated, or leave blank to keep):

```

```

---

# SECTION B — Social links ⚠️ REQUIRED

All five currently point at Vaibhav. This one array feeds **five** places: the
hero row, the About row, the mobile footer row, the desktop footer row, and the
`sameAs` field in your Google structured data. Getting it wrong means Google
associates someone else's accounts with your name.

| # | Label | Current URL (⚠️ not yours) | FILL your URL |
|---|---|---|---|
| 1 | GitHub | `https://github.com/VaibhavKhushalani` | |
| 2 | LinkedIn | `https://www.linkedin.com/in/vaibhav-khushalani-760217136` | |
| 3 | Medium | `https://medium.com/@vaibhavkhushalani` | |
| 4 | Instagram | `https://www.instagram.com/vaibhav.create` | |
| 5 | YouTube | `https://www.youtube.com/@vaibhav.create` | |

> Your `package.json` lists `https://github.com/HimanshuSingh-966` — say the word
> and I'll use that for row 1.

**Want to drop or add one?** Write it here instead:

```
Remove:
Add (Label = URL):
```

**Recognised labels** (these get a proper brand icon): `GitHub`, `LinkedIn`,
`Medium`, `Instagram`, `YouTube`, `X`, `Twitter`, `Dribbble`, `Behance`.
Anything else still renders, just with a generic link icon — tell me the platform
and I'll add its icon.

⚠️ The footer's top social row shows only `GitHub`, `LinkedIn`, `Instagram`.
If you drop one of those three, tell me which three should be featured:

```
Featured three:
```

---

# SECTION C — Projects ⚠️ REQUIRED

All four are Vaibhav's. Duplicate the block below once per project. **4 is the
tested count**; the scroll timeline adapts to any number, but under 2 or over 6
will look sparse or cramped.

Current: `Taj Mahal Motion Experience`, `ArtGenio`, `EasyFolio`, `Spider-Noir`.

> **Array order = display order** on the homepage carousel and the `/projects` page.

### Project 1

```
title:        (e.g. "ArtGenio")
subtitle:     (one line, e.g. "AI Prompt Marketplace & Creator Platform")
type:         (short tag on the card, e.g. "SaaS" / "Platform" / "Creative Web Experience")
link:         (live URL — or a path like /projects/foo if it's a page in this repo)
image:        (see section G — put the file in public/assets/ and name it here)
tech:         (comma-separated, shown as pills)
desc:         (2-4 sentences, shown on the carousel and /projects card)
```

### Project 2

```
title:
subtitle:
type:
link:
image:
tech:
desc:
```

### Project 3

```
title:
subtitle:
type:
link:
image:
tech:
desc:
```

### Project 4

```
title:
subtitle:
type:
link:
image:
tech:
desc:
```

### ⚠️ Decision: the two built-in demo pages

Two of the current projects are full scroll-driven experiences living **inside
this repo** — not external links:

- `/projects/tajmahal` — 446-frame canvas scroll story (12 MB of frames)
- `/projects/spider-noir` — 151-frame canvas scroll story (4.3 MB of frames)

Their prose (chapter text, timeline, character bios, gallery captions) is written
into the page files, not into JSON. Pick one:

- [ ] **Keep both as-is** — showcase pieces demonstrating your front-end work. Zero effort.
- [ ] **Keep the mechanics, rewrite the story** — tell me the new subject and copy and I'll rewrite the arrays. You'd also need to replace the frame images.
- [ ] **Delete both** — I'll remove the routes, the frame assets (16 MB saved), the sitemap entries, and the `profile.json` entries.
- [ ] **Keep one, delete the other** — which: `________`

---

# SECTION D — Publications ⚠️ REQUIRED

All four are Vaibhav's Medium articles. This section is a 300vh sticky scroll
block designed around **4 entries** — going to 3 or 5 is fine, but tell me if you
want a different count so I can re-check the scroll math.

Current: 4 Medium posts (real-time Tic Tac Toe, Node.js clustering, Stripe
subscriptions, ArtGenio Creator Hub).

> **Array order = display order.** Newest first is conventional.

### Publication 1

```
title:      (article/paper title)
platform:   (e.g. "Medium" / "IEEE" / "arXiv" / "Dev.to")
year:       (e.g. 2026)
link:       (full URL)
desc:       (2-3 sentences)
```

### Publication 2

```
title:
platform:
year:
link:
desc:
```

### Publication 3

```
title:
platform:
year:
link:
desc:
```

### Publication 4

```
title:
platform:
year:
link:
desc:
```

**No publications yet?** Tick one:

- [ ] Use my blog posts / write-ups instead (list them above — `platform` can be anything)
- [ ] Replace the whole section with something else — what: `________________`
- [ ] Remove the section entirely (I'll adjust the scroll length and nav accordingly)

---

# SECTION E — On-screen UI copy ✅

Already updated for you, but these are the words visitors read. Correct anything
that doesn't sound like you.

| Field | Current | FILL |
|---|---|---|
| `site.tagline` | Portfolio 2026 | |
| `hero.taglineHighlight` | experiences | |
| `hero.freelanceNote` | Available for freelance & full-time & internships opportunities. | |
| `hero.availableLabel` | Available for work | |
| `hero.pills` (2) | Data Analyst, Data Scientist | |
| `hero.specialistStat.value` | Data Science + Cloud | |
| `hero.specialistStat.label` | Experienced | |
| `interstitial.availabilityLabel` | Availability | |
| `interstitial.basedInLabel` | Based in | |
| `interstitial.statLabels` (3) | Years experience / Projects delivered / Companies worked at(Internship) | |
| `footer.eyebrow` | Available for collaborations | |
| `footer.ctaLines` (3) | "Crafting modern" / "digital products" / "that feel" | |
| `footer.ctaAccent` | alive. | |

> `hero.freelanceNote` reads a little awkwardly ("freelance & full-time &
> internships") — worth a rewrite if you agree.
> `interstitial.statLabels[2]` currently says "Companies worked at(Internship)" —
> missing a space before the bracket. Give me a replacement and I'll fix it.

---

# SECTION F — Deployment ⚠️ REQUIRED

Used for canonical URLs, Open Graph tags, the sitemap, and Google structured
data. Currently defaults to `https://vaibhav-create.vercel.app`.

```
Your production URL:            (e.g. https://himanshusingh.vercel.app)
Custom domain, if any:
```

Set it as the `NEXT_PUBLIC_SITE_URL` environment variable in your Vercel project
settings — no code change needed. If you'd rather bake it in, say so and I'll
change the one fallback line.

---

# SECTION G — Images & video 📁

Swap the files in `public/assets/`. **Keep the same filenames** and nothing else
needs changing; use different names and note them below.

### Currently referenced

| File | Where it appears | Current size | Action |
|---|---|---|---|
| `hero.png` | Hero portrait + the social-share card | 118 KB | replace with your photo |
| `about.webp` | About section portrait | 531 KB | replace |
| `about-me.mp4` | About section background video | **12 MB** | replace or remove |
| `work-experience.webp` | Work Experience background | — | replace or keep |
| `footer.png` | Footer background (desktop) | 847 KB | replace or keep |
| `footer-mobile.webp` | Footer background (mobile) | 35 KB | replace or keep |
| `project-tajmahal.png` | Project card 1 | — | replace per section C |
| `project-artgenio.png` | Project card 2 | — | replace per section C |
| `project-easyfolio.png` | Project card 3 | — | replace per section C |
| `project-spider-noir.png` | Project card 4 | — | replace per section C |

```
Using different filenames? List old → new:

```

⚠️ `about-me.mp4` is 12 MB, which is a slow first load on mobile data. If you
have a shorter or more compressed cut, use it. Tick if you want me to:

- [ ] Add a poster image + lazy-load so the video only downloads when scrolled to
- [ ] Drop the video and use a static image instead

`hero.png` doubles as your Twitter/LinkedIn/WhatsApp share thumbnail, so use a
photo that reads well cropped to a 420×630 portrait.

---

# SECTION H — Favicons & PWA 📁

### H1. Icon files (optional)

`public/favicons/` currently holds Vaibhav's icons. Generate a set from your own
logo or initials (realfavicongenerator.net works well) and drop them in, keeping
these exact names:

```
favicon.ico   favicon-16x16.png   favicon-32x32.png   favicon-48x48.png
apple-touch-icon.png   apple-touch-icon-180x180.png
android-chrome-192x192.png   android-chrome-512x512.png
```

- [ ] I'll supply new icons
- [ ] Keep the current ones for now

### H2. PWA manifest ⚠️ REQUIRED

`public/favicons/manifest.webmanifest` still has the old identity hardcoded:

| Field | Current | FILL |
|---|---|---|
| `name` | Vaibhav Khushalani | |
| `short_name` | Vaibhav | |
| `description` | Full Stack Developer Portfolio | |
| `theme_color` | `#fff` | |
| `background_color` | `#fff` | |

> This file is static, so it can't read `profile.json`. If you'd rather it never
> drift again, I can convert it to `app/manifest.js` (a Next.js route) that
> derives everything from `profile.json` — then it updates itself. Tick to do it:
>
> - [ ] Yes, make the manifest data-driven

---

# SECTION I — Extras

| Item | Current | FILL |
|---|---|---|
| `package.json` → `name` | `Portfolio` | |
| `package.json` → `author` | ✅ already you (name, email, GitHub URL) | |
| Resume/CV download link | none — there's no CV button anywhere | want one? URL or file: |

```
Anything else you noticed that still looks wrong:



```

---

## What I'll do when you hand this back

1. Apply every filled field to `data/profile.json` / `data/content.json` / `manifest.webmanifest`.
2. Act on the ticked decisions (demo pages, video handling, manifest conversion, extra social icons).
3. Re-run the checks I can run without a build, and list anything only a real
   `npm run build` can confirm.

Nothing in this file changes behaviour on its own — it's just the intake form.
