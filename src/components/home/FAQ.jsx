import { ChevronDown } from 'lucide-react';
import { siteConfig } from '@/lib/utils/siteConfig';

// No FAQPage schema on the homepage (by design).
const faqs = [
  { q: 'How much does a removal cost?',
    a: 'Prices start from £130, which covers the first two hours with one mover and a van, and extra time is charged by the hour. The final cost depends on the number of movers, how long the move takes, floors and lift access, and the distance. Enter your postcodes in the instant quote to see your price before you book.' },
  { q: 'Can you move me today?',
    a: 'Same-day moves are available when we have a team free. The booking form shows the earliest time left today.' },
  { q: 'Which areas do you cover?',
    a: 'We cover London and the area inside the M25. For a move outside that, use the custom quote form, or message or call us.' },
  { q: 'How many movers do I need?',
    a: 'You can choose 1 Man, 2 Men or 3 Men in the booking form. A studio or one-bedroom flat may be fine with one mover and a van, and a family house usually needs two or three. If you are unsure, pick Not Sure and we will advise.' },
  { q: 'How do I book?',
    a: 'Enter your pick-up and delivery postcodes, choose a date and time, and see your price. Then add your details, verify your email if you are booking as a guest, and submit. We confirm your slot by email.' },
];

export default function FAQ() {
  return (
    <section className="py-14 lg:py-24 bg-ink-50">
      <div className="container-wide max-w-3xl">
        <div className="text-center mb-8 lg:mb-12">
          <div className="section-eyebrow mb-3 mx-auto">FAQ</div>
          <h2 className="heading-display text-3xl lg:text-4xl mb-3">Frequently asked questions</h2>
          <p className="text-ink-600">
            Can&apos;t find the answer?{' '}
            <a href={`tel:${siteConfig.phoneRaw}`} className="text-ember-600 font-semibold hover:underline">Call us</a>{' '}
            or use WhatsApp.
          </p>
        </div>
        <div className="space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-2xl border-2 border-ink-100 bg-white open:border-ember-500 open:bg-ember-50 transition">
              <summary className="flex items-center justify-between gap-3 px-5 py-4 cursor-pointer list-none">
                <span className="font-display font-bold text-base">{f.q}</span>
                <span className="w-7 h-7 rounded-full bg-ink-100 group-open:bg-ember-500 flex items-center justify-center transition shrink-0">
                  <ChevronDown className="w-3.5 h-3.5 text-ink-600 group-open:text-white group-open:rotate-180 transition-transform" />
                </span>
              </summary>
              <div className="px-5 pb-5 text-ink-700 leading-relaxed">{f.a}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
