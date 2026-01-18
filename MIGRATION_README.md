# Next.js Migration Documentation

## Overview

This document describes the migration from Vite + React Router to Next.js 14+ App Router. The migration maintains the existing boilerplate structure while adding Server-Side Rendering (SSR) capabilities and SEO optimization through Next.js metadata API.

## Changes Made

### 1. Project Dependencies

#### Added
- `next` (^14.2.0) - Next.js framework
- `@types/node` - Node.js type definitions
- `eslint-config-next` - Next.js ESLint configuration

#### Removed
- `vite` - Replaced by Next.js build system
- `@vitejs/plugin-react` - No longer needed
- `react-router-dom` - Replaced by Next.js file-based routing

#### Updated Scripts
- `dev`: Changed from `vite` to `next dev`
- `build`: Changed from `tsc && vite build` to `next build`
- `start`: Added new script `next start` (replaces `vite preview`)
- `lint`: Changed from `eslint . --ext ts,tsx` to `next lint`

### 2. File Structure Changes

#### New Files Created
```
src/
├── app/
│   ├── layout.tsx          # Root layout with metadata and providers
│   ├── page.tsx            # Home page (replaces HomePage route)
│   ├── globals.css         # Global styles (moved from index.css)
│   ├── providers.tsx       # Client-side providers (QueryClient, ErrorBoundary)
│   ├── products/
│   │   ├── page.tsx        # Product list page
│   │   └── [id]/
│   │       └── page.tsx    # Product detail page (dynamic route)
│   ├── cart/
│   │   └── page.tsx        # Cart page
│   └── search/
│       └── page.tsx        # Search page
└── lib/
    └── mockData.ts         # Mock data functions for SSR
```

#### Files Removed
- `vite.config.ts` - Replaced by `next.config.js`
- `index.html` - Handled by Next.js automatically
- `src/main.tsx` - Next.js handles entry point
- `src/App.tsx` - Replaced by `src/app/layout.tsx` and page files

#### Files Preserved
- All feature components in `src/features/`
- All UI components in `src/components/`
- All hooks in `src/hooks/`
- All services in `src/services/`
- All stores in `src/stores/`
- All types in `src/types/`
- All utils in `src/utils/`
- All plugins in `src/plugins/`

### 3. Routing Changes

#### Before (React Router)
```tsx
<Routes>
  <Route path="/" element={<HomePage />} />
  <Route path="/products" element={<ProductListPage />} />
  <Route path="/products/:id" element={<ProductDetailPage />} />
  <Route path="/cart" element={<CartPage />} />
  <Route path="/search" element={<SearchPage />} />
</Routes>
```

#### After (Next.js App Router)
- `/` → `src/app/page.tsx`
- `/products` → `src/app/products/page.tsx`
- `/products/[id]` → `src/app/products/[id]/page.tsx`
- `/cart` → `src/app/cart/page.tsx`
- `/search` → `src/app/search/page.tsx`

### 4. Configuration Updates

#### `next.config.js` (New)
- Configured path aliases matching Vite configuration
- Set up image optimization
- Enabled SWC minification

#### `tsconfig.json`
- Added Next.js plugin
- Updated include/exclude patterns
- Added `@lib/*` path alias

#### `tailwind.config.js`
- Updated content paths to include Next.js app directory
- Removed `index.html` reference

#### `package.json`
- Updated scripts for Next.js
- Removed Vite dependencies
- Added Next.js dependencies

### 5. SSR Implementation

All pages are now Server Components by default, fetching mock data on the server:

- **Home Page**: Fetches featured products and offers via `getMockProducts()` and `getMockOffers()`
- **Product List**: Fetches all products via `getMockProducts()`
- **Product Detail**: Fetches single product via `getMockProduct(id)`
- **Search Page**: Filters products based on search query parameter
- **Cart Page**: Currently shows empty state (ready for cart logic implementation)

### 6. SEO & Metadata

Each page now includes metadata exports:

- **Root Layout**: Global metadata with Open Graph and Twitter cards
- **Home Page**: Homepage-specific metadata
- **Product Pages**: Dynamic metadata based on product data
- **Other Pages**: Page-specific metadata

### 7. Provider Setup

Created `src/app/providers.tsx` as a client component that wraps:
- `QueryClientProvider` (React Query)
- `ErrorBoundary` (Error handling)

This ensures client-side features work correctly with Next.js Server Components.

### 8. Mock Data

Created `src/lib/mockData.ts` with minimal placeholder functions:
- `getMockProducts()` - Returns array of 3 mock products
- `getMockProduct(id)` - Returns single product by ID
- `getMockOffers()` - Returns array of 2 mock offers

All functions return minimal data structures matching the TypeScript types.

## How to Run

### Prerequisites
- Node.js 18+ installed
- pnpm (or npm/yarn) installed

### Installation

1. Install dependencies:
```bash
pnpm install
```

### Development

Start the development server:
```bash
pnpm dev
```

The application will be available at `http://localhost:3000`

### Production Build

Build the application:
```bash
pnpm build
```

Start the production server:
```bash
pnpm start
```

### Linting

Run ESLint:
```bash
pnpm lint
```

## What Needs to Be Done Next

### 1. Connect Real APIs
- Replace mock data functions in `src/lib/mockData.ts` with actual API calls
- Update all page components to use real data fetching
- Implement proper error handling for API failures

### 2. Implement Client-Side Interactivity
- Add `'use client'` directive to components that need interactivity
- Implement form handling, filters, and search functionality
- Add cart management logic
- Implement user authentication if needed

### 3. Complete Component Implementation
- Implement all TODO components mentioned in the code:
  - Navigation component
  - ProductCard component
  - ProductFilters component
  - CartItem component
  - SearchBar component
  - And others as needed

### 4. Add Image Assets
- Replace placeholder image references with actual product images
- Use Next.js `Image` component for optimized images
- Configure image domains in `next.config.js` if using external images

### 5. Implement Dynamic Features
- Product filtering and sorting
- Search with debouncing
- Cart add/remove/update functionality
- Pagination
- User authentication
- Checkout flow

### 6. Error Handling
- Implement proper error boundaries
- Add 404 pages for not found routes
- Add error pages for server errors
- Implement loading states

### 7. Performance Optimization
- Implement ISR (Incremental Static Regeneration) for product pages
- Add caching strategies for API calls
- Optimize bundle size
- Implement code splitting where needed

### 8. Testing
- Update test setup for Next.js
- Write tests for new page components
- Test SSR functionality
- Test routing and navigation

## Key Differences from Vite Setup

1. **Routing**: File-based routing instead of React Router
2. **Rendering**: Server Components by default (SSR)
3. **Build System**: Next.js replaces Vite
4. **Entry Point**: No explicit entry file (Next.js handles it)
5. **HTML**: No `index.html` (Next.js generates it)
6. **Metadata**: Next.js Metadata API instead of manual meta tags
7. **Images**: Use Next.js `Image` component for optimization
8. **Links**: Use Next.js `Link` component instead of React Router `Link`

## Notes

- All existing path aliases are preserved and work the same way
- Tailwind CSS configuration remains the same
- TypeScript configuration updated for Next.js but maintains strict mode
- All existing components, hooks, services, and stores remain unchanged
- The migration maintains the same folder structure for non-routing code

## Troubleshooting

### Common Issues

1. **Module not found errors**: Run `pnpm install` to ensure all dependencies are installed
2. **Path alias errors**: Check `next.config.js` and `tsconfig.json` for correct alias configuration
3. **Build errors**: Ensure all imports use correct path aliases
4. **Type errors**: Run `pnpm build` to check for TypeScript errors

### Getting Help

- Check Next.js documentation: https://nextjs.org/docs
- Review Next.js App Router guide: https://nextjs.org/docs/app
- Check TypeScript errors: `pnpm build`

