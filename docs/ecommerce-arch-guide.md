# E-commerce Architecture Guide: SSR/CSR, Themes, and API-First

## Table of Contents
1. [API-First Architecture](#api-first-architecture)
2. [SSR vs CSR Boundary](#ssr-vs-csr-boundary)
3. [Islands Architecture](#islands-architecture)
4. [Theme Implementation](#theme-implementation)
5. [Backend-for-Frontend (BFF) Pattern](#backend-for-frontend-bff-pattern)
6. [Cart Interaction Patterns](#cart-interaction-patterns)
7. [Critical Recommendations Summary](#critical-recommendations-summary)

---

## API-First Architecture

### What It Is
Design and build your APIs **before** implementing UI or internal logic. The API contract becomes the source of truth.

### Key Principles

**1. Domain Services (Internal APIs)**
- Not exposed directly to clients
- Return complete, normalized data
- Focus on domain logic, not client concerns
- Can be extracted to microservices later

**2. Client-Facing Layer (BFFs)**
- Each client type gets optimized endpoints
- Orchestrate calls to domain services
- Transform data for specific client needs
- Handle client-specific caching and auth

**3. Clear Boundaries**
- Domain services never know about clients
- BFFs never contain business logic
- Clients only talk to their BFF

### Example Structure

```
┌─────────────┐  ┌─────────────┐  ┌─────────────┐
│   Web App   │  │ Mobile App  │  │  Partners   │
└──────┬──────┘  └──────┬──────┘  └──────┬──────┘
       │                │                │
┌──────▼──────┐  ┌──────▼──────┐  ┌──────▼──────┐
│   Web BFF   │  │ Mobile BFF  │  │ Partner API │
└──────┬──────┘  └──────┬──────┘  └──────┬──────┘
       │                │                │
       └────────┬───────┴────────────────┘
                │
    ┌───────────▼───────────┐
    │    API Gateway        │
    └───────────┬───────────┘
                │
    ┌───────────┴──────────┬──────────┬──────────┐
┌───▼────┐  ┌──────▼─────┐ ┌───▼────┐ ┌──▼────┐
│Product │  │ Inventory  │ │ Order  │ │ User  │
│Service │  │  Service   │ │Service │ │Service│
└────────┘  └────────────┘ └────────┘ └───────┘
```

### Implementation: Domain Service Layer

```typescript
// packages/services/products/api.ts
export class ProductService {
  async getById(id: string) {
    return await db.products.findUnique({
      where: { id },
      include: {
        specifications: true,
        images: true,
        reviews: true,
        relatedProducts: true,
        inventory: true
      }
    });
  }
}

export const productService = new ProductService();
```

### Implementation: Web BFF

```typescript
// apps/web/app/api/bff/products/[id]/route.ts
import { productService } from '@/services/products/api';
import { inventoryService } from '@/services/inventory/api';

export async function GET(request, { params }) {
  const [product, inventory, reviews] = await Promise.all([
    productService.getById(params.id),
    inventoryService.getByProductId(params.id),
    reviewService.getReviews(params.id)
  ]);
  
  // Web-optimized response
  return Response.json({
    product: {
      id: product.id,
      name: product.name,
      images: product.images, // High-res for desktop
      seo: generateProductSchema(product)
    },
    availability: {
      inStock: inventory.quantity > 0,
      quantity: inventory.quantity
    },
    reviews: {
      items: reviews.items,
      summary: reviews.summary
    }
  });
}
```

### Implementation: Mobile BFF

```typescript
// apps/mobile-bff/app/api/products/[id]/route.ts
export async function GET(request, { params }) {
  const [product, inventory] = await Promise.all([
    productService.getById(params.id),
    inventoryService.getByProductId(params.id)
  ]);
  
  // Mobile-optimized (minimal payload)
  return Response.json({
    id: product.id,
    name: product.name,
    price: product.price,
    image: product.images[0]?.thumbnailUrl, // Thumbnail only
    inStock: inventory.quantity > 0,
    rating: product.averageRating
  });
}
```

### Benefits
- ✅ Clean separation of concerns
- ✅ Each service can be deployed independently
- ✅ Easy to add new clients (mobile, partners)
- ✅ Clear versioning strategy
- ✅ Can implement caching at API layer

### Trade-offs
- ⚠️ Network overhead for internal calls
- ⚠️ More complex for simple applications
- ⚠️ Requires more upfront planning

---

## SSR vs CSR Boundary

### Mental Model: Layers of Interactivity

```
┌─────────────────────────────────────────────────┐
│ Layer 1: Pure SSR (No hydration needed)        │
│ - Product descriptions, reviews, static content │
│ - Footer, nav links, breadcrumbs               │
│ - SEO metadata                                  │
└─────────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────────┐
│ Layer 2: SSR + Selective Hydration              │
│ - Product images (SSR) + zoom on hover (hydrate)│
│ - Price display (SSR) + currency toggle         │
│ - Star ratings (SSR) + review modal             │
└─────────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────────┐
│ Layer 3: Hydrate Immediately (Critical UX)      │
│ - Add to cart button                            │
│ - Search autocomplete                           │
│ - Theme toggle                                  │
└─────────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────────┐
│ Layer 4: Client-Only (No SSR benefit)           │
│ - Shopping cart drawer/modal                    │
│ - User dashboard (auth-gated)                   │
│ - WebGL product configurator                    │
└─────────────────────────────────────────────────┘
```

### Recommended Split for E-commerce

#### Pure SSR (No Hydration)
- Product title, description, specifications
- Product images (initial view)
- Reviews and ratings (read-only)
- Breadcrumbs, footer
- Price display
- Shipping information

#### SSR + Selective Hydration
- Image gallery (SSR images, hydrate for zoom/carousel)
- Add to cart button (SSR button, hydrate for cart logic)
- Quantity selector (SSR form, hydrate for UX)
- Size/color selector (SSR as form, hydrate for instant feedback)

#### Client-Only
- Cart drawer/modal
- Live inventory updates
- Personalized recommendations
- Recently viewed items
- Wishlist functionality

### Implementation Example

```typescript
// app/products/[id]/page.tsx - SSR Entry Point
import { Suspense } from 'react';
import { getProduct } from '@/services/products';

export default async function ProductPage({ params }) {
  // Critical path: SSR immediately
  const product = await getProductBasicInfo(params.id);
  
  return (
    <>
      {/* Instant SSR - above the fold */}
      <ProductHero product={product} />
      
      {/* Stream in as ready */}
      <Suspense fallback={<SkeletonReviews />}>
        <Reviews productId={params.id} />
      </Suspense>
      
      {/* Client island - hydrates independently */}
      <AddToCartIsland productId={params.id} />
      
      {/* Lazy load below fold */}
      <Suspense fallback={null}>
        <Recommendations productId={params.id} />
      </Suspense>
    </>
  );
}
```

### Decision Framework

```
Is it needed for SEO?
├─ YES → SSR
└─ NO → Continue

Does it work without JavaScript?
├─ YES → SSR (with optional enhancement)
└─ NO → Continue

Is it above the fold?
├─ YES → SSR + hydrate
└─ NO → Client-only or lazy load

Is it user-specific/personalized?
├─ YES → Client-only
└─ NO → SSR
```

---

## Islands Architecture

### What It Is
Pages are mostly static HTML (SSR) with small "islands" of interactivity that hydrate independently.

### Benefits
- Fast initial page load
- Minimal JavaScript
- Independent hydration (no cascading failures)
- Better Core Web Vitals

### Implementation in Next.js

```typescript
// app/products/[id]/page.tsx
export default async function ProductPage({ params }) {
  const product = await getProduct(params.id);
  
  return (
    <div>
      {/* Static island - no JS */}
      <ProductInfo product={product} />
      
      {/* Interactive island - independent hydration */}
      <AddToCartIsland productId={product.id} />
      
      {/* Another interactive island */}
      <ReviewsIsland productId={product.id} />
    </div>
  );
}

// ProductInfo.tsx - Server Component (zero JS)
export function ProductInfo({ product }) {
  return (
    <div>
      <h1>{product.name}</h1>
      <div className="price">${product.price}</div>
      <p>{product.description}</p>
    </div>
  );
}

// AddToCartIsland.tsx - Client Component
'use client';
export function AddToCartIsland({ productId }) {
  const [quantity, setQuantity] = useState(1);
  
  return (
    <form action={addToCart}>
      <QuantitySelector value={quantity} onChange={setQuantity} />
      <button>Add to Cart</button>
    </form>
  );
}
```

### Key Principle
**Default to Server Components, use Client Components only where needed.**

---

## Theme Implementation

### ❌ WRONG: Client-Side Theme Detection

```typescript
// DON'T DO THIS
'use client';
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  
  useEffect(() => {
    const saved = localStorage.getItem('theme');
    setTheme(saved || 'light'); // ❌ Causes hydration mismatch
  }, []);
  
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
```

**Problems:**
- Hydration mismatch (server renders 'light', client renders saved theme)
- Flash of unstyled theme (FOUT)
- Forces entire app to be client-side
- Poor Core Web Vitals

### ✅ CORRECT: Server-Side Theme Detection

#### Step 1: Middleware (Edge)

```typescript
// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  
  // Read theme from cookie
  const theme = request.cookies.get('theme')?.value || 'light';
  
  // Validate
  const validThemes = ['light', 'dark', 'luxury'];
  const selectedTheme = validThemes.includes(theme) ? theme : 'light';
  
  // Pass to server components via header
  response.headers.set('x-theme', selectedTheme);
  
  return response;
}
```

#### Step 2: Layout (Server Component)

```typescript
// app/layout.tsx
import { headers } from 'next/headers';

export default function RootLayout({ children }) {
  const theme = headers().get('x-theme') || 'light';
  
  return (
    <html lang="en" data-theme={theme}>
      <body>
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}
```

#### Step 3: CSS Variables

```css
/* styles/globals.css */
[data-theme="light"] {
  --color-bg: #ffffff;
  --color-text: #000000;
  --color-primary: #3b82f6;
}

[data-theme="dark"] {
  --color-bg: #0a0a0a;
  --color-text: #ffffff;
  --color-primary: #60a5fa;
}

[data-theme="luxury"] {
  --color-bg: #1a1a2e;
  --color-text: #eee;
  --color-primary: #ffd700;
}

body {
  background-color: var(--color-bg);
  color: var(--color-text);
  transition: background-color 0.2s, color 0.2s;
}
```

#### Step 4: Theme Toggle (Client Component)

```typescript
// components/theme-toggle.tsx
'use client';
import { useTransition } from 'react';
import { setThemeCookie } from './actions';

export function ThemeToggle() {
  const [isPending, startTransition] = useTransition();
  
  const changeTheme = (newTheme: 'light' | 'dark' | 'luxury') => {
    // Optimistic update
    document.documentElement.setAttribute('data-theme', newTheme);
    
    // Persist to server
    startTransition(async () => {
      await setThemeCookie(newTheme);
    });
  };

  return (
    <div className="flex gap-2">
      <button onClick={() => changeTheme('light')} disabled={isPending}>
        ☀️
      </button>
      <button onClick={() => changeTheme('dark')} disabled={isPending}>
        🌙
      </button>
      <button onClick={() => changeTheme('luxury')} disabled={isPending}>
        ✨
      </button>
    </div>
  );
}
```

#### Step 5: Server Action

```typescript
// components/actions.ts
'use server';
import { cookies } from 'next/headers';

export async function setThemeCookie(theme: 'light' | 'dark' | 'luxury') {
  cookies().set('theme', theme, {
    maxAge: 60 * 60 * 24 * 365, // 1 year
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
  });
}
```

### Benefits
- ✅ No hydration mismatch
- ✅ No flash of unstyled theme
- ✅ Works without JavaScript
- ✅ SEO-friendly
- ✅ Fast performance

---

## Backend-for-Frontend (BFF) Pattern

### When to Use BFF

**Use BFF when:**
- Different clients have very different data needs
- You need client-specific optimizations
- Mobile needs minimal payloads
- Partners need different data access

**Don't use BFF when:**
- All clients need the same data
- Overhead not worth the complexity
- Small team without resources

### Architecture

```typescript
// Web BFF - Rich data for desktop
export async function GET(request, { params }) {
  const [product, inventory, reviews, recommendations] = await Promise.all([
    productService.getById(params.id),
    inventoryService.get(params.id),
    reviewService.getReviews(params.id),
    recommendationService.get(params.id)
  ]);
  
  return Response.json({
    product: {
      ...product,
      images: product.images, // All high-res images
      seo: generateSchema(product)
    },
    reviews: reviews.items, // All reviews
    recommendations: recommendations.slice(0, 6)
  });
}

// Mobile BFF - Minimal data
export async function GET(request, { params }) {
  const [product, inventory] = await Promise.all([
    productService.getById(params.id),
    inventoryService.get(params.id)
  ]);
  
  return Response.json({
    id: product.id,
    name: product.name,
    price: product.price,
    image: product.images[0]?.thumbnailUrl, // Single thumbnail
    inStock: inventory.quantity > 0
  });
}
```

---

## Cart Interaction Patterns

### Pattern 1: Dedicated Cart Page (Recommended)

**Benefits:**
- Works without JavaScript
- No hydration issues
- Better mobile UX
- Simpler code
- SEO-friendly

**Implementation:**

```typescript
// app/cart/page.tsx (Server Component)
import { getCart } from '@/services/cart';
import { removeItem, updateQuantity } from './actions';

export default async function CartPage() {
  const cart = await getCart();
  
  return (
    <div>
      <h1>Your Cart</h1>
      {cart.items.map(item => (
        <div key={item.id}>
          <h3>{item.name}</h3>
          <p>${item.price}</p>
          
          {/* Works without JS */}
          <form action={updateQuantity}>
            <input type="hidden" name="itemId" value={item.id} />
            <input type="number" name="quantity" defaultValue={item.quantity} />
            <button>Update</button>
          </form>
          
          <form action={removeItem}>
            <input type="hidden" name="itemId" value={item.id} />
            <button>Remove</button>
          </form>
        </div>
      ))}
    </div>
  );
}
```

### Pattern 2: Slide-out Drawer

**Benefits:**
- Faster perceived UX (no navigation)
- Modern feel

**Trade-offs:**
- Requires full hydration (~80KB JS)
- Doesn't work without JavaScript
- Awkward on mobile

**When to use:** Desktop-heavy traffic, fast networks

### Recommendation
Start with **dedicated page** + progressive enhancement. Add drawer later if metrics show it helps.

---

## Critical Recommendations Summary

### 1. Architecture
- ✅ Use API-First with BFF pattern
- ✅ Start monolithic, structure for future extraction
- ✅ Domain-Driven Design for bounded contexts
- ✅ Event-driven communication between domains

### 2. SSR/CSR Strategy
- ✅ Default to Server Components
- ✅ Use Islands architecture
- ✅ Client components only for interactivity
- ✅ 80% SSR, 20% hydration target

### 3. Theme Implementation
- ✅ Cookie-based theme storage
- ✅ Middleware for theme detection
- ✅ CSS variables for styling
- ✅ Server-side rendering
- ❌ NO localStorage for theme
- ❌ NO client-side theme provider wrapping entire app

### 4. Performance Targets
- ✅ First Contentful Paint < 1.5s
- ✅ Time to Interactive < 3s
- ✅ Cumulative Layout Shift < 0.1
- ✅ Lighthouse Score > 90 on mobile

### 5. Tooling
- ✅ Next.js 14+ with App Router
- ✅ Headless CMS (Sanity or Contentful)
- ✅ Incremental Static Regeneration (ISR)
- ✅ On-demand revalidation via webhooks
- ❌ Avoid Zustand for themes (use for cart UI state)

### 6. Migration to Microfrontends
- ✅ API-first from day one
- ✅ Clear bounded contexts
- ✅ Separate data stores per domain
- ✅ Module Federation consideration
- ✅ Independent deployment capability

### 7. Critical Don'ts
- ❌ NO localStorage for SSR-critical data
- ❌ NO 'use client' at layout level
- ❌ NO full-tree hydration
- ❌ NO theme flash (FOUT)
- ❌ NO prop drilling (use context wisely)
- ❌ NO premature microfrontends

---

## File Structure Reference

```
project/
├── middleware.ts                 # Theme detection, auth, routing
├── app/
│   ├── layout.tsx               # Root layout (Server Component)
│   ├── page.tsx                 # Home page
│   ├── products/
│   │   └── [id]/
│   │       └── page.tsx         # Product detail (SSR)
│   ├── cart/
│   │   ├── page.tsx             # Cart page (Server Component)
│   │   └── actions.ts           # Server Actions
│   └── api/
│       ├── bff/                 # Web BFF endpoints
│       │   └── products/
│       └── theme/
│           └── route.ts         # Theme API
├── components/
│   ├── header.tsx               # Server Component
│   ├── theme-toggle.tsx         # Client Component
│   └── actions.ts               # Server Actions
├── services/                    # Domain services (internal APIs)
│   ├── products/
│   │   └── api.ts
│   ├── inventory/
│   │   └── api.ts
│   └── cart/
│       └── api.ts
└── styles/
    └── globals.css              # Theme CSS variables
```

---

## Next Steps

1. **Set up middleware** for theme detection
2. **Implement CSS variables** for theming
3. **Structure domain services** with clear boundaries
4. **Create BFF layer** for web/mobile optimization
5. **Optimize SSR/CSR split** using islands architecture
6. **Implement cart** as dedicated page first
7. **Add progressive enhancements** where beneficial
8. **Monitor Core Web Vitals** and iterate

---

## Additional Resources

- Next.js Server Components: https://nextjs.org/docs/app/building-your-application/rendering/server-components
- Islands Architecture: https://jasonformat.com/islands-architecture/
- BFF Pattern: https://samnewman.io/patterns/architectural/bff/
- Domain-Driven Design: https://martinfowler.com/bliki/DomainDrivenDesign.html
