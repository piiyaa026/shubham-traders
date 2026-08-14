import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { ButtonLink } from '@/components/Button';
import { processSteps, heroImages } from '@/constants/site';
import {
  Sprout, Search, Sparkles, Wind, Filter, ShieldCheck,
  Package, Warehouse, Send, ArrowRight,
} from 'lucide-react';

const iconMap: Record<string, any> = {
  Sprout, Search, Sparkles, Wind, Filter, ShieldCheck, Package, Warehouse, Send,
};

export const metadata = {
  title: 'Our Process',
  description: 'Follow the complete coriander processing journey — from raw material collection to dispatch — at Shubham Traders.',
};

export default function ProcessPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Process' }]}
        eyebrow="Our Process"
        title="Our Processing Journey"
        description="Nine precise steps that transform raw coriander into a market-ready, quality-assured product."
      />

      {/* Process steps */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="relative">
            <div className="absolute left-6 top-0 h-full w-0.5 bg-border sm:left-8" />
            <div className="space-y-6">
              {processSteps.map((step, i) => {
                const Icon = iconMap[step.icon] || Sprout;
                return (
                  <div key={i} className="reveal relative flex gap-5 sm:gap-6">
                    <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-background text-primary sm:h-16 sm:w-16">
                      <Icon className="h-5 w-5 sm:h-7 sm:w-7" />
                    </div>
                    <div className="flex-1 rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:shadow-md sm:p-6">
                      <div className="flex items-center gap-3">
                        <span className="font-display text-2xl font-bold text-accent">{i + 1 < 10 ? `0${i + 1}` : i + 1}</span>
                        <h3 className="text-lg font-semibold text-foreground">{step.step}</h3>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Before / After */}
      <section className="relative overflow-hidden bg-muted/40 py-24 sm:py-32">
        <div className="absolute inset-0 bg-dots opacity-30" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Before & After" title="The Difference Processing Makes" description="See how raw coriander transforms into a clean, graded, market-ready product." />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <div className="reveal group relative overflow-hidden rounded-2xl border border-border shadow-lg">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={heroImages.harvest} alt="Raw coriander" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <span className="rounded-full bg-black/40 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur">Raw Coriander</span>
              </div>
            </div>
            <div className="reveal group relative overflow-hidden rounded-2xl border border-border shadow-lg">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={heroImages.macroSeeds} alt="Clean coriander" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <span className="rounded-full bg-primary px-4 py-1.5 text-sm font-semibold text-white">Clean Coriander</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="reveal relative overflow-hidden rounded-3xl bg-primary px-6 py-14 text-center text-white sm:px-12">
            <div className="absolute inset-0 bg-grid opacity-10" />
            <div className="relative">
              <h2 className="font-display text-3xl font-semibold sm:text-4xl">Experience the Difference</h2>
              <p className="mt-3 text-white/70">Quality you can see in every batch.</p>
              <div className="mt-7">
                <ButtonLink href="/products" size="lg" variant="accent">View Our Products <ArrowRight className="h-4 w-4" /></ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
