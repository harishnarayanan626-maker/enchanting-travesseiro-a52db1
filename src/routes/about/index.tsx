import { createFileRoute } from '@tanstack/react-router'
import { CheckCircle2, Scissors, Sparkles, type LucideIcon } from 'lucide-react'
import { Newsletter, Reveal } from '@/components/storefront'
import { products } from '@/data/products'

export const Route = createFileRoute('/about/')({
  component: AboutPage,
})

function AboutPage() {
  return (
    <>
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.3em] text-neutral-500">Our story</p>
          <h1 className="mt-4 font-display text-5xl leading-none sm:text-7xl">Pants made with restraint.</h1>
          <p className="mt-6 text-lg leading-8 text-neutral-600">
            Panthera was created for customers who want fewer, better pants: formal trousers that hold shape, chinos that move well, cargos that look refined, and linen pieces that feel easy without looking casual.
          </p>
        </Reveal>
        <img src={products[4].images[0]} alt="Tailored black pant" className="max-h-[680px] w-full rounded-[2rem] object-cover" />
      </section>

      <Reveal className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {([
            ['Fabric first', 'Every product is selected for drape, recovery, and year-round comfort.', Scissors],
            ['Quality assurance', 'Waistbands, seams, buttons, pockets, and crease lines are checked before dispatch.', CheckCircle2],
            ['Quiet styling', 'Neutral palettes, clean details, and fits that work across formal and casual wardrobes.', Sparkles],
          ] satisfies Array<[string, string, LucideIcon]>).map(([title, copy, Icon]) => (
            <article key={title} className="rounded-2xl border border-neutral-200 bg-white p-6">
              <Icon className="text-[#8f6a3e]" size={24} />
              <h2 className="mt-6 font-display text-3xl">{title}</h2>
              <p className="mt-3 leading-7 text-neutral-600">{copy}</p>
            </article>
          ))}
        </div>
      </Reveal>

      <Reveal className="mx-auto max-w-5xl px-4 py-12 text-center sm:px-6 lg:px-8">
        <p className="text-xs uppercase tracking-[0.3em] text-neutral-500">Why choose us</p>
        <h2 className="mt-4 font-display text-4xl sm:text-6xl">Fast WhatsApp ordering, real product guidance, and premium essentials without checkout friction.</h2>
      </Reveal>
      <Newsletter />
    </>
  )
}
