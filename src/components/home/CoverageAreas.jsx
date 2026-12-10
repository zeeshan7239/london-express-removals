import Link from 'next/link';
import { MapPin, ArrowRight } from 'lucide-react';

// Real /locations/<slug> pages only.
const popular = [
  { slug: 'camden', name: 'Camden' },
  { slug: 'hackney', name: 'Hackney' },
  { slug: 'islington', name: 'Islington' },
  { slug: 'wandsworth', name: 'Wandsworth' },
  { slug: 'greenwich', name: 'Greenwich' },
  { slug: 'croydon', name: 'Croydon' },
  { slug: 'stratford', name: 'Stratford' },
  { slug: 'hammersmith', name: 'Hammersmith' },
];

export default function CoverageAreas() {
  return (
    <section className="py-14 lg:py-24 bg-ink-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-dark opacity-30" />
      <div className="container-wide relative">
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur text-xs font-semibold uppercase tracking-wider text-ember-400 mb-4">
              <MapPin className="w-3 h-3" /> Areas we cover
            </div>
            <h2 className="heading-display !text-white text-3xl lg:text-4xl mb-3">
              Removals across London
            </h2>
            <p className="text-ink-300 leading-relaxed mb-5">
              We cover London and the area inside the M25. Moving further? Ask for a{' '}
              <Link href="/custom-quote" className="text-ember-400 hover:underline">custom quote</Link>.
            </p>
            <Link href="/locations" className="btn-primary">
              See all areas <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-4 gap-2 text-sm">
            {popular.map((a) => (
              <Link
                key={a.slug}
                href={`/locations/${a.slug}`}
                className="px-3 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition font-semibold"
              >
                <span className="text-ember-400 mr-1">·</span>{a.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
