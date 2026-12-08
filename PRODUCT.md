# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primarily Matthew himself. mattischrome is a personal record and a writing habit, and the archive exists first for its author. Readers are welcome, among them friends, regulars and people arriving from search, but no audience outranks the author's own use.

## Product Purpose

A personal blog at mattischrome.com covering music, books, travel, technology and more. Its 441+ posts include album and book reviews, "Understated Classics" (personal album essays), Album Digests, film notes, short stories, travel writing, ideas, maths and food.

Success means three things:

- **Feels personal:** it reads as one person's site, not a template or a publication.
- **Rewarding to read:** long posts are comfortable to read and worth staying with.
- **Enjoyable to write:** publishing stays low-friction, so the writing keeps happening.

## Positioning

One person's long-running, eclectic archive, written for themselves and shared openly. It is not a content business: it has no newsletter funnel, no engagement bait and no niche focus.

## Operating Context

- Hugo static site with a custom theme, **marginalia** (still being trialled; the previous theme was doorman), deployed to Netlify on every push to `main`, with search by Pagefind.
- Writing workflow: page bundles in `content/posts/<slug>/`; work in progress lives in `drafts/` (mounted as posts). Local scripts handle publishing drafts, turning voice memos into drafts, shrinking images and generating AI hero images.
- Single posts use the `long`, `short` or `photo` layouts. Listings are card grids. Posts have Recent and Similar sidebars, an optional TOC and margin notes.
- Special pages: About, Now (Last.fm and cover shelves), Stats (computed at build time), Tags and Search.

## Capabilities and Constraints

- **Mostly no-JS:** output is static HTML and CSS. JavaScript is only a small progressive enhancement (carousel, masonry polyfill, theme toggle), and every page must work without it.
- Netlify pins Hugo 0.166.0; don't use newer Hugo features.
- All images go through the responsive-image pipeline (WebP srcsets, no upscaling).
- Light and dark mode follow the system setting, with a manual toggle.

## Brand Commitments

- **No popups or newsletter prompts, ever.** The About page promises this publicly.
- **Category colours:** each category keeps its own colour identity (`cat-*` classes, kept in step with the README swatches). A post's first category sets its colour.
- **AI disclosure:** AI-generated hero images always keep their caption disclosing the model and date.
- The name is lowercase "mattischrome". The voice is first-person, informal and personal.

## Evidence on Hand

- 441+ published posts, with real photography and covers in their bundles.
- About page with a mugshot (`content/about/images/`).
- No testimonials, readership figures or press. Don't invent any.

## Product Principles

1. The author comes first: design for the person who writes and rereads the archive, not for growth metrics.
2. Reading comes before chrome: a long post should be a pleasure to read from start to finish.
3. Personal over polished-generic: the site should feel unmistakably like one person's.
4. Never interrupt the reader: no popups, no prompts, no dark patterns.
5. Keep publishing light: design changes must not add friction to writing or the build.
