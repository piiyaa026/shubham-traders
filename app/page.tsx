'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Sprout, Truck, Sparkles, Filter, ShieldCheck, Package, Send,
  Cog, Users, BadgeCheck, Clock, Handshake, Gauge, TrendingUp,
  Receipt, Building2, Star, Quote, ChevronDown, ArrowRight,
  Wind, Recycle, Zap, LifeBuoy, Wallet, ListFilter, DoorOpen,
  Search, Warehouse, Container, Boxes, Settings,
} from 'lucide-react';
import Link from 'next/link';
import { SectionHeading } from '@/components/SectionHeading';
import { ButtonLink } from '@/components/Button';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import {
  journey, services, whyChooseUs, stats, liveStats, timeline,
  certifications, testimonials, faqs, supplyNetwork, farmerBenefits,
  sustainability, packagingOptions, site, heroImages,
} from '@/constants/site';

const iconMap: Record<string, any> = {
  Sprout, Truck, Sparkles, Filter, ShieldCheck, Package, Send, Cog, Users,
  BadgeCheck, Clock, Handshake, Gauge, TrendingUp, Receipt, Building2,
  Wind, Recycle, Zap, LifeBuoy, Wallet, ListFilter, DoorOpen, Search,
  Warehouse, Container, Boxes, Settings,
};

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section ref={ref} className="relative min-h-screen overflow-hidden bg-gradient-to-b from-primary/5 via-background to-background">
      {/* Floating decorative elements */}
      <motion.div style={{ y, opacity }} className="absolute inset-0">
        <motion.div
          className="absolute left-[8%] top-[22%] h-16 w-16 rounded-full bg-primary/20 blur-xl"
          animate={{ y: [0, -30, 0], x: [0, 15, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute right-[12%] top-[30%] h-24 w-24 rounded-full bg-accent/20 blur-xl"
          animate={{ y: [0, 25, 0], x: [0, -20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute left-[20%] bottom-[25%] h-20 w-20 rounded-full bg-secondary/20 blur-xl"
          animate={{ y: [0, -20, 0], x: [0, 25, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Floating leaves */}
        <motion.div
          className="absolute left-[15%] top-[35%] text-primary/30"
          animate={{ y: [0, -20, 0], rotate: [0, 15, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Sprout className="h-10 w-10" />
        </motion.div>
        <motion.div
          className="absolute right-[18%] top-[45%] text-accent/40"
          animate={{ y: [0, 18, 0], rotate: [0, -12, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Sparkles className="h-8 w-8" />
        </motion.div>
        <motion.div
          className="absolute left-[40%] top-[20%] text-secondary/30"
          animate={{ y: [0, -15, 0], rotate: [0, 20, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Sprout className="h-6 w-6" />
        </motion.div>
      </motion.div>

      <div className="absolute inset-0 bg-dots opacity-40" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-4 pt-20 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primary ring-1 ring-primary/15"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          Neemuch, Madhya Pradesh · Est. {site.founded}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-6 max-w-4xl font-display text-4xl font-semibold leading-[1.08] tracking-tight text-balance sm:text-6xl lg:text-7xl"
        >
          Premium Coriander Processing,
          <br />
          <span className="gradient-text">Built on Quality & Trust</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          {site.name} is a trusted coriander processing and trading company based in Neemuch, Madhya Pradesh. We specialize in machine cleaning, grading, sorting, and packaging — ensuring every batch meets high standards of quality and purity.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="mt-9 flex flex-col gap-3 sm:flex-row"
        >
          <ButtonLink href="/services" size="lg">
            Explore Our Services
            <ArrowRight className="h-4 w-4" />
          </ButtonLink>
          <ButtonLink href="/contact" size="lg" variant="outline">
            Contact Us
          </ButtonLink>
        </motion.div>

        {/* Hero image strip */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-14 grid w-full max-w-5xl grid-cols-2 gap-3 sm:grid-cols-4"
        >
          {[
            { src: heroImages.leaves, label: 'Fresh Harvest' },
            { src: heroImages.macroSeeds, label: 'Cleaned Seeds' },
            { src: heroImages.factory, label: 'Processing' },
            { src: heroImages.burlap, label: 'Packaged' },
          ].map((item, i) => (
            <div
              key={i}
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.src}
                alt={item.label}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <span className="absolute bottom-3 left-3 text-xs font-semibold uppercase tracking-wider text-white">
                {item.label}
              </span>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-10 flex flex-col items-center gap-2 text-muted-foreground"
        >
          <span className="text-xs uppercase tracking-widest">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronDown className="h-5 w-5" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function JourneySection() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0 bg-dots opacity-30" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="The Journey"
          title="From Farm to Market, Every Seed Matters"
          description="Every stage of our process is focused on delivering consistency, purity, and customer satisfaction."
        />

        <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          {journey.map((step, i) => {
            const Icon = iconMap[step.icon] || Sprout;
            return (
              <div
                key={step.step}
                className="reveal group relative flex flex-col items-center rounded-2xl border border-border bg-card p-5 text-center transition-all hover:border-primary/40 hover:shadow-lg"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-sm font-semibold text-foreground">{step.step}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{step.desc}</p>
                <span className="mt-3 text-xs font-bold text-accent">{i + 1 < 10 ? `0${i + 1}` : i + 1}</span>
                {i < journey.length - 1 && (
                  <div className="absolute -right-2 top-1/2 hidden -translate-y-1/2 text-primary/30 lg:block">
                    <ArrowRight className="h-4 w-4" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function AboutPreview() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="reveal-left relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="overflow-hidden rounded-2xl border border-border shadow-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={heroImages.field} alt="Coriander field" className="aspect-[3/4] w-full object-cover" />
                </div>
                <div className="overflow-hidden rounded-2xl border border-border shadow-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={heroImages.macroSeeds} alt="Coriander seeds" className="aspect-square w-full object-cover" />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="overflow-hidden rounded-2xl border border-border shadow-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={heroImages.factory} alt="Processing facility" className="aspect-square w-full object-cover" />
                </div>
                <div className="overflow-hidden rounded-2xl border border-border shadow-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={heroImages.burlap} alt="Packaged coriander" className="aspect-[3/4] w-full object-cover" />
                </div>
              </div>
            </div>
            <div className="absolute -bottom-4 -left-4 rounded-2xl bg-primary px-6 py-4 text-primary-foreground shadow-xl">
              <p className="font-display text-3xl font-bold">{new Date().getFullYear() - site.founded}+</p>
              <p className="text-xs uppercase tracking-wider text-white/80">Years of Trust</p>
            </div>
          </div>

          <div className="reveal-right">
            <SectionHeading
              eyebrow="About Us"
              title="From Farm to Market, Every Seed Matters"
              align="left"
            />
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              At {site.name}, we believe quality begins with careful processing. Using modern machinery and efficient methods, we clean, grade, and prepare coriander for traders, wholesalers, and businesses. Every stage is focused on delivering consistency, purity, and customer satisfaction.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {['Modern machinery', 'Skilled & experienced team', 'Reliable bulk supply', 'Transparent practices'].map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm font-medium text-foreground">
                  <BadgeCheck className="h-5 w-5 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <ButtonLink href="/about" variant="outline">
                Learn More About Us
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServicesPreview() {
  return (
    <section className="relative overflow-hidden bg-muted/40 py-24 sm:py-32">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Services"
          title="Our Core Services"
          description="End-to-end coriander processing — from raw material to market-ready product."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 4).map((service, i) => {
            const Icon = iconMap[service.icon] || Sparkles;
            return (
              <Link
                key={service.slug}
                href="/services"
                className="reveal group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:shadow-xl"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.desc}</p>
                <div className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100">
                  Learn more <ArrowRight className="h-4 w-4" />
                </div>
              </Link>
            );
          })}
          <Link
            href="/services"
            className="reveal group relative flex flex-col justify-center items-center overflow-hidden rounded-2xl bg-primary p-6 text-center text-primary-foreground transition-all hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
              <ArrowRight className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold">View All Services</h3>
            <p className="mt-1 text-sm text-white/70">See everything we offer</p>
          </Link>
        </div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Why Businesses Choose Shubham Traders"
          description="Trusted by traders, wholesalers, and farmers for our commitment to quality and reliability."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.map((item, i) => {
            const Icon = iconMap[item.icon] || BadgeCheck;
            return (
              <div
                key={item.title}
                className="reveal group flex gap-4 rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/40 hover:shadow-lg"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent transition-transform group-hover:scale-110">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function StatsSection() {
  return (
    <section className="relative overflow-hidden bg-primary py-20 text-white">
      <div className="absolute inset-0 bg-grid opacity-10" />
      <div className="absolute -top-20 left-1/4 h-60 w-60 rounded-full bg-accent/20 blur-3xl" />
      <div className="absolute -bottom-20 right-1/4 h-60 w-60 rounded-full bg-secondary/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <div key={stat.label} className="reveal text-center" style={{ transitionDelay: `${i * 80}ms` }}>
              <p className="font-display text-4xl font-bold sm:text-5xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} compact={stat.compact} />
              </p>
              <p className="mt-2 text-sm text-white/70">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LiveStatsBento() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Live Metrics"
          title="Processing Excellence in Numbers"
          description="Real numbers that reflect our capacity, standards, and reliability."
        />

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {liveStats.map((stat, i) => {
            const Icon = iconMap[stat.icon] || Gauge;
            return (
              <div
                key={stat.label}
                className="reveal group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all hover:shadow-lg"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-6 w-6" />
                </div>
                <p className="font-display text-3xl font-bold text-foreground">
                  {stat.value}
                  <span className="ml-1 text-base font-semibold text-accent">{stat.unit}</span>
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-primary to-accent transition-all duration-500 group-hover:w-full" />
              </div>
            );
          })}
        </div>

        {/* Bento grid */}
        <div className="mt-6 grid gap-4 md:grid-cols-3 lg:grid-cols-4">
          <div className="reveal relative col-span-1 row-span-2 flex flex-col justify-between overflow-hidden rounded-2xl bg-primary p-6 text-primary-foreground lg:col-span-2">
            <div>
              <p className="text-xs uppercase tracking-widest text-white/60">Processing Capacity</p>
              <p className="mt-2 font-display text-5xl font-bold">1200 KG</p>
              <p className="text-lg text-white/80">per hour</p>
            </div>
            <div className="mt-6 flex items-end gap-2">
              {[40, 65, 50, 80, 70, 95, 85, 100].map((h, idx) => (
                <motion.div
                  key={idx}
                  initial={{ height: 0 }}
                  whileInView={{ height: `${h}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.08 }}
                  className="flex-1 rounded-t bg-accent"
                  style={{ minHeight: 8 }}
                />
              ))}
            </div>
          </div>

          <div className="reveal group relative overflow-hidden rounded-2xl border border-border bg-card p-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={heroImages.macroSeeds} alt="Seeds" className="absolute inset-0 h-full w-full object-cover opacity-15 transition-opacity group-hover:opacity-25" />
            <div className="relative">
              <ShieldCheck className="h-8 w-8 text-primary" />
              <p className="mt-3 font-display text-2xl font-bold">99%+</p>
              <p className="text-sm text-muted-foreground">Purity Standard</p>
            </div>
          </div>

          <div className="reveal group relative overflow-hidden rounded-2xl border border-border bg-card p-6">
            <div className="mb-2 flex items-center gap-1 text-accent">
              {[...Array(5)].map((_, idx) => (
                <Star key={idx} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <p className="font-display text-2xl font-bold">4.9/5</p>
            <p className="text-sm text-muted-foreground">Customer Rating</p>
          </div>

          <div className="reveal relative overflow-hidden rounded-2xl bg-accent p-6 text-accent-foreground lg:col-span-2">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-widest opacity-70">Supply Network</p>
                <p className="mt-2 font-display text-2xl font-bold">4 States + Expanding</p>
                <p className="text-sm opacity-80">MP · Rajasthan · Gujarat · Maharashtra</p>
              </div>
              <div className="flex gap-2">
                {supplyNetwork.filter(s => s.primary).map((s) => (
                  <div key={s.state} className="rounded-lg bg-white/20 px-3 py-2 text-xs font-semibold backdrop-blur">
                    {s.state.split(' ').map(w => w[0]).join('')}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineSection() {
  return (
    <section className="relative overflow-hidden bg-muted/40 py-24 sm:py-32">
      <div className="absolute inset-0 bg-dots opacity-30" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Journey"
          title="A Legacy of Growth & Innovation"
          description="From a small trading operation to a modern processing facility."
        />

        <div className="mt-16 relative">
          <div className="absolute left-1/2 hidden h-full w-0.5 -translate-x-1/2 bg-border lg:block" />
          <div className="space-y-8">
            {timeline.map((item, i) => {
              const Icon = iconMap[item.icon] || Sprout;
              const isLeft = i % 2 === 0;
              return (
                <div
                  key={item.year}
                  className={`reveal flex flex-col gap-4 lg:flex-row lg:items-center ${isLeft ? '' : 'lg:flex-row-reverse'}`}
                >
                  <div className="flex-1 lg:px-8">
                    <div className={`rounded-2xl border border-border bg-card p-6 shadow-sm ${isLeft ? 'lg:text-right' : ''}`}>
                      <div className={`flex items-center gap-2 ${isLeft ? 'lg:justify-end' : ''}`}>
                        <Icon className="h-5 w-5 text-accent" />
                        <span className="font-display text-2xl font-bold text-primary">{item.year}</span>
                      </div>
                      <h3 className="mt-2 text-lg font-semibold">{item.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                  <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center self-center rounded-full border-2 border-primary bg-background">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <div className="hidden flex-1 lg:block" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function CertificationsSection() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Certifications"
          title="Certified & Registered"
          description="We operate with the registrations and standards our partners expect."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-3">
          {certifications.map((cert, i) => {
            const Icon = iconMap[cert.icon] || ShieldCheck;
            return (
              <div
                key={cert.name}
                className="reveal group relative overflow-hidden rounded-2xl border border-border bg-card p-8 text-center transition-all hover:-translate-y-1 hover:shadow-xl"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-transform group-hover:scale-110">
                  <Icon className="h-8 w-8" />
                </div>
                <h3 className="font-display text-2xl font-bold">{cert.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{cert.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function PackagingSection() {
  return (
    <section className="relative overflow-hidden bg-muted/40 py-24 sm:py-32">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Packaging"
          title="Packaging Options for Every Need"
          description="Hygienic, secure packaging suitable for transportation and storage."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {packagingOptions.map((pkg, i) => {
            const Icon = iconMap[pkg.icon] || Package;
            return (
              <div
                key={pkg.size}
                className="reveal group relative overflow-hidden rounded-2xl border border-border bg-card p-6 text-center transition-all hover:-translate-y-1 hover:shadow-lg"
                style={{ transitionDelay: `${i * 70}ms` }}
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-accent/15 text-accent transition-transform group-hover:scale-110">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="font-display text-2xl font-bold text-foreground">{pkg.size}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{pkg.use}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="What Our Partners Say"
          description="Trusted by traders, wholesalers, and farmers across India."
        />
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className="reveal relative rounded-2xl border border-border bg-card p-6 transition-all hover:shadow-lg"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <Quote className="h-8 w-8 text-accent/40" />
              <div className="mt-2 flex gap-1 text-accent">
                {[...Array(t.rating)].map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-foreground">"{t.quote}"</p>
              <div className="mt-5 flex items-center gap-3 border-t border-border pt-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                  {t.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FarmerSection() {
  return (
    <section className="relative overflow-hidden bg-primary py-24 text-white sm:py-32">
      <div className="absolute inset-0 bg-grid opacity-10" />
      <div className="absolute -top-20 right-0 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="reveal-left">
            <SectionHeading
              eyebrow="Farmer Partnership"
              title="Growing Together with Farmers"
              align="left"
              light
            />
            <p className="mt-5 text-base leading-relaxed text-white/70">
              We value strong relationships with farmers and believe that quality starts at the source. Through transparent practices and reliable processing services, we aim to support farming communities while delivering premium products to the market.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {farmerBenefits.map((b) => {
                const Icon = iconMap[b.icon] || Sprout;
                return (
                  <div key={b.title} className="flex gap-3 rounded-xl bg-white/5 p-4 ring-1 ring-white/10">
                    <Icon className="h-6 w-6 shrink-0 text-accent" />
                    <div>
                      <p className="text-sm font-semibold">{b.title}</p>
                      <p className="mt-0.5 text-xs text-white/60">{b.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="reveal-right relative">
            <div className="overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={heroImages.farmer} alt="Farmer partnership" className="aspect-[4/3] w-full object-cover" />
            </div>
            <div className="absolute -bottom-4 -right-4 rounded-2xl bg-accent px-6 py-4 text-accent-foreground shadow-xl">
              <p className="font-display text-3xl font-bold">800+</p>
              <p className="text-xs uppercase tracking-wider opacity-80">Trusted Farmers</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SustainabilitySection() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Sustainability"
          title="Responsible Processing Practices"
          description="We follow practices that are clean, efficient, and environmentally conscious."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {sustainability.map((item, i) => {
            const Icon = iconMap[item.icon] || Wind;
            return (
              <div
                key={item.title}
                className="reveal group rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/40 hover:shadow-lg"
                style={{ transitionDelay: `${i * 70}ms` }}
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-success/15 text-success transition-transform group-hover:scale-110">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-semibold text-foreground">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  return (
    <section className="relative overflow-hidden bg-muted/40 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          description="Answers to the questions we hear most often."
        />
        <div className="mt-12 space-y-3">
          {faqs.map((faq, i) => (
            <details
              key={i}
              className="reveal group rounded-2xl border border-border bg-card p-5 transition-shadow hover:shadow-md"
            >
              <summary className="flex cursor-pointer items-center justify-between text-base font-semibold text-foreground">
                {faq.q}
                <ChevronDown className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary to-secondary px-6 py-16 text-center text-white sm:px-12 sm:py-20">
          <div className="absolute inset-0 bg-grid opacity-10" />
          <div className="absolute -top-20 left-1/2 h-60 w-60 -translate-x-1/2 rounded-full bg-accent/30 blur-3xl" />
          <div className="relative">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
              Ready to Partner with Shubham Traders?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-white/70 sm:text-lg">
              Whether you're a farmer, trader, wholesaler, or business partner — our team is ready to assist you with your requirements.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <ButtonLink href="/inquiry" size="lg" variant="accent">
                Request a Quote
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/contact" size="lg" className="bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/20">
                Contact Us
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <JourneySection />
      <AboutPreview />
      <ServicesPreview />
      <WhyChooseUs />
      <StatsSection />
      <LiveStatsBento />
      <TimelineSection />
      <CertificationsSection />
      <PackagingSection />
      <TestimonialsSection />
      <FarmerSection />
      <SustainabilitySection />
      <FAQSection />
      <CTASection />
    </>
  );
}
