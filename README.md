# Ujjwal Sahu: Data Science Portfolio

A static, free portfolio website for GitHub Pages (HTML, CSS and JavaScript only: no build step, no paid service, no API keys).

Live site: https://ujjwalsahu028.github.io

## Folder structure

```
index.html            Home page (all 13 sections)
project.html          Project detail page (project.html?id=creatoriq-ai)
404.html              "Page not found" page
robots.txt            Search-engine rules
sitemap.xml           List of pages for search engines
.nojekyll             Tells GitHub Pages to serve files as they are
data/
  data.js             <-- THE ONLY FILE YOU NORMALLY EDIT
assets/
  css/style.css       Design (colours, layout)
  js/common.js        Shared code (theme, menu, animations)
  js/main.js          Builds the home page from data.js
  js/project.js       Builds each project page from data.js
  img/                favicon, share image (og-image.png), project screenshots
  resume/             Put resume.pdf here
docs/
  AUDIT-AND-REVIEW.md Audit, architecture, SEO checklist, quality review
```

## Deploy on GitHub Pages (free)

1. Open your repository `Ujjwalsahu028.github.io` on github.com.
2. Click **Add file → Upload files**.
3. Drag the **contents** of this folder (the files and the `data`, `assets`, `docs` folders) into the page. Folders can be dragged in directly.
4. Click **Commit changes**.
5. Open **Settings → Pages**, choose **Branch: main** and **Folder: / (root)**, then Save.
6. After 1-2 minutes open https://ujjwalsahu028.github.io and press **Ctrl+F5**.

Important: `index.html` must be at the top level of the repository, not inside another folder.

## How to update the site (all in `data/data.js`)

Open `data/data.js` on GitHub, click the pencil icon, edit, then **Commit changes**. Wait 1-2 minutes and press Ctrl+F5.

| I want to change | Where in data.js |
|---|---|
| Name, headline, intro, links, email | `profile` |
| Resume | Put the PDF in `assets/resume/` and set `profile.links.resume: "assets/resume/resume.pdf"` |
| Skill status | `skills` → change `status` (planned, learning, practiced, project, interview) |
| Project status or version | `projects` → `status` ("completed", "in-development", "planned") and `version` |
| Project GitHub link | `projects` → `links.github` |
| Project screenshot | Put the image in `assets/img/`, set `image: "assets/img/name.png"` (keep it under 300 KB) |
| Move a feature from proposed to done | Move the line from `proposed` to `implemented` |
| Add results later | Fill `results`, `evaluation`, `baseline`, `businessImpact` (empty ones stay hidden) |
| Certifications | `certifications` (only completed ones, each with a `credentialUrl`) |
| Forage simulations | `simulations` → set `status: "completed"` and add `credentialUrl` |
| Learning journal | `journal` → add one block per day or week (sample inside the file) |
| Case studies | `caseStudies` |
| Teaching / YouTube details | `experience` and `education` (empty fields stay hidden) |

### Honesty rules built into the site

- A skill is shown as Practiced or higher only if you set it. Everything else shows as Planned or Learning.
- Buttons for links that are empty are hidden or shown as "not available yet".
- Certifications and simulations appear as completed only when a credential link is provided.
- Case studies are labelled hypothetical unless you set `hypothetical: false`.
- Project pages always separate **Implemented today** from **Proposed features**.

## Test on your computer (optional)

Install VS Code and the **Live Server** extension, open this folder, then right-click `index.html` → **Open with Live Server**. Opening `index.html` by double-click also works, except the GitHub section may not load.

## Technology and credits

Plain HTML, CSS, JavaScript. Fonts: Inter and JetBrains Mono (Google Fonts, optional: the site falls back to system fonts). GitHub repositories come from the public GitHub API. The contribution graph uses the free public API at github-contributions-api.jogruber.de. If either is unavailable, the section shows a link to your GitHub profile instead.
