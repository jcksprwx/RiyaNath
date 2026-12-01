# Riya Nath — Advocate Portfolio Website

A modern, editorial-style portfolio website for **Riya Nath, Advocate**, built with React, Vite, TypeScript, Tailwind CSS, Framer Motion, and Lucide React.

Live URL target: `https://riya.pages.dev`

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

This project includes an automatic GitHub Actions workflow at `.github/workflows/deploy.yml` that builds and deploys to Cloudflare Pages (`riya.pages.dev`) on every push to `main`.

### One-Time Setup to Link GitHub Actions to Cloudflare Pages

1. **Create the Cloudflare Pages Project (`riya`):**
   - Log in to the [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Direct Upload** (or connect GitHub).
   - Name the project **`riya`** so its default URL is **`https://riya.pages.dev`**.
   - *(Note: If `riya.pages.dev` is already taken on Cloudflare, choose another available project name and update `--project-name=riya` in `.github/workflows/deploy.yml` to match.)*

2. **Get your Cloudflare Account ID:**
   - In the Cloudflare Dashboard, open **Workers & Pages** (or any domain overview) and copy your **Account ID** from the right sidebar.

3. **Create a Cloudflare API Token:**
   - Go to **My Profile** → **API Tokens** → **Create Token** → **Create Custom Token**.
   - Grant permission: **Account** → **Cloudflare Pages** → **Edit**.
   - Copy the generated token.

4. **Add Secrets to GitHub (`jcksprwx/RiyaNath`):**
   - Open `https://github.com/jcksprwx/RiyaNath/settings/secrets/actions`.
   - Add two **Repository secrets**:
     - `CLOUDFLARE_API_TOKEN` = your Cloudflare API token
     - `CLOUDFLARE_ACCOUNT_ID` = your Cloudflare Account ID

5. **Done!**
   - Every push to `main` (or manual run under the **Actions** tab) will automatically run `npm ci`, `npm run build`, and publish `dist/` to Cloudflare Pages.
