# Gabby's Professional Freelancer Portfolio

## What We're Building

A stunning dark-themed freelancer portfolio website inspired by the Mrstudio Dribbble template. The site will be built in **React + Vite** (your existing setup) and will be a single-page application — smooth, premium, and completely custom.

---

## Template Analysis (Mrstudio Dribbble Style)

The Mrstudio template features:
- **Dark background** (deep charcoal, not pure black) with neon/vibrant accent colors (often electric purple, cyan, or amber)
- **Bold hero section** — large name/tagline, short role description, two CTAs
- **Horizontal scrolling or card-grid work section** with interactive hover overlays
- **About section** with a personal photo and skills/stats
- **Services section** listing what you offer
- **Testimonials** from past clients
- **Contact section** with a form or email CTA
- **Smooth scroll navigation** with a minimal sticky navbar
- **Micro-animations** — elements fade/slide in as you scroll

---

## Open Questions

> [!IMPORTANT]
> Before I start building, please answer a few quick questions so the site is truly YOURS:

1. **Your name** — What's your full name or the name you go by professionally?
2. **Your role/title** — e.g., "UI/UX Designer", "Full-Stack Developer", "Brand Designer", "Creative Director"
3. **Your tagline** — A short punchy phrase, e.g. *"I turn ideas into stunning digital experiences"*
4. **Your accent color preference** — Pick one:
   - 🟣 Electric Purple/Violet (`#7C3AED`)
   - 🔵 Neon Cyan (`#06B6D4`)
   - 🟠 Warm Amber/Orange (`#F59E0B`)
   - 🟢 Neon Green (`#10B981`)
   - 🔴 Coral/Red (`#EF4444`)
5. **Skills/Services** — What are 3–5 things you do? (e.g., Web Design, Branding, Motion Graphics, Development)
6. **Your 6–9 portfolio projects** — For each project, provide:
   - Project name
   - Short description (1–2 sentences)
   - A live website URL (for the "View Website" button)
   - A screenshot or image (or I can generate placeholder images for now)
7. **Testimonials** — Do you have 2–3 client quotes? (Optional but recommended)
8. **Contact info** — Email address? Any social links (LinkedIn, GitHub, Behance, etc.)?
9. **Your photo** — Do you have a professional photo? (Optional — I can use an illustration instead)

---

## Proposed Architecture

```
portfolio/
├── index.html                 ← Entry HTML (already exists)
├── src/
│   ├── main.jsx               ← App entry point
│   ├── App.jsx                ← Root component with all sections
│   ├── index.css              ← Global styles + design tokens + animations
│   ├── components/
│   │   ├── Navbar.jsx         ← Sticky top nav with smooth scroll links
│   │   ├── Hero.jsx           ← Full-screen hero with name, role, CTAs
│   │   ├── About.jsx          ← About me + stats + skills
│   │   ├── Services.jsx       ← What I offer (icon cards)
│   │   ├── Work.jsx           ← Portfolio grid — THE KEY FEATURE
│   │   ├── WorkCard.jsx       ← Individual project card with hover overlay
│   │   ├── Testimonials.jsx   ← Client quotes slider
│   │   ├── Contact.jsx        ← Contact form + social links
│   │   └── Footer.jsx         ← Footer with copyright
│   └── data/
│       └── portfolioData.js   ← All your content in one place (easy to update!)
├── package.json               ← Already exists
└── vite.config.js             ← Already exists
```

---

## THE KEY FEATURE — Portfolio Cards (Work Section)

This is the centerpiece of your request:

- **Grid layout**: 3 columns × 2–3 rows = 6–9 cards
- **Normal state**: Card shows project image + project name + category tag
- **On hover/click**: Card gets a **dark overlay** that slides up partially, revealing:
  - Project title (bold)
  - Short description
  - Two buttons: **"View Website"** (opens live URL in new tab) + **"Details"** (shows more info)
- **The card does NOT navigate away** — the overlay is the only interaction until you click "View Website"
- Smooth CSS transitions for the overlay effect
- Cards have a subtle scale-up and glow effect on hover

---

## Sections Planned

| # | Section | Description |
|---|---------|-------------|
| 1 | **Navbar** | Fixed top, logo left, nav links right, hamburger on mobile |
| 2 | **Hero** | Full-height, your name large, animated text role, CTA buttons |
| 3 | **About** | Split layout: photo left, bio + stats right |
| 4 | **Services** | Icon + title + description cards in a grid |
| 5 | **Work** | The interactive portfolio card grid (YOUR KEY FEATURE) |
| 6 | **Testimonials** | Sliding quotes from clients |
| 7 | **Contact** | Contact form + email + socials |
| 8 | **Footer** | Simple with copyright |

---

## Design System

- **Font**: `Outfit` (headings) + `Inter` (body) — from Google Fonts
- **Background**: `#0D0D0D` (almost-black)
- **Card background**: `#1A1A2E` or `#161616`
- **Accent color**: TBD (your choice from the list above)
- **Text**: White primary, `#A0A0A0` secondary
- **Animations**: Scroll-triggered fade-ins using `IntersectionObserver` (no extra libraries needed)

---

## Learning Guide

After building, I will create a detailed **"How I Built This"** guide that covers:
1. What React is and why we used it
2. What Vite is and why it's fast
3. How components work (like LEGO blocks)
4. How CSS variables (design tokens) work
5. How the `IntersectionObserver` scroll animation works
6. How the hover card overlay works (CSS + state)
7. How to update your content in `portfolioData.js`
8. How to deploy to the web for free (Netlify/Vercel)

---

## Verification Plan

- Run `npm run dev` and check all sections render
- Hover over portfolio cards and verify the overlay appears correctly
- Click "View Website" and confirm it opens in a new tab
- Check mobile responsiveness
- Verify smooth scroll navigation works
