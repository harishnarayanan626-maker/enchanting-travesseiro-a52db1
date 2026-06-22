import { Link, createFileRoute } from '@tanstack/react-router'
import { ArrowRight, MessageCircle, Star } from 'lucide-react'
import { motion } from 'framer-motion'
import { categories, products } from '@/data/products'
import { Newsletter, ProductCard, Reveal, SectionHeading } from '@/components/storefront'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  const newArrivals = products.filter((product) => product.isNew).slice(0, 3)
  const bestSellers = products.filter((product) => product.isBestSeller).slice(0, 3)

  return (
    <>
      <section className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:px-8">
        <div className="flex flex-col justify-center py-10">
          <motion.p className="text-xs uppercase tracking-[0.32em] text-neutral-500" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
            Tailored pant studio
          </motion.p>
          <motion.h1 className="mt-5 font-display text-5xl leading-[0.95] sm:text-7xl lg:text-8xl" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}>
            Quiet luxury below the waist.
          </motion.h1>
          <motion.p className="mt-6 max-w-xl text-base leading-7 text-neutral-600 sm:text-lg" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }}>
            Premium trousers, chinos, cargos, and relaxed linen pants selected for sharp fits, soft fabrics, and effortless WhatsApp ordering.
          </motion.p>
          <motion.div className="mt-8 flex flex-col gap-3 sm:flex-row" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.24 }}>
            <Link to="/shop" className="btn-primary">
              Shop collection <ArrowRight size={17} />
            </Link>
            <a href="https://wa.me/91XXXXXXXXXX?text=Hello%2C%20I%20need%20help%20choosing%20pants." target="_blank" rel="noreferrer" className="btn-secondary">
              <MessageCircle size={17} /> Ask stylist
            </a>
          </motion.div>
        </div>
        <div className="grid min-h-[520px] grid-cols-[0.8fr_1fr] gap-4">
          <motion.img src={products[0].images[0]} alt={products[0].name} className="h-full rounded-[2rem] object-cover pt-20" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} />
          <div className="grid gap-4">
            <motion.img src={products[1].images[0]} alt={products[1].name} className="h-full rounded-[2rem] object-cover" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.7 }} />
            <motion.div className="rounded-[2rem] bg-neutral-950 p-6 text-white" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }}>
              <p className="text-4xl font-display">34</p>
              <p className="mt-2 text-sm text-neutral-300">fit checks before every product is listed.</p>
            </motion.div>
          </div>
        </div>
      </section>

      <Reveal className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Fresh cuts" title="New Arrivals" />
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {newArrivals.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </Reveal>

      <Reveal className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Most ordered" title="Best Sellers" />
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {bestSellers.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </Reveal>

      <Reveal className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Shop by mood" title="Featured Categories" />
          <div className="grid gap-4 md:grid-cols-5">
            {categories.map((category, index) => (
              <Link key={category} to="/shop" search={{ category }} className={`group overflow-hidden rounded-2xl bg-neutral-950 text-white ${index === 0 ? 'md:col-span-2' : ''}`}>
                <div className="flex min-h-48 items-end bg-[linear-gradient(180deg,rgba(24,24,23,0.08),rgba(24,24,23,0.78))] p-5 transition group-hover:bg-neutral-900">
                  <div>
                    <p className="font-display text-3xl">{category}</p>
                    <p className="mt-2 text-sm text-neutral-300">Explore pants</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal className="mx-auto grid max-w-7xl gap-5 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        {['Ayaan Mehta', 'Rhea Kapoor', 'Dev Arora'].map((name, index) => (
          <article key={name} className="rounded-2xl border border-neutral-200 bg-white p-6">
            <div className="flex gap-1 text-[#b38b59]">{Array.from({ length: 5 }).map((_, star) => <Star key={star} size={16} fill="currentColor" />)}</div>
            <p className="mt-5 text-lg leading-7">{['The linen pants feel light but still polished enough for dinner.', 'WhatsApp ordering was quick. They helped me pick the right size.', 'The pleated trouser sits better than anything I bought online this year.'][index]}</p>
            <p className="mt-5 text-sm uppercase tracking-[0.18em] text-neutral-500">{name}</p>
          </article>
        ))}
      </Reveal>

      <Reveal className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Seen on the feed" title="Instagram Edit" />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {products.slice(0, 4).map((product) => (
            <img key={product.id} src={product.images[1]} alt={product.name} loading="lazy" className="aspect-square rounded-2xl object-cover" />
          ))}
        </div>
      </Reveal>

      <Reveal className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-xs uppercase tracking-[0.26em] text-neutral-500">FAQ</p>
        {['How do I place an order?', 'Can I confirm size before buying?', 'Is there online payment?'].map((question, index) => (
          <details key={question} className="border-b border-neutral-200 py-5">
            <summary className="cursor-pointer font-medium">{question}</summary>
            <p className="mt-3 text-neutral-600">{['Tap Buy on WhatsApp and send the pre-filled order message to the shop.', 'Yes. Message support with your waist size and preferred fit before ordering.', 'This storefront is payment-gateway free. The shop confirms availability and payment details on WhatsApp.'][index]}</p>
          </details>
        ))}
      </Reveal>

      <Newsletter />
    </>
  )
}
