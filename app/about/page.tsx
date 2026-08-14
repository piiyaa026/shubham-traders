import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { ButtonLink } from '@/components/Button';
import { aboutContent, values, heroImages, site } from '@/constants/site';
import { Target, Eye, Sprout, BadgeCheck, Handshake, ShieldCheck, Lightbulb, Heart, ArrowRight } from 'lucide-react';

const iconMap: Record<string, any> = {
  BadgeCheck, Handshake, ShieldCheck, Lightbulb, Heart,
};

export const metadata = {
  title: 'About Us',
  description: 'Shubham Traders is a coriander processing and trading company located in Neemuch, Madhya Pradesh. Learn about our mission, vision, and values.',
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'About' }]}
        eyebrow="About Us"
        title={aboutContent.heading}
        description="A trusted coriander processing and trading company based in Neemuch, one of India's well-known agricultural regions."
      />

      {/* Story */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="reveal-left relative">
              <div className="overflow-hidden rounded-2xl border border-border shadow-lg">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={heroImages.factory} alt="Our facility" className="aspect-[4/3] w-full object-cover" />
              </div>
              <div className="absolute -bottom-4 -right-4 rounded-2xl bg-accent px-6 py-4 text-accent-foreground shadow-xl">
                <p className="font-display text-3xl font-bold">{new Date().getFullYear() - site.founded}+</p>
                <p className="text-xs uppercase tracking-wider opacity-80">Years of Trust</p>
              </div>
            </div>
            <div className="reveal-right">
              <SectionHeading eyebrow="Our Story" title="Built on Trust. Driven by Quality." align="left" />
              {aboutContent.content.split('\n\n').map((para, i) => (
                <p key={i} className="mt-4 text-base leading-relaxed text-muted-foreground">{para}</p>
              ))}
              <div className="mt-8 grid grid-cols-3 gap-4">
                <div className="rounded-xl border border-border bg-card p-4 text-center">
                  <p className="font-display text-2xl font-bold text-primary">{new Date().getFullYear() - site.founded}+</p>
                  <p className="text-xs text-muted-foreground">Years</p>
                </div>
                <div className="rounded-xl border border-border bg-card p-4 text-center">
                  <p className="font-display text-2xl font-bold text-primary">800+</p>
                  <p className="text-xs text-muted-foreground">Farmers</p>
                </div>
                <div className="rounded-xl border border-border bg-card p-4 text-center">
                  <p className="font-display text-2xl font-bold text-primary">4</p>
                  <p className="text-xs text-muted-foreground">States</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="relative overflow-hidden bg-muted/40 py-24 sm:py-32">
        <div className="absolute inset-0 bg-dots opacity-30" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="reveal rounded-2xl border border-border bg-card p-8 shadow-sm">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Target className="h-7 w-7" />
              </div>
              <h3 className="font-display text-2xl font-semibold">Our Mission</h3>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">{aboutContent.mission}</p>
            </div>
            <div className="reveal rounded-2xl border border-border bg-card p-8 shadow-sm">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/15 text-accent">
                <Eye className="h-7 w-7" />
              </div>
              <h3 className="font-display text-2xl font-semibold">Our Vision</h3>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">{aboutContent.vision}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Our Values" title="What We Stand For" description="The principles that guide every decision we make." />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {values.map((v, i) => {
              const Icon = iconMap[v.icon] || BadgeCheck;
              return (
                <div key={v.name} className="reveal group rounded-2xl border border-border bg-card p-6 text-center transition-all hover:-translate-y-1 hover:shadow-lg" style={{ transitionDelay: `${i * 60}ms` }}>
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform group-hover:scale-110">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-semibold text-foreground">{v.name}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24 sm:pb-32">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="reveal relative overflow-hidden rounded-3xl bg-primary px-6 py-14 text-center text-white sm:px-12">
            <div className="absolute inset-0 bg-grid opacity-10" />
            <div className="relative">
              <h2 className="font-display text-3xl font-semibold sm:text-4xl">Let's Build Something Together</h2>
              <p className="mt-3 text-white/70">Join the traders, wholesalers, and farmers who trust Shubham Traders.</p>
              <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
                <ButtonLink href="/contact" size="lg" variant="accent">Contact Us <ArrowRight className="h-4 w-4" /></ButtonLink>
                <ButtonLink href="/inquiry" size="lg" className="bg-white/10 ring-1 ring-white/20 hover:bg-white/20">Request a Quote</ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
