# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is Karl Chareyre's portfolio website built with **Next.js 16.2.1** and **React 19.2.4**. It's a single-page application showcasing his work as a QA Engineer with a focus on UX testing.

## Common Commands

```bash
# Development
npm run dev          # Start dev server on http://localhost:3000 with hot reload

# Production
npm run build        # Build for production
npm run start        # Start production server

# Linting
npm run lint         # Run ESLint on all files
npm run lint src     # Lint specific directory
```

## Project Structure

### Core Files
- **`src/app/layout.js`** - Root layout defining metadata, fonts (Geist), and HTML structure
- **`src/app/page.js`** - Main page that composes all section components
- **`src/app/globals.css`** - Global styles with Tailwind imports, custom animations, noise effect, and smooth scroll behavior
- **`src/app/components/`** - All page components (Navbar, Hero, About, Cases, Stack, Contact)

### Configuration
- **`next.config.mjs`** - Next.js config (currently minimal)
- **`jsconfig.json`** - Path aliases: `@/*` maps to `./src/*`
- **`postcss.config.mjs`** - Tailwind CSS 4 with PostCSS plugin
- **`eslint.config.mjs`** - ESLint config using `eslint-config-next` with core-web-vitals checks

## Architecture Patterns

### Component Organization
- Single-page layout with named sections (id-based anchors for navigation)
- Mix of server and client components:
  - **Server components**: `layout.js`, `page.js` (metadata, layout)
  - **Client components**: Marked with `'use client'` directive (e.g., Navbar with state management)

### Styling
- **Tailwind CSS 4** for utility-first styling
- **Custom CSS** in `globals.css` for animations and effects
- Dark theme: `bg-black/60`, `text-white`, `border-white/10` patterns
- Backdrop blur effects for modern UI: `backdrop-blur-xl`
- Smooth scroll behavior via CSS

### Code Style
- JSX files use `.jsx` extension for components
- `.js` for layout/page files
- ES6 imports/exports
- Arrow functions for components
- Props destructuring in function parameters

## Key Technical Details

- **Font**: Google Fonts "Geist" imported via Next.js font optimization
- **Metadata**: Set in `layout.js` export (`metadata` object) for SEO
- **Navigation**: Fragment-based navigation using href anchors (e.g., `#about`)
- **Mobile responsive**: Tailwind breakpoints (md: breakpoint for responsive design)
- **Visual effects**: SVG noise filter overlay in globals.css for texture

## Development Tips

- Use the `@/` alias when importing from `src/` for cleaner imports
- Client components with state (like Navbar) need `'use client'` directive
- Smooth scroll is enabled globally in `globals.css`
- Responsive design uses `hidden md:flex` patterns for mobile-first approach
