import Link from 'next/link';
import NextImage from 'next/image';
import { Phone, MessageCircle, PoundSterling, Clock, Check } from 'lucide-react';
import { siteConfig } from '@/lib/utils/siteConfig';
import HeroBookingForm from './HeroBookingForm';
import HeroBackdrop from './HeroBackdrop';

// Hero background photo 1 (in /public): always visible, the LCP image. Photos 2 and 3
// fade over it later (see HeroBackdrop). Replace the files to change them.
const HERO_VAN_SRC = '/hero-1-van.webp';

const chips = ['House moves', 'Flat moves', 'Office moves', 'Man and van'];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-ink-950 via-ink-900 to-ink-800 text-white">
      <div className="absolute inset-0 bg-grid-dark opacity-30 pointer-events-none" />
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-ember-500/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-ember-500/10 blur-3xl pointer-events-none" />

      {/* Hero background image — fills the whole section; everything else sits on top */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
        <NextImage src={HERO_VAN_SRC} alt="" fill priority quality={70} sizes="100vw"
          className="object-cover object-[35%_center] lg:object-center" />
        {/* Photos 2 and 3: mounted after the page has loaded, never in the first paint */}
        <HeroBackdrop />
        {/* Dark overlay so text and form stay readable; lower the numbers to show more of the image.
            Phones: flat and stronger, because the text spans the full width. */}
        <div className="absolute inset-0 bg-ink-950/80 lg:hidden" />
        <div className="absolute inset-0 hidden lg:block bg-gradient-to-r from-ink-950/95 via-ink-950/75 to-ink-950/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 via-transparent to-transparent" />
      </div>

      <div className="container-wide relative z-10 pt-8 pb-12 lg:pt-16 lg:pb-24">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start lg:items-center">
          {/* Left: who we are, what we do, trust, then the actions */}
          <div className="lg:col-span-6 xl:col-span-7 order-1 min-w-0">
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl xl:text-6xl leading-[1.1] tracking-tight mb-1 sm:mb-4">
              London moves,<br />
              <span className="bg-gradient-to-r from-ember-400 to-ember-500 bg-clip-text text-transparent">done right.</span>
            </h1>
            <p className="mt-3 sm:mt-0 text-base sm:text-lg text-ink-200 leading-relaxed max-w-xl">
              Man and van removals across London. See your price online and book your slot.
            </p>

            <ul className="mt-4 flex flex-wrap gap-2" aria-label="What we move">
              {chips.map((c) => (
                <li key={c} className="px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs sm:text-sm font-semibold text-ink-100">
                  {c}
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-col gap-2.5 max-w-md">
              <a href="#quote-form" className="btn-primary w-full !py-3.5 text-base">
                Get instant quote
              </a>
              <div className="grid grid-cols-2 gap-2.5">
                <a href={`tel:${siteConfig.phoneRaw}`}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full border border-white/30 bg-white/10 text-white text-sm font-semibold hover:bg-white/20 transition">
                  <Phone className="w-4 h-4 text-ember-400" /> Call
                </a>
                <a href={siteConfig.whatsapp} target="_blank" rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full border border-white/30 bg-white/10 text-white text-sm font-semibold hover:bg-white/20 transition">
                  <MessageCircle className="w-4 h-4 text-emerald-400" /> WhatsApp
                </a>
              </div>
            </div>

            <ul className="mt-5 flex flex-col lg:flex-row lg:flex-wrap gap-x-6 gap-y-1.5 text-sm text-ink-100">
              <li className="flex items-center gap-2"><PoundSterling className="w-4 h-4 text-ember-400 shrink-0" /> From £130 for the first 2 hours</li>
              <li className="flex items-center gap-2"><Clock className="w-4 h-4 text-ember-400 shrink-0" /> Same-day moves when we have space</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400 shrink-0" /> Hourly pricing, no hidden fees</li>
            </ul>
          </div>

          {/* Right / below on mobile: the quote form */}
          <div className="lg:col-span-6 xl:col-span-5 order-2 relative min-w-0">
            <div className="absolute -top-6 -left-6 w-full h-full bg-ember-500/20 rounded-3xl blur-2xl pointer-events-none" />
            <HeroBookingForm />
          </div>
        </div>
      </div>
    </section>
  );
}
