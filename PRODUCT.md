# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: Astro (static output, npm). Two marketing routes with shared layout and components; Astro ships zero JS by default and builds plain static HTML, which suits a concept site that may be hosted anywhere.

## Users

Investors, partners, and portfolio viewers evaluating Westhouse Energy as a concept. They skim a polished company site to judge whether the business reads as credible, grid-scale, and serious.

## Product Purpose

Westhouse Energy is a concept/pitch mockup of a power electronics manufacturer. The site presents the company and its flagship product, **Westhouse Core**, an integrated medium-voltage power conversion platform for utility-scale solar, storage, and data centers. Success: a viewer leaves believing this is a real, well-funded grid hardware company.

## Positioning

Westhouse Core replaces low-voltage inverters and step-up transformers with single-stage, medium-voltage conversion, taking transformers out of the critical path for storage and solar projects.

## Operating Context

A pitch/demo site shown in meetings and shared by link. Pages in scope: landing page (`/`) and the storage solution page (`/solution/storage`). Other nav destinations (Solar, Data Centers, About, Careers, News, Insights, Contact) may be stubs.

## Capabilities and Constraints

- Concept mockup, not a live business site.
- Copy is paraphrased from heronpower.com's equivalent pages at matching paragraph lengths, never word-for-word.
- Specs: the user chose to use Heron's published figures verbatim (98.6% DC-to-MV efficiency, 99.5% availability, 5.5 MVA, 700–1,500 V DC, 34.5 kV AC, +2.4 pp RTE, +30% footprint density, 6% NPV uplift). Keep them in one data file so they can be swapped.
- No Heron logo, name, or imagery. Imagery comes from free stock photos (Unsplash) plus drawn product line art.
- No logo yet: the brand is set as a text wordmark.

## Brand Commitments

- Name: Westhouse Energy. Flagship product: Westhouse Core.
- Visual style is pinned by the user: match heronpower.com's style (see `.impeccable/reference/heron/`).

## Evidence on Hand

- Reference captures: `.impeccable/reference/heron/home/`, `.impeccable/reference/heron/storage/`.
- No real customers, partners, press, or news exist. News items and partner mentions on the pages are fictional demo content and must read as such in context; never name real companies as Westhouse partners or customers.

## Product Principles

1. Read as a serious, engineering-led hardware company: calm, factual, spec-forward.
2. Show the hardware and the grid; let large imagery and hard numbers carry the case.
3. Keep every claim in one place so the mockup can become real by swapping data.
