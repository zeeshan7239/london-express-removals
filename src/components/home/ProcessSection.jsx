import { Calculator, PoundSterling, CalendarCheck } from 'lucide-react';

const steps = [
  { n: 1, icon: Calculator, title: 'Enter your postcodes', desc: 'Add your pick-up and delivery postcodes, your moving date and a start time.' },
  { n: 2, icon: PoundSterling, title: 'See your price', desc: 'Your price is shown online before you book. It depends on the movers you choose, the hours, floors and lift access, and the distance.' },
  { n: 3, icon: CalendarCheck, title: 'Book and confirm', desc: 'Add your details, verify your email if you are booking as a guest, and submit. We confirm your slot by email.' },
];

export default function ProcessSection() {
  return (
    <section className="py-14 lg:py-24 bg-white">
      <div className="container-wide">
        <div className="text-center max-w-2xl mx-auto mb-10 lg:mb-14">
          <div className="section-eyebrow mb-3 mx-auto">How it works</div>
          <h2 className="heading-display text-3xl lg:text-4xl mb-3">Three steps to your booking</h2>
          <p className="text-ink-600 leading-relaxed">From postcode to booked slot in about a minute.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 lg:gap-6">
          {steps.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.n} className="bg-white rounded-3xl border-2 border-ink-100 p-6 hover:border-ember-500 transition-colors">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-ember-50 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-ember-600" />
                  </div>
                  <div className="font-display font-extrabold text-3xl text-ink-100">0{s.n}</div>
                </div>
                <h3 className="font-display font-bold text-base mb-1.5">{s.title}</h3>
                <p className="text-ink-600 text-sm leading-relaxed">{s.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
