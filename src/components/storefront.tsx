import { Link, useRouterState } from '@tanstack/react-router'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Heart,
  Instagram,
  Mail,
  Menu,
  MessageCircle,
  Minus,
  Plus,
  Search,
  X,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import {
  type Product,
  type Size,
  formatPrice,
  getWhatsAppOrderUrl,
  products,
  sizes,
  whatsappNumber,
} from '@/data/products'

export function Layout({ children }: { children: React.ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname })

  return (
    <div className="min-h-screen bg-stone-50 text-neutral-950">
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.main
          key={pathname}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.main>
      </AnimatePresence>
      <FloatingWhatsApp />
      <Footer />
    </div>
  )
}

export function Navbar() {
  const [open, setOpen] = useState(false)
  const links = [
    ['Home', '/'],
    ['Shop', '/shop'],
    ['About', '/about'],
    ['Contact', '/contact'],
  ] as const

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200/70 bg-stone-50/88 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="font-display text-xl tracking-[0.2em]">
          PANTHERA
        </Link>
        <div className="hidden items-center gap-8 md:flex">
          {links.map(([label, to]) => (
            <Link
              key={to}
              to={to}
              className="text-sm uppercase tracking-[0.18em] text-neutral-600 transition hover:text-neutral-950"
              activeProps={{ className: 'text-neutral-950' }}
            >
              {label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Link to="/shop" className="icon-button" aria-label="Search products">
            <Search size={18} />
          </Link>
          <button className="icon-button md:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
            <Menu size={19} />
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-50 bg-stone-50 px-5 py-5 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-xl tracking-[0.2em]">PANTHERA</span>
              <button className="icon-button" onClick={() => setOpen(false)} aria-label="Close menu">
                <X size={19} />
              </button>
            </div>
            <div className="mt-14 grid gap-5">
              {links.map(([label, to]) => (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setOpen(false)}
                  className="border-b border-neutral-200 pb-4 font-display text-4xl"
                >
                  {label}
                </Link>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}

export function Reveal({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.section
      className={className}
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.section>
  )
}

export function ProductCard({ product }: { product: Product }) {
  const [wishlisted, setWishlisted] = useState(false)
  const selectedSize = product.sizes[0]

  return (
    <motion.article className="group" whileHover={{ y: -6 }} transition={{ duration: 0.25 }}>
      <div className="relative overflow-hidden rounded-2xl bg-neutral-100">
        <Link to="/products/$productId" params={{ productId: String(product.id) }}>
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105"
          />
        </Link>
        <button
          className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-stone-50/90 text-neutral-950 backdrop-blur transition hover:bg-white"
          onClick={() => setWishlisted((value) => !value)}
          aria-label="Toggle wishlist"
        >
          <Heart size={17} fill={wishlisted ? 'currentColor' : 'none'} />
        </button>
        <Link
          to="/products/$productId"
          params={{ productId: String(product.id) }}
          className="absolute inset-x-3 bottom-3 rounded-full bg-stone-50 px-4 py-3 text-center text-xs uppercase tracking-[0.18em] text-neutral-950 opacity-0 shadow-xl transition group-hover:opacity-100"
        >
          Quick View
        </Link>
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <Link to="/products/$productId" params={{ productId: String(product.id) }} className="font-medium">
            {product.name}
          </Link>
          <p className="mt-1 text-sm text-neutral-500">{product.fit} fit · {product.category}</p>
          <p className="mt-2 text-xs uppercase tracking-[0.14em] text-neutral-500">{product.sizes.join(' / ')}</p>
        </div>
        <div className="text-right font-medium">{formatPrice(product.price)}</div>
      </div>
      <a href={getWhatsAppOrderUrl(product, selectedSize, 1)} target="_blank" rel="noreferrer" className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-neutral-300 px-4 py-3 text-sm transition hover:border-neutral-950 hover:bg-neutral-950 hover:text-white">
        <MessageCircle size={16} /> Buy on WhatsApp
      </a>
    </motion.article>
  )
}

export function SizeSelector({ value, onChange, available = sizes }: { value: Size; onChange: (size: Size) => void; available?: Size[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {sizes.map((size) => {
        const disabled = !available.includes(size)
        return (
          <button
            key={size}
            disabled={disabled}
            onClick={() => onChange(size)}
            className={`h-11 min-w-12 rounded-full border px-4 text-sm transition ${
              value === size ? 'border-neutral-950 bg-neutral-950 text-white' : 'border-neutral-300 bg-white text-neutral-800'
            } ${disabled ? 'cursor-not-allowed opacity-35' : 'hover:border-neutral-950'}`}
          >
            {size}
          </button>
        )
      })}
    </div>
  )
}

export function QuantitySelector({ value, onChange }: { value: number; onChange: (value: number) => void }) {
  return (
    <div className="inline-flex items-center rounded-full border border-neutral-300 bg-white">
      <button className="grid h-11 w-11 place-items-center" onClick={() => onChange(Math.max(1, value - 1))} aria-label="Decrease quantity">
        <Minus size={15} />
      </button>
      <span className="min-w-10 text-center text-sm">{value}</span>
      <button className="grid h-11 w-11 place-items-center" onClick={() => onChange(value + 1)} aria-label="Increase quantity">
        <Plus size={15} />
      </button>
    </div>
  )
}

export function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <p className="text-xs uppercase tracking-[0.26em] text-neutral-500">{eyebrow}</p>
        <h2 className="mt-2 font-display text-3xl sm:text-5xl">{title}</h2>
      </div>
      <Link to="/shop" className="text-sm uppercase tracking-[0.18em] underline underline-offset-8">
        View all
      </Link>
    </div>
  )
}

export function Newsletter() {
  return (
    <Reveal className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-8 rounded-[2rem] bg-neutral-950 p-7 text-white sm:p-10 lg:grid-cols-[1fr_0.8fr] lg:items-center">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-neutral-400">Private List</p>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl">Early access to fresh drops.</h2>
        </div>
        <form className="flex flex-col gap-3 sm:flex-row">
          <label className="sr-only" htmlFor="newsletter-email">Email</label>
          <input id="newsletter-email" type="email" placeholder="Email address" className="min-h-12 flex-1 rounded-full border border-white/20 bg-white/10 px-5 text-white outline-none placeholder:text-neutral-400 focus:border-white" />
          <button className="rounded-full bg-white px-6 py-3 text-sm uppercase tracking-[0.18em] text-neutral-950 transition hover:bg-stone-200">
            Join
          </button>
        </form>
      </div>
    </Reveal>
  )
}

export function FloatingWhatsApp() {
  return (
    <a
      href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hello, I need help choosing pants.')}`}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-30 grid h-14 w-14 place-items-center rounded-full bg-[#1f7a4d] text-white shadow-2xl transition hover:-translate-y-1"
      aria-label="WhatsApp support"
    >
      <MessageCircle size={24} />
    </a>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <div className="font-display text-2xl tracking-[0.2em]">PANTHERA</div>
          <p className="mt-4 max-w-sm text-sm leading-6 text-neutral-500">
            Premium pants tailored for Indian wardrobes, workdays, travel, and refined everyday dressing.
          </p>
        </div>
        <div className="grid gap-3 text-sm text-neutral-600">
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div className="grid content-start gap-3 text-sm text-neutral-600">
          <span className="inline-flex items-center gap-2"><Mail size={15} /> studio@panthera.example</span>
          <span>+91 XXXXX XXXXX</span>
          <span className="inline-flex items-center gap-2"><Instagram size={15} /> @pantherapants</span>
        </div>
      </div>
    </footer>
  )
}

export function useRelatedProducts(product: Product) {
  return useMemo(
    () => products.filter((item) => item.id !== product.id && (item.category === product.category || item.fit === product.fit)).slice(0, 3),
    [product],
  )
}
