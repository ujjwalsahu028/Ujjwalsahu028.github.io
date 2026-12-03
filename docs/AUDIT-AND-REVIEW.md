# Audit, architecture, checklist and review

## 1. Audit of the previous portfolio

The live site (https://ujjwalsahu028.github.io) could not be opened from the build environment, so this audit is based on the source code produced earlier in this project, not on the live page.

What worked: dark theme, typing hero, scroll animations, project filter, light/dark toggle, data-driven `projects.js`.

What needed to change for a recruiter-focused portfolio:

| Issue in the previous version | Fix in this version |
|---|---|
| Skill percentage bars and a radar chart with invented levels (for example Tableau 40%) | Removed. Replaced by honest status labels (Planned, Learning, Practiced, Project Applied, Interview Ready) |
| Placeholder projects ("Superstore", "SQL Case Study") shown as cards | Replaced by the six planned projects with a clear Implemented / Proposed split |
| Counters like "tools used" were decorative | Counters now show only real counts from the data file (completed / in development / planned projects, practiced skills, days to the readiness target) |
| No professional background, education or experience | Added teaching and YouTube experience, education, and transferable skills (no invented dates or employers) |
| No project detail pages | Added `project.html` with the full detail structure |
| No certifications, simulations, journal or case studies | Added, with rules that stop unverified items from appearing |
| Two data sources (`projects.js` plus an inline fallback copy) | One file: `data/data.js`, with a visible error message if it cannot load |
| No SEO files | Added meta tags, Open Graph, JSON-LD, sitemap, robots.txt, share image, 404 page |

## 2. Architecture

Static multi-page site: no framework, no build, no server.

```
data/data.js  ->  window.SITE (single source of truth)
common.js     ->  helpers, theme, menu, progress bar, background, reveal animation
main.js       ->  index.html (13 sections rendered from SITE)
project.js    ->  project.html?id=...  (one page template for every project)
```

Why not React: the owner is learning Python, and plain files can be edited on github.com with no tools and deployed without a build step.

## 3. Design

Same visual language as the first portfolio: dark navy and charcoal, teal and blue accents, Inter and JetBrains Mono, subtle particle network, cursor glow, terminal card, tilt on project cards, light/dark toggle. Changes for the new brief: calmer particle density, status colours with an extra non-colour cue (dotted vs solid markers), recruiter snapshot grid under the hero.

## 4. Recruiter 30-60 second path

The hero plus the **snapshot grid** answer: who (name and role), education, target roles, verified skills, strongest completed project, what is being learned now, availability and contact. The snapshot is generated from the data file, so it never contradicts the rest of the page.

## 5. SEO and performance checklist

- [x] Unique `<title>` and meta description on every page (project pages set them from the project data)
- [x] Open Graph and Twitter card tags, 1200x630 share image
- [x] JSON-LD `Person` structured data (name, role, links only)
- [x] Canonical URLs
- [x] `sitemap.xml` and `robots.txt`
- [x] Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), skip link, one `h1` per page
- [x] Keyboard focus styles, `aria-pressed` on filters, `prefers-reduced-motion` respected
- [x] No framework, no images required, about 90 KB of code in total
- [x] Lazy-loaded project images
- [x] No API keys, no paid services
- [ ] **Owner to do:** add an email, a resume PDF, project screenshots (compressed under 300 KB), Google Search Console submission of the sitemap
- [ ] **Owner to do:** run Lighthouse in Chrome DevTools after publishing and aim for 90+ in all four scores

## 6. Final recruiter-focused quality review

Strong points
- Every claim is verifiable: the one completed project links to real code, and the six flagship projects are clearly labelled as plans.
- Skills table shows only 8 of 65 skills at "Practiced" or beyond. That is honest and still shows a clear roadmap.
- Mathematics background and teaching are positioned as transferable strengths, not as data-science experience.

Weak points to fix as you progress (in priority order)
1. **No completed data-science project with results yet.** Finishing RetailMind AI or a small SQL + Pandas analysis with real findings will change the portfolio more than any design work.
2. **Missing resume, email and credentials.** Recruiters expect a downloadable resume.
3. **Gold Alert Bot has no backtest.** Adding an honest evaluation would turn it from "working script" into "evaluated project".
4. **CreatorIQ AI GitHub repo link** is empty until the repository is published.
5. **Education institution and teaching details** are hidden until you add them.

Risks avoided on purpose: no fake testimonials, company logos, experience, certifications, accuracy numbers or revenue claims; target companies appear only as "domain relevance" with a no-affiliation statement.
