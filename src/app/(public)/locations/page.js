import Link from 'next/link';
import { MapPin, ArrowRight } from 'lucide-react';
import PageHeader from '@/components/common/PageHeader';
import CTABanner from '@/components/home/CTABanner';
import { siteConfig } from '@/lib/utils/siteConfig';
import { locations } from '@/lib/data/locations';

export const revalidate = 3600;

const TITLE = 'Removals in London Areas | Man & Van from £130';
const DESCRIPTION =
  'Man and van removals across London from £130 for the first two hours, then hourly. Choose your area to see local details and get an instant quote.';

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/locations' },
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    siteName: siteConfig.name,
    title: TITLE,
    description: DESCRIPTION,
    url: '/locations',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: `${siteConfig.name} van` }],
  },
};

export default function LocationsIndexPage() {
  const sorted = [...locations].sort((a, b) => a.name.localeCompare(b.name));
  return (
    <>
      <PageHeader
        eyebrow="Areas we cover"
        title="Removals in London areas"
        subtitle="Choose your area for local details on parking, access and pricing, then get an instant quote."
      />
      <section className="py-16 lg:py-20 bg-white">
        <div className="container-wide">
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {sorted.map((l) => (
              <li key={l.slug}>
                <Link
                  href={`/locations/${l.slug}`}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-ink-100 bg-white p-4 hover:border-ember-300 hover:shadow-pop transition"
                >
                  <span className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-ember-500 shrink-0" />
                    <span className="font-semibold text-ink-900">Removals in {l.name}</span>
                  </span>
                  <ArrowRight className="w-4 h-4 text-ink-400 group-hover:text-ember-600 transition" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CTABanner />
    </>
  );
}
