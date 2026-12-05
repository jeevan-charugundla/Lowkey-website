# LOWKEY Storefront

A modern, responsive healthcare, beauty and wellness storefront frontend built with Next.js App Router, TypeScript and Tailwind CSS.

## Getting started

Requirements: Node.js 20.9+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Included in this frontend

- Responsive homepage and mobile navigation
- LOWKEY logo and burgundy / ivory visual identity
- Category navigation and product filtering
- Search across the sample product catalogue
- Product detail drawer
- Add-to-cart, quantity controls and subtotal calculation
- Wishlist interactions
- Newsletter form interaction (demo only)
- Responsive footer and editorial brand section

## Important demo notes

- Product listings, prices, ratings, descriptions and imagery are sample content. Replace them with verified product data before publishing.
- Product imagery currently uses remote Unsplash image URLs. For production, download licensed assets and serve them locally or configure an approved image CDN.
- Cart, wishlist and newsletter state are held in client memory and reset on refresh. Connect persistent storage / Supabase in a later phase.
- Checkout is intentionally a placeholder. No payment processing or order submission is implemented.
- Healthcare / wellness descriptions are not medical advice. Verify labels, ingredients, claims and applicable compliance requirements before launch.

## Main files

- `src/app/page.tsx` — storefront and client-side interactions
- `src/app/globals.css` — responsive styling and brand tokens
- `src/data/products.ts` — sample product catalogue
- `public/images/lowkey-logo.jpg` — cropped copy of the supplied LOWKEY logo
