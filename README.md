# EB Ventures — Product Landing Page

A responsive landing page built for **EB Ventures**, a household cleaning
products brand (EB Fresh: Bleach, Toilet Wash, Liquid Soap).

**Live demo:** https://eb-ventures-landing-page.vercel.app/

## Tech Stack
- React 18 + Vite
- Tailwind CSS
- lucide-react (icons)

## Features
- Fully responsive, mobile-first layout
- Custom interactive "before/after" drag-reveal slider in the hero
- Scroll-triggered reveal animations (respects `prefers-reduced-motion`)
- Product showcase cards, trust badges, testimonials, and a contact section
- Accessible focus states throughout

## Getting Started

```bash
npm install
npm run dev
```

Then open the local URL shown in your terminal (typically `http://localhost:5173`).

## Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
  assets/         product images
  components/     one component per page section
  hooks/          useReveal (scroll animation hook)
  App.jsx         page composition
  index.css       Tailwind entry + custom styles
```

## Contact
- Email: ifeolamiabeke@gmail.com
- Phone: +234 703 097 5659
