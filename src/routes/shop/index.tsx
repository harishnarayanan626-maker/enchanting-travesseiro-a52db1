import { createFileRoute } from '@tanstack/react-router'
import { Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { ProductCard, Reveal } from '@/components/storefront'
import { categories, fits, products, sizes, type Size } from '@/data/products'

export const Route = createFileRoute('/shop/')({
  validateSearch: (search: Record<string, unknown>) => ({
    category: typeof search.category === 'string' ? search.category : '',
  }),
  component: ShopPage,
})

function ShopPage() {
  const { category } = Route.useSearch()
  const [query, setQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState(category)
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const [selectedFit, setSelectedFit] = useState('')
  const [price, setPrice] = useState('all')
  const [sort, setSort] = useState('latest')
  const colors = Array.from(new Set(products.flatMap((product) => product.colors)))

  const filtered = useMemo(() => {
    let items = products.filter((product) => {
      const matchesQuery = product.name.toLowerCase().includes(query.toLowerCase()) || product.category.toLowerCase().includes(query.toLowerCase())
      const matchesCategory = !selectedCategory || product.category === selectedCategory
      const matchesSize = !selectedSize || product.sizes.includes(selectedSize as Size)
      const matchesColor = !selectedColor || product.colors.includes(selectedColor)
      const matchesFit = !selectedFit || product.fit === selectedFit
      const matchesPrice = price === 'all' || (price === 'under-2800' ? product.price < 2800 : product.price >= 2800)
      return matchesQuery && matchesCategory && matchesSize && matchesColor && matchesFit && matchesPrice
    })

    items = [...items].sort((a, b) => {
      if (sort === 'popular') return b.popularity - a.popularity
      if (sort === 'price-low') return a.price - b.price
      if (sort === 'price-high') return b.price - a.price
      return Number(b.isNew) - Number(a.isNew)
    })
    return items
  }, [query, selectedCategory, selectedSize, selectedColor, selectedFit, price, sort])

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Reveal className="mb-10">
        <p className="text-xs uppercase tracking-[0.3em] text-neutral-500">Collection</p>
        <h1 className="mt-3 font-display text-5xl sm:text-7xl">Shop pants</h1>
      </Reveal>

      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        <aside className="h-fit rounded-2xl border border-neutral-200 bg-white p-5 lg:sticky lg:top-24">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" size={17} />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search pants" className="h-12 w-full rounded-full border border-neutral-200 pl-11 pr-4 outline-none focus:border-neutral-950" />
          </div>
          <FilterSelect label="Category" value={selectedCategory} onChange={setSelectedCategory} options={categories} />
          <FilterSelect label="Size" value={selectedSize} onChange={setSelectedSize} options={sizes} />
          <FilterSelect label="Color" value={selectedColor} onChange={setSelectedColor} options={colors} />
          <FilterSelect label="Fit" value={selectedFit} onChange={setSelectedFit} options={fits} />
          <FilterSelect label="Price" value={price} onChange={setPrice} options={['all', 'under-2800', '2800-plus']} labels={{ all: 'All prices', 'under-2800': 'Under ₹2,800', '2800-plus': '₹2,800+' }} />
        </aside>

        <section>
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <p className="text-sm text-neutral-500">{filtered.length} pieces available</p>
            <select value={sort} onChange={(event) => setSort(event.target.value)} className="h-11 rounded-full border border-neutral-200 bg-white px-4 text-sm outline-none focus:border-neutral-950">
              <option value="latest">Latest</option>
              <option value="popular">Popular</option>
              <option value="price-low">Price Low to High</option>
              <option value="price-high">Price High to Low</option>
            </select>
          </div>
          {filtered.length ? (
            <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((product) => <ProductCard key={product.id} product={product} />)}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-neutral-300 p-12 text-center">
              <h2 className="font-display text-3xl">No matching pants</h2>
              <p className="mt-3 text-neutral-500">Try clearing a filter or searching a broader fit.</p>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

function FilterSelect({ label, value, onChange, options, labels = {} }: { label: string; value: string; onChange: (value: string) => void; options: string[]; labels?: Record<string, string> }) {
  return (
    <label className="mt-5 block text-sm">
      <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-neutral-500">{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)} className="h-11 w-full rounded-full border border-neutral-200 bg-white px-4 outline-none focus:border-neutral-950">
        <option value="">All {label.toLowerCase()}</option>
        {options.map((option) => <option key={option} value={option}>{labels[option] ?? option}</option>)}
      </select>
    </label>
  )
}
