# Nexora Landing Page

A premium, responsive SaaS landing page for the fictional productivity platform
Nexora. Built with Next.js App Router, JavaScript, Tailwind CSS, Framer Motion,
and Lucide icons.

## Features

- Responsive navigation with active section tracking and animated mobile menu
- Secure Google sign-in with NextAuth and popup OAuth flow
- Animated hero with a custom HTML dashboard preview
- Reusable feature, pricing, and testimonial components
- Interactive product showcase tabs
- Animated statistics, testimonial carousel, and FAQ accordion
- Accessible keyboard states, semantic sections, reduced-motion support, and
  strong focus behavior
- Local JavaScript data for all repeated content
- SEO metadata and Open Graph tags

## Folder Structure

```text
src/
├── app/
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.js
│   └── page.js
├── components/
│   ├── CTA.jsx
│   ├── FAQ.jsx
│   ├── FeatureCard.jsx
│   ├── Features.jsx
│   ├── Footer.jsx
│   ├── Hero.jsx
│   ├── HowItWorks.jsx
│   ├── Navbar.jsx
│   ├── Pricing.jsx
│   ├── PricingCard.jsx
│   ├── ProductShowcase.jsx
│   ├── Stats.jsx
│   ├── TestimonialCard.jsx
│   ├── Testimonials.jsx
│   └── TrustedCompanies.jsx
└── data/
    ├── faq.js
    ├── features.js
    ├── pricing.js
    ├── stats.js
    └── testimonials.js
```

## Installation

Requirements:

- Node.js 20 or newer
- npm

```bash
npm install
```

If you want to install the dependencies manually:

```bash
npm install next@16.5.3 react@19.3.1 react-dom@19.3.1 framer-motion lucide-react
npm install next-auth@beta
npm install -D tailwindcss @tailwindcss/turbopack eslint eslint-config-next babel-plugin-react-compiler
```

## Google Sign-In Setup

1. Create a Google OAuth 2.0 Client ID in Google Cloud Console.
2. Add `http://localhost:3000/api/auth/callback/google` as an authorized redirect
   URI.
3. Copy `.env.example` to `.env.local`.
4. Fill in `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET`, and a generated
   `AUTH_SECRET`.

Generate a local auth secret:

```bash
npx auth secret
```

The sign-in button opens Google authentication in a popup. The callback page
notifies the parent window, refreshes the NextAuth session, and closes the popup.

## Run Locally

```bash
npm run dev
```

Open `http://localhost:3000`.

## Production Commands

```bash
npm run lint
npm run build
npm run start
```

## Major Components

- `Navbar.jsx` manages sticky styling, active section tracking, and the animated
  mobile menu.
- `Hero.jsx` contains the entrance animation and a handcrafted dashboard
  preview built entirely with HTML and Tailwind classes.
- `Features.jsx` and `FeatureCard.jsx` render local feature data through
  reusable props and staggered viewport animations.
- `ProductShowcase.jsx` uses local tab state and `AnimatePresence` to switch
  between plan, collaboration, and analytics previews.
- `Stats.jsx` uses `useInView` and `requestAnimationFrame` to animate numbers
  only when the section enters the viewport.
- `HowItWorks.jsx` presents the three-step workflow with a connected visual.
- `Pricing.jsx` and `PricingCard.jsx` render the local pricing plans and
  emphasize the Pro tier.
- `Testimonials.jsx` provides a keyboard-accessible animated carousel with
  direct slide controls.
- `FAQ.jsx` implements one-open-at-a-time animated accordion behavior.
- `CTA.jsx` and `Footer.jsx` provide the final conversion and navigation areas.

## Packages and Purpose

- `next` — App Router framework and production build tooling
- `next-auth` — Google OAuth providers, secure session cookies, and auth routes
- `react` / `react-dom` — component rendering and state management
- `framer-motion` — entrance, viewport, tab, carousel, and accordion animations
- `lucide-react` — lightweight SVG icons
- `tailwindcss` / `@tailwindcss/turbopack` — utility-first styling and Next.js
  Turbopack integration
- `eslint` / `eslint-config-next` — code quality and Next.js rules
- `babel-plugin-react-compiler` — React Compiler support enabled by the project
  configuration

## Future Improvements

- Connect CTA and sign-in actions to real authentication routes
- Add a CMS or local content editor for marketing copy
- Add real customer logos with optimized image assets
- Add dedicated `/privacy`, `/terms`, and `/security` pages
- Add analytics and conversion event tracking
- Add automated component and interaction tests
- Add internationalization and multiple language variants
