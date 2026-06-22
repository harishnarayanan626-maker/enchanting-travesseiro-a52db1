# Panthera Pants

A modern, premium minimalist ecommerce website for a pant shop. Customers can browse products, filter the catalog, inspect details, choose size and quantity, and place orders directly through WhatsApp without a payment gateway.

## Tech Stack

- React 19 with TypeScript
- TanStack Start and TanStack Router
- Tailwind CSS 4
- Framer Motion
- Lucide React icons
- Netlify deployment configuration

## Features

- Fashion-brand home page with hero, new arrivals, best sellers, featured categories, reviews, FAQ, Instagram edit, newsletter, and footer
- Shop page with product search, category, size, color, fit, price filters, and sorting
- Product detail pages with responsive image gallery, zoom hover, size selection, quantity selector, related products, and WhatsApp order CTA
- About and contact pages with brand story, quality assurances, support details, and contact form UI
- Sticky navigation, mobile hamburger menu, floating WhatsApp support button, lazy-loaded imagery, and smooth page/scroll animations

## WhatsApp Orders

The shop owner WhatsApp number is configured in `src/data/products.ts` as `91XXXXXXXXXX`. Replace that placeholder with the real number before launch.

Order buttons generate this message format:

```text
Hello, I would like to order:

Product: [Product Name]
Size: [Selected Size]
Quantity: [Selected Quantity]
Price: ₹[Price]

Please confirm availability.
```

## Local Development

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```
