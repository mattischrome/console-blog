---
name: mattischrome (marginalia theme)
description: An annotated scrapbook — sticker cards and polaroids on the listings, a quiet Tufte reading column in the posts.
colors:
  paper: "#fbfbf8"
  paper-2: "#f2f1ea"
  ink: "#22242b"
  ink-soft: "#5a5d68"
  line: "#d9d8cf"
  card-bg: "#ffffff"
  cat-default: "#12b0a0"
  cat-default-deep: "#0b6e64"
  cat-music: "#e5399e"
  cat-books: "#f4a700"
  cat-understated-classics: "#5c7c99"
  cat-ideas: "#00a3c4"
  cat-life-experiences: "#ff7a59"
  cat-travel: "#1e88e5"
  cat-album-digest: "#d7263d"
  cat-writing: "#6f42c1"
  cat-films: "#8d5524"
  cat-art: "#b04bd6"
  cat-food: "#f57c00"
  cat-programming: "#3f51b5"
  cat-blogging: "#8fbf26"
  cat-politics: "#808f1f"
  cat-games: "#e0b400"
  cat-football: "#2a4bd7"
  cat-mathematics: "#ec6a8c"
  cat-photo: "#6b7280"
  cat-cats: "#2b2b2b"
  cat-garden: "#3ba84c"
  dark-paper: "#1a1b1f"
  dark-paper-2: "#24262b"
  dark-ink: "#e8e6df"
  dark-ink-soft: "#a7aab3"
  dark-line: "#3b3e46"
  dark-card-bg: "#22242a"
typography:
  display:
    fontFamily: "ui-rounded, \"Hiragino Maru Gothic ProN\", Quicksand, Comfortaa, Manjari, \"Arial Rounded MT\", \"Arial Rounded MT Bold\", Calibri, sans-serif"
    fontSize: "2.4rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "ui-rounded, \"Hiragino Maru Gothic ProN\", Quicksand, Comfortaa, Manjari, \"Arial Rounded MT\", \"Arial Rounded MT Bold\", Calibri, sans-serif"
    fontSize: "1.6rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  title:
    fontFamily: "ui-rounded, \"Hiragino Maru Gothic ProN\", Quicksand, Comfortaa, Manjari, \"Arial Rounded MT\", \"Arial Rounded MT Bold\", Calibri, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Charter, \"Bitstream Charter\", \"Sitka Text\", Cambria, Georgia, serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  body-short:
    fontFamily: "Charter, \"Bitstream Charter\", \"Sitka Text\", Cambria, Georgia, serif"
    fontSize: "1.22rem"
    fontWeight: 400
    lineHeight: 1.65
  sidenote:
    fontFamily: "Charter, \"Bitstream Charter\", \"Sitka Text\", Cambria, Georgia, serif"
    fontSize: "0.85rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "ui-monospace, \"Cascadia Code\", \"Source Code Pro\", Menlo, Consolas, \"DejaVu Sans Mono\", monospace"
    fontSize: "0.78rem"
    fontWeight: 400
  chip:
    fontFamily: "ui-monospace, \"Cascadia Code\", \"Source Code Pro\", Menlo, Consolas, \"DejaVu Sans Mono\", monospace"
    fontSize: "0.72rem"
    fontWeight: 400
    letterSpacing: "0.08em"
  site-title:
    fontFamily: "ui-rounded, \"Hiragino Maru Gothic ProN\", Quicksand, Comfortaa, Manjari, \"Arial Rounded MT\", \"Arial Rounded MT Bold\", Calibri, sans-serif"
    fontSize: "1.6rem"
    fontWeight: 800
rounded:
  print: "3px"
  code: "5px"
  figure-sm: "8px"
  control: "10px"
  box: "12px"
  card: "14px"
  pill: "999px"
spacing:
  card-inset: "1rem"
  grid-gap: "2.25rem"
  margin-gap: "2.5rem"
  content-w: "36rem"
  content-w-short: "36rem"
  margin-w: "15rem"
  rail-w: "16rem"
  page-max: "76rem"
components:
  card:
    backgroundColor: "{colors.card-bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
  card-photo:
    backgroundColor: "{colors.card-bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "0.7rem 0.7rem 0"
  chip:
    backgroundColor: "{colors.card-bg}"
    textColor: "{colors.cat-default-deep}"
    typography: "{typography.chip}"
    rounded: "{rounded.pill}"
    padding: "0.15em 0.7em"
  sidebar-box:
    backgroundColor: "{colors.card-bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "1rem 1.2rem 1.1rem"
  toc:
    backgroundColor: "{colors.card-bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.box}"
    padding: "0.9rem 1.1rem"
  pager-link:
    backgroundColor: "{colors.card-bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.box}"
    padding: "0.6rem 1rem"
  page-number:
    backgroundColor: "{colors.card-bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    height: "2.4rem"
    width: "2.4rem"
  page-number-current:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.control}"
    height: "2.4rem"
    width: "2.4rem"
  search-input:
    backgroundColor: "{colors.card-bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.box}"
    padding: "0.75rem 1rem"
  button-pill:
    backgroundColor: "{colors.card-bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.5rem 1.4rem"
  note-card:
    backgroundColor: "{colors.card-bg}"
    textColor: "{colors.ink}"
    typography: "{typography.body-short}"
    rounded: "{rounded.card}"
    padding: "2rem 2.25rem 2.25rem"
---

# Design System: mattischrome (marginalia)

## Overview

**Creative North Star: "The Annotated Scrapbook"**

mattischrome is one person's scrapbook that they keep adding to. The listings look like a page of stuck-down things: every post is a white card with an ink outline, pressed onto the paper with a hard, unblurred shadow in its category's colour and tilted a fraction of a degree off true. Photo posts arrive as polaroids, dropped slightly more crooked than the rest. Open a card and the mood settles: the post is a calm serif column at a comfortable measure, with Tufte-style sidenotes and margin figures written beside the text, the way you'd annotate a book you love.

The mood is cheerful, handmade, bookish, and playful but calm. Play lives in the chrome: cards, chips, the pager, sidebar boxes, the coloured full stop after the site title. The running text is left alone. Category colour does most of the expressive work, flooding through each post's accents (link underlines, drop caps, chip washes, shadows), so the site is many-coloured as a whole while each page wears a single colour. Everything uses system font stacks; there are no webfont downloads.

The system explicitly rejects three looks: the generic Medium/Substack minimal-white template, the heaviness of downloading webfonts, and ad-driven magazine density with competing modules.

**Key Characteristics:**
- Sticker cards: 2px ink outline, 14px corners, hard offset shadow in `--cat`, slight alternating tilt.
- One category colour per page, set by the post's first category, with a bright `--cat` for decoration and a darker `--cat-deep` for text.
- Three type voices: a rounded sans for display, Charter-style serif for reading, monospace for metadata.
- A Tufte reading column (36rem, about 72 characters) with a 15rem margin lane for notes and figures.
- Flat paper with no gradients and no blur. All depth comes from offset shadows in solid colour.
- Light and dark themes through `light-dark()`, following the system setting with a manual toggle.

## Colors

The neutrals are paper and ink. A family of saturated category colours sits on top, and each page uses only one of them.

### Primary
- **Category Colour** (`--cat`, per category; default teal `{colors.cat-default}`): the page's single accent. It drives card and box shadows, chip borders and washes, link underlines, blockquote rules, the header's nav underline, the site title's full stop, sidebar dots, the 22% multiply tint on card heroes, and focus rings.
- **Category Colour, deep** (`--cat-deep`, per category; default `{colors.cat-default-deep}`): the text-safe twin of `--cat`, used for link text, chip text, sidenote numbers, TOC titles, drop caps and tag-index letters. Every deep value passes WCAG AA (4.5:1) on white, paper and chips in light mode, and on the dark paper and cards in dark mode.

The category family, with each colour's character: Music, hot magenta; Books, amber; Understated Classics, dusty blue; Ideas, cyan; Life Experiences, coral; Travel, clear azure; Album Digest, crimson; Writing, violet; Films, sepia; Art/Theatre, orchid; Food, tangerine; Programming, indigo; Blogging, lime; Politics and Beliefs, olive; Civ/Games, gold; Football, royal blue; Mathematics, rose; Photo, graphite; Cats, black; Garden, leaf green; Default/Random, teal. Near-duplicate category names share a colour through comma-separated selectors.

### Neutral
- **Paper** (`{colors.paper}`; dark `{colors.dark-paper}`): page background, a cool near-white.
- **Deep Paper** (`{colors.paper-2}`; dark `{colors.dark-paper-2}`): wells, code blocks, inline code, carousel and photo letterboxing.
- **Ink** (`{colors.ink}`; dark `{colors.dark-ink}`): body text, headings, every sticker outline, and the header's bottom rule.
- **Soft Ink** (`{colors.ink-soft}`; dark `{colors.dark-ink-soft}`): metadata, captions, card summaries, sidenotes, blockquotes, the footer.
- **Hairline** (`{colors.line}`; dark `{colors.dark-line}`): dashed dividers, figure borders, the footer rule, unused tag letters.
- **Card** (`{colors.card-bg}`; dark `{colors.dark-card-bg}`): the surface of every sticker element.

### Named Rules
**The One Colour Per Page Rule.** A page takes its accent from exactly one category: the first one in the post's front matter, read through `first-category.html`. Listings are the exception: each card, and each sidebar item, carries its own category class.

**The Deep-For-Text Rule.** `--cat` is for decoration. Any text set in a category colour uses `--cat-deep`.

**The Three-Edit Rule.** A new category takes three edits kept in step: `$known` in `category-class.html`, a `.cat-<slug>` rule in section 2 of `main.css`, and a `light-dark()` `--cat-deep` line in section 2b. The README swatches mirror these.

## Typography

**Display Font:** a rounded system sans (`ui-rounded`, SF Rounded on Apple; Quicksand, Comfortaa, Arial Rounded fallbacks)
**Body Font:** Charter (with Bitstream Charter, Sitka Text, Cambria, Georgia)
**Label/Mono Font:** the system monospace (`ui-monospace`, Cascadia Code, Source Code Pro, Menlo)

**Character:** The friendly rounded sans gives headings and chrome a sticker-label warmth, and Charter keeps long reading serious and comfortable. Monospace stamps the dates, tags, counts and captions like zine marginalia.

### Hierarchy
- **Display** (700, 2.4rem, 1.2): post titles. 2.2rem on list headers, 2rem on short posts, 1.7rem on short posts on phones.
- **Headline** (700, 1.6rem, 1.2): in-post h2. The site title uses the same size at weight 800.
- **Title** (700, 1.25rem, 1.2): card titles and in-post h3. Photo cards drop to 600 at 1.15rem.
- **Body** (400, 1.0625rem ≈17px, 1.65): running text. Post text steps up to 1.125rem from 40rem, capped at a 36rem measure (about 72 characters). Short posts set it at 1.22rem; photo posts at 1.1rem in soft ink.
- **Sidenote** (400, 0.85rem, 1.5): margin notes in soft ink.
- **Label** (mono, 0.72–0.85rem): metadata rows, captions, counts and the footer. Chips and box titles are uppercase with 0.08–0.1em tracking.

### Named Rules
**The System Stack Rule.** No webfont downloads. Every face is a system stack.

**The Three Voices Rule.** Rounded sans names things, serif tells the story, monospace files it. Don't set body copy in the display face, or headings in the mono.

## Layout

The page container is `min(100% − 3rem, 76rem)`, centred, and shared by the header, main and footer. The header is a baseline-aligned flex row (title, nav, and the theme toggle pushed right) closed by a 2px ink rule.

**Listings:** a card grid with `auto-fill` columns at 17rem minimum and 2.25rem gaps. Where the browser supports it the grid upgrades to native masonry (`display: grid-lanes`). Elsewhere a small polyfill places cards on 4px rows, and without JS it stays a plain aligned grid. Pages hold 12 cards and use a truncated pager.

**Single posts:** the article is the text column (36rem) plus a 2.5rem gutter plus a 15rem margin lane. At 58rem and wider, sidenotes, margin notes and margin figures float into that lane. Below 58rem, text notes hide behind a focusable checkbox toggle and open inline with a category-coloured left rule; margin figures stay visible as a small right float in the text. The inline TOC sits before the first h2, after the introduction. At 80rem and wider, the sidebars become a 16rem right rail: on posts with a TOC, the TOC stays sticky for the whole read and Similar, then Recent, sit at the bottom level with the end of the post; below 80rem the boxes stack under the post at article width. Posts end with a post footer: a category-coloured end mark on a dashed rule, then "Filed under" and the full tag list (the header shows date and reading time only).

**Breakpoints:** 40rem (header wraps; short-post padding shrinks; post text 1.125rem), 58rem (margin lane on), 64rem (tag letter strip on one row), 80rem (sidebar rail on).

**Rhythm:** sections breathe at 2–2.5rem, cards keep a 1rem inner inset, and headings open with 2–2.5rem of space above.

## Elevation & Depth

Depth comes from print, not light. Surfaces are flat paper. The only shadows are hard, unblurred offsets in the category colour, like a sticker's coloured backing peeking out from under it. There are no ambient or blurred shadows, no gradients and no glass.

### Shadow Vocabulary
- **Card** (`box-shadow: 6px 6px 0 var(--cat)`): listing cards. On hover it grows to `9px 9px 0` while the card lifts `translate(-2px, -2px)` and straightens.
- **Note card** (`box-shadow: 8px 8px 0 var(--cat)`): the short-post page; 5px on phones.
- **Box** (`box-shadow: 5px 5px 0 var(--cat)`): sidebar boxes and the rail TOC.
- **Control** (`box-shadow: 4px 4px 0 var(--cat)`): the inline TOC, pager links, category tiles and the search input. Grows to 6px on hover or focus.
- **Key** (`box-shadow: 3px 3px 0 var(--cat)`): page numbers, letter-strip keys and the "more results" button. Grows to 4px on hover.

### Named Rules
**The Lift-And-Grow Rule.** Interactive stickers respond by moving up and left (−1 to −2px) while their shadow grows by the same amount, so they seem to peel off the page. Transitions are 120–150ms ease and are turned off under `prefers-reduced-motion`. The static tilt stays.

**The Solid Shadow Rule.** Shadows have no blur and are always `--cat`, never black.

## Shapes

Corners are friendly but firm: 14px for cards, sidebar boxes and the short-post note card; 12px for the TOC, pager links and search input; 10px for page numbers, code blocks and in-post figures; 8px for margin figures; 999px pills for chips and the "more" button. Polaroid photo frames inside photo cards are almost square, at 3px. Outlines are 2px solid ink on stickers and 1.5px hairline on in-content figures. Dividers are dashed: card footers use 1.5px dashed hairline, and `<hr>` is 2px dashed. Cards tilt by ±0.5–0.6deg (photo cards by up to ±1.4deg) in a repeating nth-child pattern.

## Components

### Sticker Card (signature)
*Stuck on, slightly askew.*
- **Shape:** 14px corners, 2px ink outline, card-white surface, 6px offset category shadow, alternating tilt.
- **Anatomy:** a 4:3 hero cropped at build time, tinted with `--cat` at 22% multiply, sitting above a 2px ink rule. Then the chip, the title, a soft-ink summary, and a footer of mono metadata above a dashed rule.
- **Hover/Focus:** lifts and straightens, and the shadow grows to 9px. `:focus-within` shows a 3px `--cat` outline offset by 3px.

### Polaroid Card (photo posts)
- A 0.7rem white frame with a deeper bottom edge. The photo is uncropped, untinted, and capped at 26rem tall. The title becomes a centred caption, and the tilt is stronger than on other cards.

### Category Chip
- Mono, uppercase, 0.72rem with 0.08em tracking. `--cat-deep` text on a 16% `--cat` wash, with a 1.5px `--cat` border and a pill shape.

### Sidebar Box / TOC
- 14px corners (12px for the inline TOC), ink outline, card surface, 5px shadow. Titles are uppercase rounded sans at 0.85rem with 0.1em tracking. Sidebar items lead with a small category dot (`--cat` fill, ink ring) and end with a mono date.

### Buttons and Pager
- **Page numbers:** 2.4rem square keys with 10px corners and a 3px shadow. The current page inverts to an ink fill with paper text.
- **Prev/next links:** rounded-sans bold labels on 12px sticker plates with a 4px shadow.
- **Pill button:** the "more results" button is a card-white pill with an ink outline and a 3px shadow.
- **Theme toggle:** a bare icon. On hover it tilts −12deg and turns `--cat-deep`.

### Inputs / Fields
- **Search input:** full width, 600 1.15rem rounded sans, ink outline, 12px corners, 4px shadow. Focus replaces the outline with the lift-and-grow movement (6px shadow).

### Navigation
- Rounded sans, weight 600, 1rem, in ink with no underline. A 3px `--cat` bottom border marks hover and the current page. On phones the nav wraps onto its own row and the toggle moves up beside the title.

### Margin Notes
- Sidenotes are numbered with mono superscripts in `--cat-deep`, repeated in the margin. On narrow screens a mono "⊕ note" toggle (⊖ when open; the sidenote number for sidenotes) opens each note inline, behind a 3px `--cat` left rule; the checkbox is visually hidden but focusable and named "Show note". Margin figures have 8px corners and an optional mono caption.

### Short-Post Note Card
- The whole post sits on one big sticker: no tilt (so the text stays crisp), a 36rem column, 1.22rem type, an 8px shadow, and a drop cap in `--cat-deep` when the post opens with a plain paragraph.

## Do's and Don'ts

### Do:
- **Do** draw every new interactive or container element as a sticker: 2px `var(--ink)` outline, card surface, hard `Npx Npx 0 var(--cat)` shadow sized by the Shadow Vocabulary.
- **Do** use the tokens (`--paper`, `--card-bg`, `--ink`, `--ink-soft`, `--line`, `--cat`, `--cat-deep`) and never literal `white` or `#fff`, so dark mode keeps working.
- **Do** set text in category colour only through `--cat-deep`.
- **Do** keep long-form text calm: a 36rem measure (about 72 characters), Charter at 1.65 line height, notes in the margin rather than in boxes inside the text.
- **Do** keep enhancements optional: every component must render and work without JavaScript.
- **Do** keep the AI-disclosure caption on generated hero images (mono caption under the hero).
- **Do** route every image through `responsive-img.html` (markdown images or `{{< figure >}}`, never raw `<img>`).

### Don't:
- **Don't** make it look like the Medium/Substack minimal-white template: no borderless, shadowless, colourless card lists.
- **Don't** add webfonts. The System Stack Rule is absolute.
- **Don't** build magazine or ad density: no competing modules, banners, or popups. The no-newsletter-popup promise is public.
- **Don't** use blurred shadows, gradients, glassmorphism or black drop shadows.
- **Don't** tilt anything that holds running text (the short-post note card stays straight).
- **Don't** let two category colours compete on one single page.
