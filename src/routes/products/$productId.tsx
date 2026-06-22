import { Link, createFileRoute } from '@tanstack/react-router'
import { ArrowLeft, MessageCircle, Ruler, ShieldCheck, Truck } from 'lucide-react'
import { useState } from 'react'
import { ProductCard, QuantitySelector, Reveal, SizeSelector, useRelatedProducts } from '@/components/storefront'
import products, { formatPrice, getWhatsAppOrderUrl, type Size } from '@/data/products'

export const Route = createFileRoute('/products/$productId')({
  component: ProductDetailsPage,
  loader: async ({ params }) => {
    const product = products.find((item) => item.id === Number(params.productId))
    if (!product) throw new Error('Product not found')
    return product
  },
})

function ProductDetailsPage() {
  const product = Route.useLoaderData()
  const [activeImage, setActiveImage] = useState(product.images[0])
  const [size, setSize] = useState<Size>(product.sizes[0])
  const [quantity, setQuantity] = useState(1)
  const related = useRelatedProducts(product)

  return (
    <>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:px-8">
        <div>
          <Link to="/shop" className="mb-5 inline-flex items-center gap-2 text-sm text-neutral-500 transition hover:text-neutral-950">
            <ArrowLeft size={16} /> Back to shop
          </Link>
          <div className="grid gap-4 sm:grid-cols-[86px_1fr]">
            <div className="order-2 flex gap-3 sm:order-1 sm:flex-col">
              {product.images.map((image) => (
                <button key={image} onClick={() => setActiveImage(image)} className={`overflow-hidden rounded-xl border ${activeImage === image ? 'border-neutral-950' : 'border-transparent'}`}>
                  <img src={image} alt={product.name} className="aspect-square w-20 object-cover" />
                </button>
              ))}
            </div>
            <div className="order-1 overflow-hidden rounded-[2rem] bg-neutral-100 sm:order-2">
              <img src={activeImage} alt={product.name} className="aspect-[4/5] w-full object-cover transition duration-700 hover:scale-110" />
            </div>
          </div>
        </div>

        <Reveal className="lg:pt-16">
          <p className="text-xs uppercase tracking-[0.26em] text-neutral-500">{product.category} · {product.fit} fit</p>
          <h1 className="mt-3 font-display text-5xl sm:text-6xl">{product.name}</h1>
          <p className="mt-4 text-3xl">{formatPrice(product.price)}</p>
          <p className="mt-6 max-w-xl leading-7 text-neutral-600">{product.description}</p>

          <div className="mt-8">
            <p className="mb-3 text-sm uppercase tracking-[0.18em] text-neutral-500">Select size</p>
            <SizeSelector value={size} onChange={setSize} available={product.sizes} />
          </div>

          <div className="mt-7">
            <p className="mb-3 text-sm uppercase tracking-[0.18em] text-neutral-500">Quantity</p>
            <QuantitySelector value={quantity} onChange={setQuantity} />
          </div>

          <a href={getWhatsAppOrderUrl(product, size, quantity)} target="_blank" rel="noreferrer" className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1f7a4d] px-6 py-4 text-sm uppercase tracking-[0.16em] text-white transition hover:-translate-y-0.5 hover:bg-[#17633e]">
            <MessageCircle size={18} /> Buy on WhatsApp
          </a>

          <div className="mt-8 grid gap-3 text-sm text-neutral-600 sm:grid-cols-3">
            <span className="inline-flex items-center gap-2"><Ruler size={17} /> Size guidance</span>
            <span className="inline-flex items-center gap-2"><ShieldCheck size={17} /> Quality checked</span>
            <span className="inline-flex items-center gap-2"><Truck size={17} /> Local delivery</span>
          </div>
        </Reveal>
      </div>

      <Reveal className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <p className="text-xs uppercase tracking-[0.26em] text-neutral-500">Complete the look</p>
        <h2 className="mt-2 font-display text-4xl">Related products</h2>
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item) => <ProductCard key={item.id} product={item} />)}
        </div>
      </Reveal>
    </>
  )
}
