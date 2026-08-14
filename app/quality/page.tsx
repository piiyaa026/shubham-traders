import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { ButtonLink } from '@/components/Button';
import { qualityStandards, heroImages } from '@/constants/site';
import { ShieldCheck, Check, ArrowRight, BadgeCheck, Sparkles, Package, Eye, Cog } from 'lucide-react';

export const metadata = {
  title: 'Quality Assurance',
  description: 'Every batch of coriander undergoes detailed inspection before dispatch. Learn about our quality standards at Shubham Traders.',
};

export default function QualityPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Quality' }]}
        eyebrow="Quality Assurance"
        title="Quality You Can Rely On"
        description="Every batch undergoes a detailed inspection before dispatch. Our focus on modern processing techniques, cleanliness, and proper storage helps us maintain consistent product quality."
      />

      {/* Standards */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Quality Standards" title="Our Quality Commitment" description="The standards we uphold across every stage of processing." />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {qualityStandards.map((std, i) => {
              const Icon = [Cog, Eye, Sparkles, Package, BadgeCheck][i] || Check;
              return (
                <div key={std} className="reveal group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-all hover:border-primary/40 hover:shadow-lg" style={{ transitionDelay: `${i * 70}ms` }}>
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform group-hover:scale-110">
                    <Icon className="h-6 w-6" />
                  </div>
                  <p className="font-semibold text-foreground">{std}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quality metrics */}
      <section className="relative overflow-hidden bg-muted/40 py-24 sm:py-32">
        <div className="absolute inset-0 bg-dots opacity-30" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="reveal-left relative">
              <div className="overflow-hidden rounded-2xl border border-border shadow-lg">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={heroImages.inspection} alt="Quality inspection" className="aspect-[4/3] w-full object-cover" />
              </div>
              <div className="absolute -top-4 -right-4 rounded-2xl bg-accent px-5 py-3 text-accent-foreground shadow-xl">
                <p className="font-display text-2xl font-bold">99%+</p>
                <p className="text-xs uppercase tracking-wider opacity-80">Purity</p>
              </div>
            </div>
            <div className="reveal-right">
              <SectionHeading eyebrow="Inspection" title="Every Batch, Every Time" align="left" />
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                Before any coriander leaves our facility, it passes through a detailed quality inspection. We check for purity, moisture content, foreign matter, and consistency — ensuring what reaches you meets the highest standards.
              </p>
              <div className="mt-6 space-y-4">
                {[
                  { label: 'Moisture Content', value: 'Below 9%', pct: 91 },
                  { label: 'Purity', value: '99%+', pct: 99 },
                  { label: 'Foreign Matter', value: 'Below 0.5%', pct: 95 },
                ].map((m) => (
                  <div key={m.label}>
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-foreground">{m.label}</span>
                      <span className="font-semibold text-primary">{m.value}</span>
                    </div>
                    <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted">
                      <div className="h-full rounded-full bg-gradient-to-r from-primary to-accent" style={{ width: `${m.pct}%` }} />
                    </div>
                  </div>
                ))}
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
              <ShieldCheck className="mx-auto h-10 w-10 text-accent" />
              <h2 className="mt-4 font-display text-3xl font-semibold sm:text-4xl">Quality You Can Trust</h2>
              <p className="mt-3 text-white/70">Every batch inspected, every order reliable.</p>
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
