---
description: A free physics learning platform with an exercise catalog, mathematical notation, a moderated forum, and collaborative editing.
---

## Context and authorship

The project brings together physics exercises, mathematical content, and discussion to support study and practice. The initial collection comprised 23 exercises across 18 physics topics. Luciano Júnior leads development and uses AI to assist with implementation, review, documentation, and learning.

## Architecture

The application is a server-rendered FastAPI monolith. Exercises are kept in version-controlled Markdown files with YAML metadata. PostgreSQL maintains a derived index for browsing and queries and stores accounts, discussions, posts, reports, and submissions. The application sanitizes HTML generated from Markdown and builds and serves its own frontend assets.

## Implemented

- A paginated catalog organized by area and topic, with mathematical notation and discussions linked to individual exercises.
- Accounts, profiles, role-based access, email-based multifactor authentication for administrators, audit logging, a forum, and moderation of reports.
- Management of exercises and assets, collaborative submissions, editorial review, and detection of possible duplicates. Publishing records progress so interrupted operations spanning the filesystem and database can be recovered. Removed URLs return HTTP 410.
- Version-controlled migrations, tests using pytest and PostgreSQL, checks with Ruff, Black, and mypy, and dependency audits. CI also checks migrations, static assets, and Docker images.
- Structured logging, request IDs, health and readiness checks. The delivery setup includes a non-root container, SemVer releases, images pinned by digest, HTTPS with Caddy, encrypted backups, and documented restore and rollback procedures.

## Historical validation

In the last reported development cycle focused on the architecture, 381 tests passed with PostgreSQL. The Docker build and smoke tests also passed, and CI passed after a pytest import was fixed. A synthetic benchmark with 5,000 exercises and 5,000 submissions stayed within the budget defined for the measured workflows. These figures are benchmark inputs, separate from the public catalog and user counts.

## Limitations and next steps

The delivery infrastructure was tested in isolation. The first public deployment requires configuring a VPS, domain, DNS, credentials, SMTP, and external backup storage. Planned work includes Portuguese text search, filters, expanding the physics catalog, email verification, password recovery, and data retention, export, and deletion. Mathematics and programming are later expansions. Gamification, individual progress tracking, and simulations are still being evaluated.
