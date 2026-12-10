import Link from 'next/link';
import { Home, Building2, Briefcase, Package, Warehouse, Building, ArrowRight } from 'lucide-react';

// Same services, titles and wording as the /services page.
const services = [
  { icon: Home,      title: 'Studio & Single-Room Moves', desc: 'Quick, affordable moves for studio flats and bedsits. Ideal for students and young professionals.' },
  { icon: Building2, title: 'Flat Moves',                 desc: 'The full range of London flats — from a 1-bed to a 3-bed mansion block.' },
  { icon: Building,  title: 'House Moves',                desc: 'Whole-home relocations done properly, from terraced houses to detached homes.' },
  { icon: Briefcase, title: 'Office Relocations',         desc: 'Minimal disruption office moves — weekends and out-of-hours available.' },
  { icon: Warehouse, title: 'Storage Runs',               desc: 'To/from storage facilities, any time. Loading and unloading included.' },
  { icon: Package,   title: 'Single-Item Delivery',       desc: 'Sofas, fridges, beds, anything you need moved across town.' },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-14 lg:py-24 bg-gradient-to-b from-white to-ink-50 relative overflow-hidden">
      <div className="container-wide">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 lg:mb-12 gap-4">
          <div>
            <div className="section-eyebrow mb-3">What we move</div>
            <h2 className="heading-display text-3xl lg:text-5xl">
              From single items to<br className="hidden md:inline" /> entire offices
            </h2>
          </div>
          <Link href="/services" className="btn-primary !py-2.5 !px-5 text-sm self-start md:self-auto">
            All services <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <Link
                key={s.title}
                href="/services"
                className="group p-5 lg:p-6 rounded-3xl bg-white border border-ink-100 hover:border-ember-300 transition-colors"
              >
                <div className="w-12 h-12 rounded-2xl bg-ink-900 flex items-center justify-center mb-4 group-hover:bg-ember-500 transition shadow-pop">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-display font-bold text-lg mb-1.5">{s.title}</h3>
                <p className="text-ink-600 text-sm leading-relaxed">{s.desc}</p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
