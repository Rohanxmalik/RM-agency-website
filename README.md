# RM Agency Website (NovaMind AI)

A modern, high-end agency website for an AI automation SaaS company. Features a 3D metallic torus knot animation, scroll-reactive gradient background, film grain texture, and parallax section movement.

**Live Preview:** Run locally with the instructions below.

---

## Tech Stack

| Technology | Purpose |
|---|---|
| **React 19** | UI framework |
| **TypeScript** | Type safety |
| **Vite** | Build tool & dev server |
| **Tailwind CSS 3** | Utility-first styling |
| **Three.js** | 3D WebGL rendering |
| **@react-three/fiber** | React renderer for Three.js |
| **@react-three/drei** | Helpers for R3F (environment maps, etc.) |
| **Radix UI** | Accessible UI primitives |
| **Lucide React** | Icon library |

---

## Prerequisites

Before you begin, make sure you have these installed on your computer:

- **Node.js** (version 20.19 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes bundled with Node.js)
- **Git** - [Download here](https://git-scm.com/)

To check if you have them installed, open a terminal and run:

```bash
node --version
npm --version
git --version
```

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Rohanxmalik/RM-agency-website.git
cd RM-agency-website
```

### 2. Install dependencies

```bash
npm install
```

This will download all the required packages listed in `package.json` into a `node_modules/` folder. This may take a minute or two.

### 3. Start the development server

```bash
npm run dev
```

This starts a local development server. Open the URL shown in the terminal (usually `http://localhost:5173`) in your browser. The page will automatically reload whenever you save a file.

### 4. Build for production

```bash
npm run build
```

This compiles TypeScript, bundles everything, and outputs optimized static files into the `dist/` folder. You can deploy the contents of `dist/` to any static hosting provider (Vercel, Netlify, GitHub Pages, etc.).

### 5. Preview the production build

```bash
npm run preview
```

This serves the `dist/` folder locally so you can verify the production build before deploying.

---

## Project Structure

```
src/
├── App.tsx                        # Root component - assembles all sections
├── main.tsx                       # Entry point - mounts React to the DOM
├── index.css                      # Global styles, Tailwind imports, grain overlay
├── App.css                        # Additional app styles
│
├── components/
│   ├── layout/                    # Structural components
│   │   ├── Navbar.tsx             # Top navigation bar with scroll detection
│   │   ├── Footer.tsx             # Site footer with links and branding
│   │   └── ScrollGradientBackground.tsx  # Background that shifts color on scroll
│   │
│   ├── sections/                  # Page sections (top to bottom)
│   │   ├── Hero.tsx               # Landing section with headline & CTA
│   │   ├── WhatWeDo.tsx           # Services overview
│   │   ├── WhatWeBuild.tsx        # Products/solutions showcase
│   │   ├── WhoWeAre.tsx           # Team/company info
│   │   ├── WhyChooseUs.tsx        # Differentiators with numbered cards
│   │   ├── ClientLogos.tsx        # Client logo marquee
│   │   ├── Testimonials.tsx       # Rotating testimonial carousel
│   │   └── CTASection.tsx         # Call-to-action banner
│   │
│   ├── three/                     # 3D graphics (Three.js / R3F)
│   │   ├── TorusScene.tsx         # Canvas wrapper with camera, lights, environment
│   │   ├── ScrollingTorus.tsx     # 3D torus knot mesh with scroll-linked movement
│   │   └── ParticleBackground.tsx # Legacy particle background (unused)
│   │
│   ├── widgets/                   # Floating UI elements
│   │   ├── WhatsAppWidget.tsx     # WhatsApp contact popup (bottom-right)
│   │   └── BackToTop.tsx          # Scroll-to-top button (bottom-left)
│   │
│   └── ui/                        # Radix/shadcn UI primitives (button, dialog, etc.)
│
├── hooks/                         # Custom React hooks
│   ├── useScrollReveal.ts         # IntersectionObserver - reveals elements on scroll
│   ├── useParallax.ts             # Parallax depth effect on scroll
│   └── use-mobile.ts              # Mobile breakpoint detection
│
└── lib/
    └── utils.ts                   # Utility functions (cn for class merging)
```

---

## Key Features Explained

### 3D Torus Knot Animation

A metallic, iridescent torus knot (chrome slinky shape) floats in the background and moves across the viewport as you scroll. It uses:

- **MeshPhysicalMaterial** with `metalness=1`, `iridescence=1` for rainbow chrome reflections
- **Scroll-linked keyframes** that position the torus differently at each section (center, left, right)
- **Smooth interpolation** using `MathUtils.lerp` in the render loop for 60fps movement
- **HDR environment map** (`night` preset) for realistic reflections

### Scroll-Reactive Gradient Background

The background color gradually shifts as you scroll:
- **Top of page:** Dark teal `rgb(5, 13, 16)`
- **Middle:** Neutral dark `rgb(9, 9, 24)`
- **Bottom:** Deep purple `rgb(13, 5, 32)`

Radial gradient overlays (indigo and violet) also drift with scroll for added depth.

### Film Grain Texture

An SVG-based noise overlay (`noise-overlay` CSS class) adds a subtle film grain across the entire page. This is done via a CSS `::after` pseudo-element with an inline SVG filter.

### Parallax Sections

Each content section has a subtle vertical parallax offset that creates a layered depth effect as you scroll. Speeds vary per section (0.02 to 0.04) for a natural feel. The effect uses direct DOM manipulation (not React state) for zero-overhead 60fps performance.

### Scroll Reveal Animations

Sections fade in and slide up as they enter the viewport, powered by the `useScrollReveal` hook (IntersectionObserver-based). Each element gets a one-time reveal animation.

---

## Color Palette

| Name | Hex | Usage |
|---|---|---|
| Indigo | `#6366f1` | Primary accent, buttons, highlights |
| Violet | `#8b5cf6` | Secondary accent, gradients |
| Cyan | `#22d3ee` | Tertiary accent, light effects |
| Background | `#050510` | Base dark background |
| Text Primary | `rgba(255,255,255,0.95)` | Headings |
| Text Secondary | `rgba(255,255,255,0.6)` | Body text |
| Text Muted | `rgba(255,255,255,0.35)` | Labels, captions |

---

## Fonts

| Font | Usage | Source |
|---|---|---|
| **Space Grotesk** | Headings, numbers, labels | Google Fonts |
| **Inter** | Body text, paragraphs | Google Fonts |

Both are loaded via `<link>` tags in `index.html`.

---

## Available Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts development server with hot reload |
| `npm run build` | Type-checks and builds for production |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Runs ESLint to check code quality |

---

## Customization Guide

### Changing company name/branding
- Edit `src/components/layout/Navbar.tsx` for the logo/name in the nav
- Edit `src/components/sections/Hero.tsx` for the main headline
- Edit `src/components/layout/Footer.tsx` for footer branding

### Changing WhatsApp contacts
- Edit the `teamMembers` array in `src/components/widgets/WhatsAppWidget.tsx`
- Update the `link` field with real `https://wa.me/<phone-number>` URLs

### Changing testimonials
- Edit the `testimonials` array in `src/components/sections/Testimonials.tsx`

### Changing services/differentiators
- Edit the `differentiators` array in `src/components/sections/WhyChooseUs.tsx`
- Edit the service descriptions in `src/components/sections/WhatWeBuild.tsx`

### Adjusting the 3D torus
- **Size:** Change `torusKnotGeometry` args in `src/components/three/ScrollingTorus.tsx`
- **Material:** Adjust `metalness`, `roughness`, `iridescence` values in the same file
- **Movement path:** Modify the keyframe arrays in `ScrollingTorus.tsx`

### Adjusting parallax intensity
- Each section's parallax speed is set where `useParallax(speed)` is called
- Higher values = more movement (0.02 is subtle, 0.05 is noticeable)

---

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub
3. Click "New Project" and import the repository
4. Vercel auto-detects Vite - just click "Deploy"
5. Your site will be live at `your-project.vercel.app`

### Netlify

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com) and sign in
3. Click "Add new site" > "Import an existing project"
4. Select your repo, set build command to `npm run build` and publish directory to `dist`
5. Click "Deploy"

### Manual / Any Static Host

```bash
npm run build
```

Upload the contents of the `dist/` folder to any static file server or CDN.

---

## Troubleshooting

### `npm install` fails
- Make sure you have Node.js 20.19+ installed (`node --version`)
- Try deleting `node_modules/` and `package-lock.json`, then run `npm install` again

### 3D torus not showing
- Check your browser supports WebGL (most modern browsers do)
- Try a different browser (Chrome/Edge recommended)
- Check the browser console (F12) for errors

### Build fails with TypeScript errors
- Run `npm run build` and read the error messages
- This project uses strict TypeScript - all type imports must use `import type { ... }`

### Performance issues
- The 3D scene targets 60fps on desktop
- On lower-end devices, try reducing `dpr` in `TorusScene.tsx` from `[1, 1.5]` to `[1, 1]`
- Reduce torus geometry segments in `ScrollingTorus.tsx` (e.g., from `150` to `64`)
