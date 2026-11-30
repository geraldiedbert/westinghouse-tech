---
name: Westhouse Energy
description: Grid hardware told through infrastructure photographs and engineering drawings on cream drafting paper.
colors:
  paper: "#f4f3ea"
  putty: "#eceadd"
  ink: "#191919"
  ink-soft: "#282827"
  brass: "#ae8f58"
  brass-mark: "#9a7d49"
  brass-deep: "#7a6136"
  veil-strong: "rgba(25, 25, 25, 0.4)"
  veil-light: "rgba(25, 25, 25, 0.1)"
  zone-good: "#cfe3c2"
  zone-bad: "#f6e2a8"
typography:
  display:
    fontFamily: "Satoshi, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3.5rem, 8vw, 7.2rem)"
    fontWeight: 500
    lineHeight: 0.95
    letterSpacing: "-0.03em"
  headline-1:
    fontFamily: "Satoshi, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 4.6vw, 4rem)"
    fontWeight: 500
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  headline-2:
    fontFamily: "Satoshi, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 3.4vw, 3rem)"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  headline-3:
    fontFamily: "Satoshi, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 2.8vw, 2.5rem)"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  title-1:
    fontFamily: "Satoshi, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 2.25vw, 2rem)"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  title-2:
    fontFamily: "Satoshi, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 500
    lineHeight: 1.2
  body:
    fontFamily: "Satoshi, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.2
    fontFeature: "tnum"
  caption:
    fontFamily: "Satoshi, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 400
    lineHeight: 1.4
  label-mono:
    fontFamily: "Fragment Mono, ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    letterSpacing: "0.02em"
  button:
    fontFamily: "Satoshi, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.005em"
  label-legal:
    fontFamily: "Satoshi, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
  label-mono-xs:
    fontFamily: "Fragment Mono, ui-monospace, monospace"
    fontSize: "0.8rem"
    fontWeight: 400
    letterSpacing: "0.02em"
  label-mono-lg:
    fontFamily: "Fragment Mono, ui-monospace, monospace"
    fontSize: "1rem"
    fontWeight: 400
    letterSpacing: "0.02em"
  button-compact:
    fontFamily: "Satoshi, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.005em"
  menu-button:
    fontFamily: "Satoshi, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
  wordmark:
    fontFamily: "Satoshi, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.3rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.02em"
  nav-link:
    fontFamily: "Satoshi, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
  product-mark:
    fontFamily: "Satoshi, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 4.6vw, 4.1rem)"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.035em"
rounded:
  none: "0px"
spacing:
  gap: "20px"
  gutter: "40px"
  gutter-tablet: "24px"
  gutter-phone: "16px"
  section: "160px"
  section-tablet: "112px"
  section-phone: "88px"
  max: "1360px"
  nav-height: "66px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "10px 30px"
    height: "38px"
  button-primary-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  button-cream:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "10px 30px"
    height: "38px"
  button-cream-hover:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "10px 30px"
    height: "38px"
  button-outline-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  panel:
    backgroundColor: "{colors.putty}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "20px"
  stat-panel:
    backgroundColor: "{colors.putty}"
    textColor: "{colors.ink}"
    typography: "{typography.headline-3}"
    rounded: "{rounded.none}"
    padding: "40px 20px"
  nav-photo:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    typography: "{typography.nav-link}"
    height: "{spacing.nav-height}"
  nav-paper:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.nav-link}"
    height: "{spacing.nav-height}"
  nav-menu:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    padding: "12px 20px"
    width: "220px"
  spec-row:
    textColor: "{colors.ink}"
    typography: "{typography.title-2}"
    padding: "20px 0"
---

# Design System: Westhouse Energy

## Overview

**Creative North Star: "The Survey Sheet"**

Westhouse reads like a field survey of the grid bound into an engineer's folio. Every page opens on a full-bleed photograph of real infrastructure (pylons, substations, solar fields) and then turns to a sheet of cream drafting paper where the product appears only as a hairline ink drawing, a ruled spec table and a handful of hard figures. There is nothing in between: no gradient backgrounds, no rounded cards, no illustrated mascots. The photograph supplies scale; the paper supplies proof.

The system is flat, square and quiet. Depth comes from photographs and their veils, never from shadows. Structure comes from 1px ink rules and the 20px gap, not from boxes. Type is one sans family at a single medium weight with tight negative tracking at display sizes, so hierarchy is carried by size alone; the heavy 900 weight is held back for button labels and the first word of the product mark. A mono face appears only as small uppercase labels in the footer and mobile menu, and inside drawings as dimension text.

Motion is singular and authored: line drawings ink themselves in once as they enter view, and the first headline lifts out of a soft blur on load. Everything else is a colour or opacity transition on the same long ease-out curve. The visual style is a user-pinned rendition of heronpower.com.

**Key Characteristics:**
- Full-bleed graded photo plates alternate with cream paper sections.
- Square corners everywhere (0px); 1px ink rules as the primary structural device.
- Satoshi Medium (500) for all headings, tracked tight (-0.02em to -0.03em) at large sizes.
- Brass appears as a single accent in three strengths: the product suffix, side labels and hover colour, focus ring and selection.
- Hairline isometric and elevation drawings in ink, filled with paper and putty faces, drawn in on scroll.
- A fixed nav that switches tone between cream-on-photo and ink-on-paper.

## Colors

A drafting-room palette: warm cream paper, near-black ink, one muted brass, and a putty panel tone one step darker than the paper.

### Primary
- **Drafting Ink** (ink): All text on paper, every rule and drawing stroke, the primary button fill, the dropdown and mobile menu ground, and the plate background behind loading photos. At 15.8:1 on paper it is the only text colour the paper sections need.

### Secondary
- **Brass Leaf** (brass): The accent at full strength, for ink grounds and selection only: text selection highlight, and the hover/current colour of links inside the ink dropdown menu (5.75:1 on ink, 4.8:1 on ink-soft). On paper it measures 2.7:1, so it is never text on light grounds.
- **Brass Mark** (brass-mark): The product-mark brass. Used only for the large second word of the product mark ("Core") on paper, where it measures 3.49:1, clearing the 3:1 large-text floor at the mark's 2.6rem-plus size.
- **Brass Deep** (brass-deep): The working brass on paper: the side label of a split row ("The Challenge"), hover colour on news titles, benefit titles and footer links, the dimension lines in footprint drawings, and the 2px focus ring. It measures 5.25:1 on paper and 4.84:1 on putty, so it holds for text at any size.

### Tertiary
- **Clear Zone** (zone-good): Pale green fill for the compact-footprint zone in the footprint comparison drawing. Diagram-only.
- **Caution Zone** (zone-bad): Pale amber fill for the sprawling-footprint zone in the same drawing. Diagram-only.

### Neutral
- **Drafting Paper** (paper): The page ground, nav ground in paper tone, the top faces of isometric drawings, and the cream button fill on photographs. Also the text colour on every photo plate.
- **Putty** (putty): Panel ground for comparison cards and stat tiles, and the shaded side faces of isometric drawings. One tonal step below paper; the only surface change on a paper section.
- **Soft Ink** (ink-soft): Hover row inside the ink dropdown menu.
- **Strong Veil** (veil-strong): The default flat darkening laid over a photo plate so cream text holds.
- **Light Veil** (veil-light): The 1px hairline under the nav in paper tone.

### Named Rules
**The One Accent Rule.** Brass is the only chromatic colour outside diagrams. It marks the product name, side labels, hover states and focus; it never fills a surface or a button.

**The Deep Brass Rule.** Brass text and focus rings on paper or putty are Brass Deep, at any size. Brass Mark is reserved for the product-mark suffix; Brass Leaf is for ink grounds and selection only.

**The Zone Colours Stay In The Drawing Rule.** Clear Zone and Caution Zone exist only as fills inside footprint drawings; they are never used for status chips, panels or text.

## Typography

**Display Font:** Satoshi (with ui-sans-serif, system-ui, sans-serif)
**Body Font:** Satoshi (same stack)
**Label/Mono Font:** Fragment Mono (with ui-monospace, monospace)

**Character:** One geometric grotesque at a single medium weight does almost all the work, tracked tight so large headlines read as engineered blocks rather than editorial flourishes. Fragment Mono is the instrument-panel voice: small, uppercase, used sparingly for labels and dimension text.

### Hierarchy
- **Display** (500, clamp 3.5rem to 7.2rem, 0.95): The single home hero headline, set bottom-left on the photo plate, capped near 8.4ch.
- **Headline 1** (500, clamp 2.5rem to 4rem, 0.95): Solution page hero titles and stub page titles.
- **Headline 2** (500, clamp 2rem to 3rem, 1.1): Section titles that make an argument ("integrate" title, closing CTA title), capped around 13 to 18em.
- **Headline 3** (500, clamp 1.75rem to 2.5rem, 1.1): The company statement on the home plate, section names like "News", and the figure inside stat panels.
- **Title 1** (500, clamp 1.5rem to 2rem, 1.2): Lead paragraphs set large (the challenge statement), partner heading, mobile menu links.
- **Title 2** (500, 1.5rem, 1.2; 1.375rem tablet, 1.25rem phone): The workhorse: feature lines, spec rows, benefit titles, market labels, news titles, panel headings, stat labels, brass side labels.
- **Body** (400, 1.25rem, 1.2; 1.125rem tablet, 1.0625rem phone): Running copy, capped between 20em and 32em. Tabular numerals are on site-wide.
- **Caption** (400, 0.9rem, 1.4): News date and type meta, benefit row numbers.
- **Label Mono** (400, 0.875rem, 0.02em, uppercase): Copyright line and drawing dimension labels.
- **Button** (900, 1.125rem, 1): Button labels only.

Small UI and label steps, used only in chrome (nav, footer, wordmark):
- **Label Legal** (400, 0.75rem): Footer legal links and the concept-site note.
- **Label Mono XS** (400, 0.8rem, 0.02em, uppercase): Mobile menu group heads, at 70% opacity.
- **Label Mono LG** (400, 1rem, 0.02em, uppercase): Footer column headings.
- **Button Compact** (900, 1rem, 1): The nav Contact button below 991px.
- **Menu Button** (700, 1rem): The mobile "Menu" / "Close" text button.
- **Wordmark** (700, 1.3rem, 0.02em, uppercase): The WESTHOUSE wordmark text in nav and footer.
- **Product Mark** (900 then 500, clamp 2.6rem to 4.1rem, -0.035em): "Westhouse" in heavy ink immediately followed by "Core" in medium Brass Mark, baseline aligned.

### Named Rules
**The Single Weight Rule.** Every heading is weight 500. Hierarchy comes from size and tracking, never from bolding a heading.

**The Heavy Labels Rule.** Weight 900 belongs to button labels and the first word of the product mark. Nav links, the Menu button and the wordmark sit at 700. Nothing else goes heavier than 500.

**The Mono Is An Instrument Rule.** Fragment Mono is always uppercase, small, and in labels or drawing annotations; it never sets a heading or a paragraph.

## Layout

A 1360px content column (`max`) centred with a side gutter of 40px, dropping to 24px at 991px and 16px at 600px. Columns are separated by a single 20px gap (16px on phones). Sections are spaced by a vertical rhythm of 160px, 112px on tablet, 88px on phone; inner spacing uses steps of 20, 40, 60, 80 and 100px.

Paper sections use simple fractional grids: a 1fr 1fr split for label-plus-text rows, spec tables and partner blocks; 5fr 7fr and 4fr 8fr for copy beside a drawing; three equal columns for features, market tiles and stats. The home news block uses an asymmetric 670fr 90fr 600fr grid with an empty middle track.

Photo plates are full-bleed and tall: the home hero is two stacked viewport-height bands on one continuous photo (each `max(100svh, ~630px)`), the solution hero is `clamp(620px, 100svh, 900px)`. Text on plates anchors to a corner (bottom-left for the home display headline, top-left for solution heroes), never centred.

Responsive behaviour: at 991px every split collapses to one column, three-up grids become one column (markets become two-up with the last tile spanning both), the nav links collapse behind a "Menu" text button while the ink CTA stays visible, and the home statement band drops its viewport height. At 600px markets and stats become single column, benefit rows drop their icon, and type steps down via the custom properties above.

## Elevation & Depth

The system is flat. There are no drop shadows on any surface. Depth is conveyed in three ways only: photographs (with a shared warm grade and darkening veils), the one-step tonal shift from paper to putty, and the implied volume of isometric line drawings whose faces are filled paper (top) and putty (sides).

### Shadow Vocabulary
- **Nav hairline** (`box-shadow: 0 1px 0 rgba(25, 25, 25, 0.1)`): The only box-shadow in the build, used as a 1px rule under the nav in paper tone. It is a line, not elevation.

### Named Rules
**The Flat Sheet Rule.** Nothing lifts off the paper. If a surface needs separation, use a 1px ink rule or the putty tone, not a shadow.

**The One Grade Rule.** Every photograph carries the same grade (`saturate(0.72) sepia(0.14) contrast(0.94) brightness(1.02)`) so mixed stock reads as one set. Never ship a plate image without it.

**The Veil Serves The Type Rule.** Gradient veils exist only on photo plates, shaped to darken exactly where cream text sits (top for top-left titles, bottom for bottom-left titles, both ends for market tiles). Gradients never appear on paper.

## Shapes

Every corner is square (0px): buttons, panels, plates, menus, the burger button, focus outlines. Form is drawn with lines. The 1px ink rule is the dominant device: above and below split rows, between spec rows, between benefit rows, between news list items, and across the top of the footer. Small chevrons are set inside a 15px square outline; benefit icons sit inside a thin square with corner brackets; the wordmark glyph is a W inside a square. The closing CTA carries a band of 28 evenly spaced solid ink bars. Drawings use 1.1px strokes with 0.6 to 0.8px for secondary detail and miter or round joins, never fills of colour other than paper, putty, and the two zone tints.

## Components

### Buttons
Blunt, square and heavy-lettered; they invert on hover rather than shifting colour.
- **Shape:** Square (0px), 1px border always present.
- **Primary (ink):** Ink fill, paper label, ink border, 10px 30px padding, 38px minimum height, 900-weight 1.125rem label. Hover inverts to paper fill with ink label.
- **Cream:** Paper fill and border with ink label, used on photo plates. Hover drops to transparent so the label turns paper against the photo.
- **Outline:** Transparent with ink border and label, used for secondary actions on paper. Hover fills ink.
- **Hover / Focus:** Background, colour and border transition over 0.35s on the shared ease-out. Focus is a 2px Brass Deep outline offset 3px.
- **Nav CTA:** The primary button reused in the nav; on tablet and phone it tightens to 9px 18px at 1rem.

### Cards / Containers
- **Panel:** Putty ground, 20px padding, square, no border, no shadow. Used for the footprint comparison pair (drawing bleeds to the bottom edge) and the stat tiles (40px 20px padding, a Headline 3 figure over a Title 2 label).
- **Photo plate:** Ink ground with an absolutely filled, graded cover image, paper text, and either a flat 40% ink veil or a shaped gradient veil. Market tiles are square plates with a label top-left and an arrow bottom-left; on hover the image scales to 1.03, the veil fades to 70%, and the arrow nudges up-right.

### Navigation
- **Style:** Fixed, 66px tall, a three-column grid (wordmark left, links centred, CTA right). Links are 700-weight 1.125rem with 17px side padding; dropdown triggers carry a boxed chevron that rotates 180 degrees when open.
- **Tone switching:** Over any section marked as dark (photo plates) the nav is transparent with paper text; over paper it becomes a paper bar with ink text and a 1px light-veil hairline. The switch is a 0.4s colour transition.
- **Dropdown:** An ink panel at least 220px wide; rows are 12px 20px with a trailing up-right arrow; hover and current rows go soft ink with brass text.
- **Mobile:** Below 991px the links hide behind a square outlined "Menu" text button (label swaps to "Close"); the panel is an ink sheet with mono group heads and Title 1 links, and the whole bar turns ink while open.

### Spec Table
A two-column definition list ruled in 1px ink above and between every row: term left with a trailing colon, value right-aligned, both Title 2, 20px vertical padding. No zebra fills, no boxes.

### Numbered Benefit Rows
An accordion of ruled rows (1px ink above and below). Each row reads: a three-digit caption number (001, 002...), a 40px boxed line icon, a Title 2 title, and a boxed chevron at the far right on a 2fr 5fr 9fr 1fr grid. Hover turns the title Brass Deep; opening rotates the chevron and reveals Body copy indented to the title column. On phones the icon drops and the grid becomes number, title, chevron.

### Line Drawings
Front elevations and isometric views of the hardware and site footprints, drawn as inline SVG in ink at 1.1px. Isometric faces fill paper on top and putty on the sides; footprint zones use the zone tints with a 3 3 dashed outline; dimension lines and end dots are Brass Deep with Fragment Mono labels. Every drawing inks itself in once, when 25% enters view, by animating stroke-dashoffset over 2.2s on the shared ease-out. Under reduced motion the drawing is simply present.

### Split Label Row
A 1fr 1fr row between two ink rules: a Brass Deep Title 2 heading in the left column, a Title 1 statement in the right, 80px vertical padding (56px on tablet).

### News List
A lead plate (flat 45% veil, lightening to 30% on hover, arrow sliding right 6px) beside a ruled list of Caption meta (date, a pipe, type) over Title 2 titles that turn Brass Deep on hover.

## Do's and Don'ts

### Do:
- **Do** open each page on a full-bleed graded photo plate and follow it with paper sections; mark every plate as dark so the nav switches to its photo tone.
- **Do** separate content on paper with 1px ink rules and the 20px gap before reaching for a panel.
- **Do** set every heading at weight 500 with the tracking given in the type tokens, and let size carry hierarchy.
- **Do** use Brass Deep for any brass text or focus ring on paper or putty, and Brass Mark only for the product-mark suffix.
- **Do** show the product as an ink line drawing with paper and putty faces, drawn in on scroll, rather than as a render or photo.
- **Do** keep all corners at 0px and every button inside the ink, cream and outline set.
- **Do** apply the shared photo grade and a veil shaped to the text position on every plate.
- **Do** use the single ease-out curve (`cubic-bezier(0.16, 1, 0.3, 1)`) for every transition.

### Don't:
- **Don't** add drop shadows, rounded corners, or gradient fills to paper surfaces.
- **Don't** fill a button or surface with brass, or set Brass Leaf as text on paper or putty.
- **Don't** introduce a second sans family or a bold heading weight.
- **Don't** use Fragment Mono for headings or paragraphs, or in mixed case.
- **Don't** use the zone tints outside footprint drawings.
- **Don't** centre text on a photo plate; anchor it to a corner.
- **Don't** add motion beyond the draw-in, the single headline lift, and colour or opacity hover transitions.
