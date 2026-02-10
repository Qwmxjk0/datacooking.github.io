# AGENTS.md — datacooking.github.io (GitHub Pages)

## Project goal (high-level)
This repo hosts **datacooking.net** as a **static, single-page website** on GitHub Pages.
Primary goal: **convert visitors into clients** for:
- Web application / Software
- Mobile app
- Data pipeline / ETL
- Database work
Visitors should quickly understand what we do and how to contact us.

## Site structure (must keep)
- **Single-page** website (one `index.html`) with top navbar using **anchor links**:
  - Home
  - Services
  - Products
  - What We Do
  - How We Work
  - Contact
- Do **NOT** add a multi-page router or SPA framework.
- Do **NOT** introduce a build step unless explicitly requested.

## Files & organization (preferred)
- `index.html` (content + layout)
- `css/main.css` (styles)
- `js/main.js` (optional; only if needed)
- `assets/` (images, icons, og.png)
Keep changes minimal and consistent with existing structure.

## Content guidelines (important)
Target audience includes **non-tech Thai clients**; content must be **English** (simple, direct).
- Avoid heavy technical jargon and buzzwords.
- Focus on outcomes, reliability, and deliverables.
- Don’t list specific tech stack/tools unless explicitly asked.

### Section intentions
- **Home**: 5-second clarity + 1 main CTA ("Request a quote" / "Contact us")
- **Services**: clear categories (web / software / mobile / data pipeline / etl / database)
- **Products**: carousel/slider cards (icon + short desc + link) — keep it lightweight
- **What We Do**: capabilities explained simply (no stack disclosure)
- **How We Work**: step-by-step delivery process (scoping → build → test → deliver → support)
- **Contact**: email + short form (optional) + clear call to action

## Design & UX rules
- Maintain a **modern startup** feel: clean typography, ample spacing, readable contrast.
- Mobile-first: navbar should degrade gracefully (collapse or hide links, but keep CTAs).
- Use semantic HTML (`header`, `nav`, `main`, `section`, `footer`) and good accessibility:
  - Proper headings hierarchy (one H1).
  - Buttons/links must be keyboard accessible.
  - Add `aria-label` where helpful.

## Engineering standards (do not skip)
- Prefer **small diffs**: improve existing code rather than rewriting.
- No external dependencies/CDNs unless asked (avoid adding frameworks).
- Keep JS minimal. If adding JS, ensure it fails safely (site still usable).
- Keep CSS maintainable: prefer consistent variables and reusable classes.
- Do not add tracking/analytics unless requested.

## Commands / preview (local)
This is static HTML/CSS/JS. To preview:
- Use VS Code “Live Server” extension, or any static server.
No tests expected.

## GitHub Pages constraints
- Must work on GitHub Pages with no server runtime.
- Use relative paths that work from domain root.
- If `CNAME` exists, do not remove it.

## When making changes (workflow)
1. Identify the smallest change that achieves the request.
2. Update content structure first, then style.
3. Verify on mobile widths (narrow) + desktop widths.
4. Ensure anchor navigation still works and sections have stable `id`s.
5. Avoid breaking existing sections or links.

## Acceptance criteria for any PR/change
- Page remains single-file navigation (anchors).
- Content stays in English, easy for non-tech clients.
- Products section shows cards with icon + short desc + link (if touched).
- No stack/tool name list added (unless asked).
- Layout remains responsive and readable.

## Notes / placeholders
- Brand: **datacooking.net**
- Contact email: (set/keep existing; if missing, add placeholder `hello@datacooking.net`)
- Product links can be placeholders until provided (but must be valid URLs or `#`).
