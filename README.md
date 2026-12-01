# Riya Nath — Advocate Portfolio Website

A modern, editorial-style portfolio website for **Riya Nath, Advocate**, built with React, Vite, TypeScript, Tailwind CSS, Framer Motion, and Lucide React.

Live URL target: `https://riyanath.pages.dev`

## Tech Stack

- **Framework:** React 19 + Vite 6 + TypeScript
- **Styling:** Tailwind CSS v4 (`Playfair Display` + `DM Sans`)
- **Animations:** Framer Motion (with `prefers-reduced-motion` support)
- **Icons:** Lucide React
- **Hosting:** Static site compatible with Cloudflare Pages (no backend or environment variables required)

## Project Structure

```text
riya-nath-portfolio/
├── public/
│   ├── assets/
│   │   └── README.md          # Instructions for adding riya-nath.jpg
│   ├── favicon.svg            # RN monogram favicon
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── About.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── MonogramLogo.tsx
│   │   ├── Navbar.tsx
│   │   ├── PageLoader.tsx
│   │   ├── PortraitFrame.tsx
│   │   ├── ProfessionalProfile.tsx
│   │   └── Qualifications.tsx
│   ├── data/
│   │   └── profile.ts         # Centralized verified profile data
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Local Development

**Prerequisites:** Node.js LTS (v20+ recommended).

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

## Replacing the Portrait Placeholder

The website displays an architectural `RN` monogram placeholder until a portrait photograph is provided.

To add Riya Nath's photograph:
1. Save the portrait image as `riya-nath.jpg` (recommended: 3:4 or 4:5 vertical portrait, at least `800x1000px`).
2. Place it inside `public/assets/riya-nath.jpg`.
3. Rebuild or redeploy — the site automatically loads `assets/riya-nath.jpg`.

## GitHub & Automatic Cloudflare Pages Deployment

Repository: `https://github.com/jcksprwx/RiyaNath`

Cloudflare Pages is connected directly to the `main` branch of this GitHub repository, so **every push to `main` automatically triggers a new build and deployment**.

### Cloudflare Pages Build Settings

- **Production branch:** `main`
- **Framework preset:** `None`
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Environment variables:** None required
