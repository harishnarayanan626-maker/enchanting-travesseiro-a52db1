import { createFileRoute } from '@tanstack/react-router'
import { Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { Reveal } from '@/components/storefront'
import { whatsappNumber } from '@/data/products'

export const Route = createFileRoute('/contact/')({
  component: ContactPage,
})

function ContactPage() {
  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
      <Reveal>
        <p className="text-xs uppercase tracking-[0.3em] text-neutral-500">Contact</p>
        <h1 className="mt-4 font-display text-5xl sm:text-7xl">Fit advice before you order.</h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-neutral-600">
          Ask about size, color availability, delivery, or bulk styling. WhatsApp is the fastest way to confirm orders.
        </p>
        <div className="mt-10 grid gap-4 text-neutral-700">
          <span className="inline-flex items-center gap-3"><MapPin size={18} /> 42 Fashion Walk, Mumbai, Maharashtra</span>
          <span className="inline-flex items-center gap-3"><Phone size={18} /> +91 XXXXX XXXXX</span>
          <span className="inline-flex items-center gap-3"><Mail size={18} /> studio@panthera.example</span>
          <span className="inline-flex items-center gap-3"><Instagram size={18} /> @pantherapants</span>
        </div>
        <a href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hello, I need support with a pant order.')}`} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#1f7a4d] px-6 py-4 text-sm uppercase tracking-[0.16em] text-white transition hover:bg-[#17633e]">
          <MessageCircle size={18} /> WhatsApp support
        </a>
      </Reveal>

      <Reveal>
        <form className="rounded-[2rem] border border-neutral-200 bg-white p-6 sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="text-sm">
              Name
              <input className="mt-2 h-12 w-full rounded-full border border-neutral-200 px-4 outline-none focus:border-neutral-950" placeholder="Your name" />
            </label>
            <label className="text-sm">
              Phone
              <input className="mt-2 h-12 w-full rounded-full border border-neutral-200 px-4 outline-none focus:border-neutral-950" placeholder="+91" />
            </label>
          </div>
          <label className="mt-5 block text-sm">
            Email
            <input type="email" className="mt-2 h-12 w-full rounded-full border border-neutral-200 px-4 outline-none focus:border-neutral-950" placeholder="you@example.com" />
          </label>
          <label className="mt-5 block text-sm">
            Message
            <textarea className="mt-2 min-h-36 w-full rounded-3xl border border-neutral-200 p-4 outline-none focus:border-neutral-950" placeholder="Tell us what you need" />
          </label>
          <button className="mt-6 w-full rounded-full bg-neutral-950 px-6 py-4 text-sm uppercase tracking-[0.18em] text-white transition hover:bg-neutral-800">
            Send message
          </button>
        </form>
      </Reveal>
    </div>
  )
}
