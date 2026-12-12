---
description: A static Astro portfolio for research, a resume, professional profiles, and technical case studies.
---

## Context and authorship

Luciano Júnior created the portfolio to bring together his background in physics and scientific computing, his software engineering studies, and his data and automation projects. He defines the scope, documents decisions, and validates deliverables. AI assists with development, review, and documentation.

## Implemented at the original case-study milestone

- Professional profile, personal background, three approved photographs, work and research experience, education, and academic and professional profiles.
- An HTML resume with A4 printing and downloads of the approved compact and full versions. The Contact and Links pages bring together ways to get in touch.
- A catalog with five case studies and three featured projects. Content is in Markdown, and an Astro Content Collection validates metadata such as title, category, order, and status.
- Responsive navigation with semantic HTML, visible focus, and Light, Dark, and System themes. The browser stores the theme preference. The design system applies shared color, typography, and spacing tokens.

## Architecture and decisions

Astro generates pages at build time, and strict TypeScript checks contracts between components. Each case study’s URL comes from its filename. The title, editorial order, and repository can change in metadata while the route stays stable. Home, Projects, and Resume use the same collection.

The build uses native CSS and generates responsive photo variants. The static architecture and local catalog content let the site render independently of live requests to GitHub.

## Validation evidence

At the end of Phase 3B, type checking and the build passed. Validation covered 48 route and viewport combinations from 320 to 1920 px, keyboard navigation, all three themes, downloads of both PDFs, and A4 printing. The repository’s engineering documentation records checks and decisions for each phase.

## Later milestones and next steps

The original roadmap included the Research page, GitHub metadata, dashboards, internationalization, a blog, a computational lab, and interactive simulations. Subsequent phases added Research and a local GitHub metadata snapshot. The current phase prepares the English version for review. Dashboards, the blog, the computational lab, and interactive simulations remain future work.

The code is on GitHub and the official domain is `lucianojrbjunior.dev.br`. Publishing the site, including Cloudflare, DNS, production HTTPS, and CI/CD, remains planned.
