# Portfolio Setup — Fill-In Sheet

---

## Status at a glance

| Area | File | Status |
|---|---|---|
| Name, email, roles, location | `data/profile.json` | ✅ yours |
| Tagline, description, bio | `data/profile.json` | ✅ updated below |
| Stats, skills | `data/profile.json` | ✅ updated below |
| Work experience (4 entries) | `data/profile.json` | ✅ yours |
| **Social links** | `data/profile.json` | ⚠️ updated below |
| **Projects (4)** | `data/profile.json` | ⚠️ updated below |
| **Publications** | `data/profile.json` | ⚠️ in progress — see below |
| **Certifications page** | new page | ⚠️ add — see below |
| UI copy | `data/content.json` | ✅ updated below |
| **Site URL** | env / `lib/siteConfig.js` | ⚠️ updated below |
| **PWA manifest** | `public/favicons/manifest.webmanifest` | ⚠️ updated below |
| Images & video | `public/assets/` | 📁 already in place |
| Favicons | `public/favicons/` | 📁 already in place |

---

# SECTION A — Identity ✅

| Field | Current value | FILL |
|---|---|---|
| `name.first` | Himanshu | |
| `name.last` | Singh | |
| `name.full` | Himanshu Singh | |
| `email` | choudharyhimanshusingh966@gmail.com | |
| `roles.short` | Data Scientist | |
| `roles.detailed` | Data Scientist · Data Analyst · ML Engineer | |
| `location.based` | New Delhi, India | |
| `location.availability` | Worldwide | |
| `available` | `true` | |

### Prose

**`tagline`**
```
Building production AI systems, multi-agent pipelines, and scalable analytics platforms.
```

**`description`** (~155 chars)
```
Merged PyTorch contributor. Building production LangGraph agents, RAG systems, and analytics platforms using Python, FastAPI, SQL, and modern cloud technologies.
```

**`bio`**
```
Final-year B.Tech Computer Science (Data Science & Analytics) student with a CGPA of 9.3. Merged contributor to PyTorch Ignite (PR #3677) and Microsoft Certified Fabric Analytics Engineer. President of the Centre of Excellence in AI. Experienced in building production multi-agent LangGraph systems, RAG pipelines, ML models, analytics dashboards, and cloud-deployed AI applications across 5 internships.
```

### Stats

| # | Value | Label |
|---|---|---|
| 1 | 5 | Internships |
| 2 | 8+ | Projects |
| 3 | 9.3 | CGPA |

### Skills

```
Python, Machine Learning, LangGraph, FastAPI, SQL, PyTorch, TensorFlow,
Scikit-Learn, Deep Learning, NLP, LLMs, Multi-Agent Systems, Power BI,
Tableau, Microsoft Fabric, PostgreSQL, MongoDB, Docker, pgvector,
Data Analytics, Data Pipelines, Git
```

---

# SECTION B — Social links ⚠️ REQUIRED

| # | Label | FILL your URL |
|---|---|---|
| 1 | GitHub | https://github.com/HimanshuSingh-966 |
| 2 | LinkedIn | https://linkedin.com/in/himanshu-singh-35040128a |

```
Remove: Medium, Instagram, YouTube — no accounts on these platforms
Keep only: GitHub and LinkedIn
Featured two (footer): GitHub, LinkedIn
```

---

# SECTION C — Projects ⚠️ REQUIRED

### Project 1

```
title:        DataLix-AI
subtitle:     Multi-Agent Conversational Data Analysis Platform
type:         AI Platform
link:         https://datalix-ai.vercel.app
image:        project-datalix.png
tech:         LangGraph, FastAPI, React, TypeScript, Supabase, Gemini, Groq
desc:         Production-deployed platform enabling non-technical users to analyze
              datasets via natural language. Powered by a 5-agent LangGraph pipeline
              (ingestion, diagnosis, cleaning, visualization, insight) with native tool
              calling, explainable audit logging, per-route rate limiting, and 11/11
              tests passing. MIT license.
```

### Project 2

```
title:        ARIS
subtitle:     Automated Regulatory Intelligence System
type:         RAG Platform
link:         https://aris-flame.vercel.app
image:        project-aris.png
tech:         FastAPI, pgvector, Gemini 2.0, FastEmbed, React, Supabase
desc:         Production-deployed RAG platform for searching FDA, EMA, and CDSCO
              regulatory documents. BGE-small embeddings with pgvector retrieval,
              Gemini 2.0 generation, Groq failover, Edge function proxy, and
              fail-closed auth. 161 tests passing. Won 1st Place at SPIRIT
              Annual Techno-Pharma Conference, IIT (BHU) Varanasi (April 2026).
```

### Project 3

```
title:        LexBench-IN
subtitle:     Indian Legal Document RAG Benchmark
type:         Research / DS
link:         https://github.com/HimanshuSingh-966
image:        project-lexbench.png
tech:         Python, LangGraph, FastAPI, ColPali, RAGAS, pgvector, React
desc:         Benchmarks three retrieval strategies — dense vector, BM25 keyword,
              and ColPali multimodal — on a 60-question Indian legal QA dataset
              spanning Supreme Court judgments, IPC sections, and constitutional text.
              Evaluates using RAGAS metrics. In development.
```

### Project 4

```
title:        PyTorch Ignite — PR #3677
subtitle:     Open Source Merged Contribution
type:         Open Source
link:         https://github.com/pytorch/ignite/pull/3677
image:        project-pytorch.png
tech:         Python, PyTorch, Open Source
desc:         Fixed a production crash in the SilhouetteScore clustering metrics
              module of PyTorch Ignite (4.8k stars). Replaced set() with
              torch.unique() and added graceful NaN return for invalid cluster
              states. Passed 3-round review by 2 engineers and merged by core
              maintainer vfdev-5.
```

### Decision: the two built-in demo pages

- [x] **Delete both** — remove Taj Mahal and Spider-Noir routes, frame assets
      (saves 16 MB), sitemap entries, and profile.json entries.

---

# SECTION D — Publications ⚠️

- [x] **Keep section, show 1 in-progress entry**

```
title:      LexBench-IN — Indian Legal RAG Benchmark (In Progress)
platform:   Target: FIRE / ICON Conference
year:       2027 (expected)
link:       https://github.com/HimanshuSingh-966
desc:       Benchmarking dense vector, BM25, and ColPali multimodal retrieval
            on Indian legal documents using RAGAS metrics. Currently in
            development. Expected submission to FIRE or ICON conference 2027.
```

Show "Under Review / In Progress" badge on this entry.
Adjust scroll math for 1 entry instead of 4.
Replace with real entries as papers are published.

---

# SECTION E — UI copy ✅

| Field | FILL |
|---|---|
| `site.tagline` | Portfolio 2026 |
| `hero.taglineHighlight` | intelligent |
| `hero.freelanceNote` | Available for internships, freelance, and full-time opportunities. |
| `hero.availableLabel` | Available for work |
| `hero.pills` (2) | Data Scientist, Data Analyst |
| `hero.specialistStat.value` | AI + Analytics |
| `hero.specialistStat.label` | Experienced |
| `interstitial.availabilityLabel` | Availability |
| `interstitial.basedInLabel` | Based in |
| `interstitial.statLabels` (3) | Years of Experience / Projects Built / Internships Completed |
| `footer.eyebrow` | Available for collaborations |
| `footer.ctaLines` (3) | "Building production" / "AI and analytics" / "systems that" |
| `footer.ctaAccent` | scale. |

---

# SECTION F — Deployment ⚠️ REQUIRED

```
Production URL:         https://portfolio-one-hazel-45.vercel.app
Custom domain:          himanshusingh.dpdns.org
Domain proxy status:    Unknown — verify DNS configuration in Vercel dashboard
                        before going live on custom domain
```

Set `NEXT_PUBLIC_SITE_URL=https://himanshusingh.dpdns.org` in Vercel env vars
once DNS proxy is confirmed working.

---

# SECTION G — Images & video 📁

| File | Action |
|---|---|
| `hero.png` | Already in place — your photo |
| `about.webp` | Already in place — your photo |
| `about-me.mp4` | Already in place — your video |
| `work-experience.webp` | Keep |
| `footer.png` | Keep |
| `footer-mobile.webp` | Keep |
| `project-tajmahal.png` | Delete (demo page removed) |
| `project-artgenio.png` | Replace with DataLix-AI screenshot → rename project-datalix.png |
| `project-easyfolio.png` | Replace with ARIS screenshot → rename project-aris.png |
| `project-spider-noir.png` | Delete (demo page removed) |
| `project-lexbench.png` | Add — architecture diagram or placeholder |
| `project-pytorch.png` | Add — PyTorch Ignite PR screenshot |

- [x] Add poster image + lazy-load on video so it only downloads when scrolled to

**Note on static files vs DB:**
Keep all images and video as static files in `public/assets/`.
Vercel CDN serves them faster than any DB fetch.
Only reconsider if you need to update media without redeploying — even then,
use Cloudinary (image CDN) not a database.

---

# SECTION H — Favicons & PWA 📁

### H1. Icon files
- [ ] Generate from initials **HS** at realfavicongenerator.net and replace

### H2. PWA manifest ⚠️ REQUIRED

| Field | FILL |
|---|---|
| `name` | Himanshu Singh |
| `short_name` | Himanshu |
| `description` | Data Scientist & Analyst Portfolio |
| `theme_color` | `#14145e` |
| `background_color` | `#ffffff` |

- [x] Make manifest data-driven (derive from profile.json via app/manifest.js)

---

# SECTION I — Extras

| Item | FILL |
|---|---|
| `package.json` → `name` | `himanshu-portfolio` |
| Resume/CV download | Add download button labelled "Download Resume" linking to both DA and DS resume PDFs |

---

# NEW — CERTIFICATIONS PAGE

Add a `/certifications` page to the portfolio with the following entries:

| # | Name | Issuer | Date | Credential ID |
|---|---|---|---|---|
| 1 | Microsoft Certified: Fabric Analytics Engineer Associate | Microsoft | Aug 2026 | B837AA838449E0E6 |
| 2 | Gen AI Academy 2.0 — Data Learning Track | Google Cloud & HGS | Jan 2026 | — |
| 3 | IT Automation with Python | Google | — | — |
| 4 | Intro to Machine Learning | IIT KGP, NPTEL | — | — |

Verification link for cert 1:
`https://learn.microsoft.com/en-us/users/himanshusingh-5766/credentials/certification/fabric-an...`

Page design notes:
- Card layout, one card per cert
- Show issuer logo where available (Microsoft, Google, NPTEL)
- "Verify" button on Microsoft cert linking to credential URL
- Add /certifications to site navigation and sitemap

---

# FLAGGED FOR REMOVAL

1. **Medium, Instagram, YouTube social links** — no accounts. Remove from
   hero row, About row, footer rows, and sameAs structured data entirely.

2. **Footer featured social row** — currently expects 3 social links.
   Reduce to 2: GitHub and LinkedIn only.

3. **Taj Mahal Motion Experience** — delete route, 12 MB of frames,
   sitemap entry, profile.json entry.

4. **Spider-Noir** — delete route, 4.3 MB of frames, sitemap entry,
   profile.json entry. Total saved: ~16 MB.

5. **Publications section** — do NOT remove. Keep with 1 in-progress
   entry and "Under Progress" badge. Remove 3 empty placeholder slots.

