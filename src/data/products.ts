export type Size = 'S' | 'M' | 'L' | 'XL' | 'XXL'
export type Fit = 'Slim' | 'Straight' | 'Relaxed' | 'Tapered'

export interface Product {
  id: number
  slug: string
  name: string
  category: string
  fit: Fit
  colors: string[]
  sizes: Size[]
  price: number
  popularity: number
  isNew: boolean
  isBestSeller: boolean
  description: string
  shortDescription: string
  images: string[]
}

export const whatsappNumber = '91XXXXXXXXXX'

export const products: Product[] = [
  {
    id: 1,
    slug: 'milano-pleated-trouser',
    name: 'Milano Pleated Trouser',
    category: 'Formal',
    fit: 'Straight',
    colors: ['Ivory', 'Black'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    price: 3490,
    popularity: 96,
    isNew: true,
    isBestSeller: true,
    description:
      'A double-pleated trouser cut from a fluid twill blend with a clean waistband, sharp crease, and enough structure for long workdays or evening plans.',
    shortDescription: 'Fluid twill, double pleats, precise everyday tailoring.',
    images: [
      'https://images.unsplash.com/photo-1506629905607-d9b1b2e3d4b1?auto=format&fit=crop&w=1200&q=82',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=82',
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1200&q=82',
    ],
  },
  {
    id: 2,
    slug: 'atelier-cargo-pant',
    name: 'Atelier Cargo Pant',
    category: 'Cargo',
    fit: 'Relaxed',
    colors: ['Olive', 'Stone'],
    sizes: ['M', 'L', 'XL', 'XXL'],
    price: 2990,
    popularity: 91,
    isNew: true,
    isBestSeller: false,
    description:
      'A refined cargo with low-profile pockets, matte hardware, and a relaxed leg that keeps utility details understated.',
    shortDescription: 'Low-profile utility pockets with a relaxed premium fall.',
    images: [
      'https://images.unsplash.com/photo-1516826957135-700dedea698c?auto=format&fit=crop&w=1200&q=82',
      'https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1200&q=82',
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=82',
    ],
  },
  {
    id: 3,
    slug: 'tokyo-tapered-chino',
    name: 'Tokyo Tapered Chino',
    category: 'Chinos',
    fit: 'Tapered',
    colors: ['Khaki', 'Navy', 'Black'],
    sizes: ['S', 'M', 'L', 'XL'],
    price: 2490,
    popularity: 88,
    isNew: false,
    isBestSeller: true,
    description:
      'Crisp cotton chinos with a tapered profile, soft stretch, and a clean ankle break for sneakers or loafers.',
    shortDescription: 'Crisp stretch cotton with a clean tapered profile.',
    images: [
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=1200&q=82',
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=82',
      'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&w=1200&q=82',
    ],
  },
  {
    id: 4,
    slug: 'nomad-linen-blend-pant',
    name: 'Nomad Linen Blend Pant',
    category: 'Linen',
    fit: 'Relaxed',
    colors: ['Sand', 'Ivory'],
    sizes: ['S', 'M', 'L', 'XL'],
    price: 2790,
    popularity: 84,
    isNew: true,
    isBestSeller: false,
    description:
      'A breathable linen blend pant with a soft drawcord interior, extended tab closure, and an easy summer drape.',
    shortDescription: 'Breathable linen blend with a soft resort-ready drape.',
    images: [
      'https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=1200&q=82',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=82',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=82',
    ],
  },
  {
    id: 5,
    slug: 'noir-slim-dress-pant',
    name: 'Noir Slim Dress Pant',
    category: 'Formal',
    fit: 'Slim',
    colors: ['Black', 'Charcoal'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    price: 3290,
    popularity: 94,
    isNew: false,
    isBestSeller: true,
    description:
      'A narrow dress pant with a smooth waistband, minimal seams, and crease retention for repeat formal wear.',
    shortDescription: 'Sharp slim tailoring with crease-retention fabric.',
    images: [
      'https://images.unsplash.com/photo-1507680434567-5739c80be1ac?auto=format&fit=crop&w=1200&q=82',
      'https://images.unsplash.com/photo-1506629905607-d9b1b2e3d4b1?auto=format&fit=crop&w=1200&q=82',
      'https://images.unsplash.com/photo-1495385794356-15371f348c31?auto=format&fit=crop&w=1200&q=82',
    ],
  },
  {
    id: 6,
    slug: 'weekend-denim-trouser',
    name: 'Weekend Denim Trouser',
    category: 'Denim',
    fit: 'Straight',
    colors: ['Indigo', 'Washed Black'],
    sizes: ['M', 'L', 'XL'],
    price: 2690,
    popularity: 81,
    isNew: false,
    isBestSeller: false,
    description:
      'A trouser-shaped denim pant with a softened handfeel, straight leg, and refined pocketing for off-duty dressing.',
    shortDescription: 'Soft denim shaped like a trouser for relaxed days.',
    images: [
      'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=1200&q=82',
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=1200&q=82',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=82',
    ],
  },
]

export const categories = ['Formal', 'Cargo', 'Chinos', 'Linen', 'Denim']
export const sizes: Size[] = ['S', 'M', 'L', 'XL', 'XXL']
export const fits: Fit[] = ['Slim', 'Straight', 'Relaxed', 'Tapered']

export function formatPrice(price: number) {
  return `₹${price.toLocaleString('en-IN')}`
}

export function productPath(product: Product) {
  return `/products/${product.id}`
}

export function getWhatsAppOrderUrl(product: Product, size: Size, quantity: number) {
  const message = `Hello, I would like to order:\n\nProduct: ${product.name}\nSize: ${size}\nQuantity: ${quantity}\nPrice: ₹${product.price}\n\nPlease confirm availability.`
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
}

export default products
