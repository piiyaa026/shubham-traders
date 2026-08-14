'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { ButtonLink } from '@/components/Button';
import { machines } from '@/constants/site';
import { Check, ArrowRight, Cog, Gauge, Settings } from 'lucide-react';

function MachineShowcase() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="space-y-24">
          {machines.map((machine, i) => {
            const reversed = i % 2 === 1;
            return (
              <div key={machine.slug} id={machine.slug} className="grid items-center gap-10 lg:grid-cols-2">
                {/* Image with scroll rotation */}
                <MachineImage src={machine.image} alt={machine.name} reversed={reversed} />
                <div className={reversed ? 'lg:order-1' : ''}>
                  <div className="reveal flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                    <span className="font-display text-3xl font-bold text-accent">{i + 1 < 10 ? `0${i + 1}` : i + 1}</span>
                    <span>Machine</span>
                  </div>
                  <h3 className="reveal mt-2 font-display text-3xl font-semibold sm:text-4xl">{machine.name}</h3>
                  <p className="reveal mt-3 text-base leading-relaxed text-muted-foreground">{machine.desc}</p>

                  {/* Specs */}
                  <div className="reveal mt-6 grid grid-cols-2 gap-3">
                    {machine.specs.map((spec) => (
                      <div key={spec.label} className="rounded-xl border border-border bg-card p-4">
                        <p className="text-xs uppercase tracking-wider text-muted-foreground">{spec.label}</p>
                        <p className="mt-1 font-display text-lg font-bold text-foreground">{spec.value}</p>
                      </div>
                    ))}
                  </div>

                  {/* Working */}
                  <div className="reveal mt-6">
                    <h4 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                      <Cog className="h-4 w-4 text-primary" /> How It Works
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{machine.working}</p>
                  </div>

                  {/* Benefits */}
                  <div className="reveal mt-5">
                    <h4 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                      <Check className="h-4 w-4 text-accent" /> Benefits
                    </h4>
                    <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                      {machine.benefits.map((b) => (
                        <li key={b} className="flex items-center gap-2 text-sm text-foreground">
                          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function MachineImage({ src, alt, reversed }: { src: string; alt: string; reversed: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const rotate = useTransform(scrollYProgress, [0, 1], [reversed ? 3 : -3, reversed ? -3 : 3]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.1]);

  return (
    <div ref={ref} className={`reveal relative overflow-hidden rounded-3xl border border-border shadow-xl ${reversed ? 'lg:order-2' : ''}`}>
      <motion.div style={{ rotate, scale }} className="h-full w-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} className="aspect-[4/3] w-full object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
      <div className="absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/20 backdrop-blur">
        <Settings className="h-6 w-6 text-white" />
      </div>
    </div>
  );
}

export default function MachinesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Machines' }]}
        eyebrow="Our Machinery"
        title="Modern Machinery for Better Quality"
        description="Advanced equipment that ensures efficient cleaning, grading, and packaging of every batch."
      />
      <MachineShowcase />
      <section className="pb-24 sm:pb-32">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="reveal relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-secondary px-6 py-14 text-center text-white sm:px-12">
            <div className="absolute inset-0 bg-grid opacity-10" />
            <div className="relative">
              <Gauge className="mx-auto h-10 w-10 text-accent" />
              <h2 className="mt-4 font-display text-3xl font-semibold sm:text-4xl">1200 KG / Hour Capacity</h2>
              <p className="mt-3 text-white/70">Modern machines, reliable output, consistent quality.</p>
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
