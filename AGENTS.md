# Panthera Pants Project Notes

This is a TanStack Start React storefront for a premium pant shop. The customer journey is catalog browsing plus direct WhatsApp ordering, with no payment gateway or persisted cart.

## Key Directories

- `src/routes/` contains file-based TanStack Router pages: home, shop, about, contact, and product details.
- `src/components/storefront.tsx` contains shared storefront UI such as the layout, navbar, product cards, selectors, newsletter, footer, and WhatsApp support button.
- `src/data/products.ts` is the single source for product catalog data, filter options, price formatting, and WhatsApp order URL generation.
- `src/styles.css` defines Tailwind v4 imports, theme fonts, global interaction styles, button utilities, and motion accessibility fallbacks.

## Conventions

- Keep product information in `src/data/products.ts` unless a future task adds Netlify Database persistence.
- Use the existing `ProductCard`, `Reveal`, `SizeSelector`, and `QuantitySelector` components for consistent product surfaces.
- WhatsApp order links must use `getWhatsAppOrderUrl(product, size, quantity)` so the pre-filled message remains consistent.
- The placeholder shop owner number is `91XXXXXXXXXX`; replace it in `src/data/products.ts` when the real WhatsApp number is known.
- Avoid introducing Stripe or payment checkout code. Orders are confirmed manually through WhatsApp.

## Styling Notes

The visual direction is premium minimalist fashion: off-white backgrounds, off-black text, restrained gold/green accents, rounded cards/buttons, large editorial display type, and subtle Framer Motion transitions.
