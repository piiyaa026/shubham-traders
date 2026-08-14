import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { ButtonLink } from '@/components/Button';
import { services, heroImages } from '@/constants/site';
import { Sparkles, Filter, ListFilter, Package, Truck, ArrowRight, Check } from 'lucide-react';

const iconMap: Record<string, any> = { Sparkles, Filter, ListFilter, Package, Truck };

export const metadata = {
  title: 'Services',
  description: 'Machine cleaning, grading, sorting, packaging, and bulk supply — end-to-end coriander processing services for traders, wholesalers, and businesses.',
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Services' }]}
        eyebrow="Our Services"
        title="End-to-End Coriander Processing"
        description="From raw material to market-ready product — we handle every stage with precision and care."
      />

      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {services.map((service, i) => {
              const Icon = iconMap[service.icon] || Sparkles;
              const reversed = i % 2 === 1;
              return (
                <div key={service.slug} className={`reveal grid items-center gap-8 rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-10 lg:grid-cols-2 ${reversed ? '' : ''}`}>
                  <div className={reversed ? 'lg:order-2' : ''}>
                    <div className="overflow-hidden rounded-2xl border border-border">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={service.image} alt={service.title} className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105" />
                    </div>
                  </div>
                  <div className={reversed ? 'lg:order-1' : ''}>
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <Icon className="h-7 w-7" />
                    </div>
                    <h3 className="font-display text-2xl font-semibold sm:text-3xl">{service.title}</h3>
                    <p className="mt-3 text-base leading-relaxed text-muted-foreground">{service.desc}</p>
                    <ul className="mt-5 space-y-2">
                      {service.points.map((p) => (
                        <li key={p} className="flex items-center gap-2 text-sm font-medium text-foreground">
                          <Check className="h-4 w-4 text-accent" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="pb-24 sm:pb-32">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="reveal relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-secondary px-6 py-14 text-center text-white sm:px-12">
            <div className="absolute inset-0 bg-grid opacity-10" />
            <div className="relative">
              <h2 className="font-display text-3xl font-semibold sm:text-4xl">Need a Custom Service?</h2>
              <p className="mt-3 text-white/70">Tell us your requirements and we'll tailor a solution for you.</p>
              <div className="mt-7">
                <ButtonLink href="/inquiry" size="lg" variant="accent">Request a Quote <ArrowRight className="h-4 w-4" /></ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
