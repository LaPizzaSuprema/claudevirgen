# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Carnívora CDMX** is a complete e-commerce website for selling carnivorous plants in Mexico City. Built with React 18, TypeScript, Vite, and Tailwind CSS, featuring advanced animations, a fully functional shopping cart, and a modern design.

## Development Commands

```bash
# Start development server (runs on http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## Critical Technical Notes

### Tailwind CSS Version
**IMPORTANT**: This project uses **Tailwind CSS v3**, NOT v4. Do not upgrade to Tailwind v4 (`@tailwindcss/postcss`) as it has compatibility issues with the current Vite setup. The `postcss.config.js` must use `tailwindcss` (v3), not `@tailwindcss/postcss`.

### TypeScript Imports
The project uses `verbatimModuleSyntax` in TypeScript. All type imports MUST use the `type` keyword:

```typescript
// Correct:
import type { Product, CartItem } from '../types';

// Incorrect:
import { Product, CartItem } from '../types';
```

### Icon Visibility
When working with icons (Lucide React), ensure proper color contrast:
- Icons on light backgrounds should use `text-primary` or `text-dark`
- Icons on dark/primary backgrounds should be white (`text-white`)
- Always verify icon visibility against their background

### Local Images
Product images are stored in `public/fotos/` and referenced as `/fotos/filename.jpg`. Do not use external URLs for product images.

## Architecture

### State Management
- **Zustand** for global cart state (`src/store/cartStore.ts`)
- Cart persists to localStorage automatically via `persist` middleware
- Includes `version` and `migrate` function to prevent console warnings

### Routing Structure
```
/                   → Home page (Hero, Featured Products, Benefits, Testimonials)
/catalogo           → Product catalog with filters
/producto/:id       → Individual product detail page
/cuidados          → Care guide with accordion sections
/contacto          → Contact page with form
/checkout          → Checkout flow (personal info, shipping, payment)
```

### Component Architecture

**Layout Components** (`src/components/layout/`)
- `Header.tsx` - Navigation with cart icon and mobile menu
- `Footer.tsx` - Footer with links and newsletter

**UI Components** (`src/components/ui/`)
- `Button.tsx` - Reusable button with variants (primary, secondary, outline, ghost)
- `Card.tsx` - Product card wrapper

**Feature Components**
- `src/components/cart/CartDrawer.tsx` - Slide-in cart drawer
- `src/components/catalog/` - Product cards, filters
- `src/components/home/` - Hero, featured products, testimonials, benefits section

**Pages** (`src/pages/`)
- Each page is a complete route component
- `Checkout.tsx` includes form validation and success screen

### Data Layer
- `src/data/products.ts` - Static product catalog (8 carnivorous plant species)
- `src/types/index.ts` - TypeScript interfaces for Product, CartItem, Testimonial, etc.

### Styling System

**Custom Colors** (defined in `tailwind.config.js`):
- `primary`: #2D5016 (Dark green) - Main brand color
- `secondary`: #8B4513 (Terracotta brown)
- `accent`: #C19A6B (Beige/gold)
- `dark`: #1A1A1A (Nearly black)
- `light`: #F5F5F0 (Off-white)

**Custom Animations**:
- `animate-float` - Floating effect for decorative elements
- `animate-slide-up/down` - Slide transitions
- `animate-fade-in` - Fade transitions
- `animate-scale-in` - Scale transitions

**Utility Classes** (in `src/index.css`):
- `.gradient-primary` - Primary color gradient
- `.hover-lift` - Lift effect on hover
- `.glass` - Glassmorphism effect

### Framer Motion Patterns

**Scroll-triggered animations**:
```typescript
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
>
```

**Staggered children**:
```typescript
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};
```

### Cart Logic
The cart store (`useCartStore`) handles:
- Adding/removing items with automatic duplicate detection
- Quantity updates (removes item if quantity ≤ 0)
- Price calculations respecting sale prices
- Free shipping threshold at $500 MXN
- Automatic localStorage persistence

Key methods:
- `addItem(product, quantity)` - Adds or increments existing item
- `updateQuantity(productId, quantity)` - Updates quantity or removes if ≤ 0
- `getTotalPrice()` - Calculates total respecting sale prices
- `clearCart()` - Used after checkout completion

## Known Issues & Solutions

### Issue: Styles not loading / "HTML super básico"
**Cause**: Attempting to use Tailwind v4 (`@tailwindcss/postcss`)
**Solution**: Use Tailwind CSS v3 (`tailwindcss` package) and configure `postcss.config.js` with `tailwindcss: {}` plugin

### Issue: Build fails with "must be imported using a type-only import"
**Cause**: `verbatimModuleSyntax` TypeScript setting
**Solution**: Use `import type { ... }` for all type imports

### Issue: Icons not visible
**Cause**: White icons on white backgrounds or vice versa
**Solution**: Check contrast - use `text-white` on dark backgrounds, `text-primary` or `text-dark` on light backgrounds

## Product Data Structure

Each product in `src/data/products.ts` must include:
- `id`, `name`, `scientificName` (Latin name in italics)
- `price`, optional `salePrice` with `onSale` flag
- `images` array with paths to `/fotos/` directory
- `difficulty`: 'Principiante' | 'Intermedio' | 'Avanzado'
- `category`, `stock`, `featured`, `new` flags
- `care` object with `light`, `water`, `humidity`, `temperature` instructions
- `size`, `rating`, `reviews` count

## Deployment Notes

- Build output goes to `dist/` directory
- All assets are properly optimized by Vite
- Public folder contents are copied to dist root
- TypeScript checking runs before build (`tsc -b`)
