import Link from 'next/link';
import { Phone, Mail, MapPin, Clock, Sprout, Facebook, Instagram, Linkedin } from 'lucide-react';
import { site, nav } from '@/constants/site';

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-primary text-primary-foreground">
      <div className="absolute inset-0 bg-grid opacity-10" />
      <div className="absolute -top-32 left-1/2 h-64 w-[600px] -translate-x-1/2 rounded-full bg-accent/20 blur-3xl" />


      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/20">
                <span className="font-display text-lg font-bold">ST</span>
              </div>
              <div>
                <p className="font-display text-lg font-semibold leading-none">Shubham Traders</p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/60">Coriander Processing</p>
              </div>
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-white/70">
              {site.tagline} {site.description}
            </p>
            <div className="mt-5 flex gap-3">
              <a href={site.social.facebook} className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 transition-colors hover:bg-white/20" aria-label="Facebook">
                <Facebook className="h-4 w-4" />
              </a>
              <a href={site.social.instagram} className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 transition-colors hover:bg-white/20" aria-label="Instagram">
                <Instagram className="h-4 w-4" />
              </a>
              <a href={site.social.linkedin} className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 transition-colors hover:bg-white/20" aria-label="LinkedIn">
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/90">Explore</h3>
            <ul className="mt-4 space-y-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-white/70 transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/90">Contact</h3>
            <ul className="mt-4 space-y-3.5 text-sm text-white/70">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{site.contact.address}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <a href={`tel:${site.contact.phoneRaw}`} className="hover:text-white">{site.contact.phone}</a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <a href={`mailto:${site.contact.email}`} className="hover:text-white">{site.contact.email}</a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{site.contact.hours}</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/90">Our Values</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              <li className="flex items-center gap-2"><Sprout className="h-4 w-4 text-accent" /> Quality First</li>
              <li className="flex items-center gap-2"><Sprout className="h-4 w-4 text-accent" /> Trusted Partnerships</li>
              <li className="flex items-center gap-2"><Sprout className="h-4 w-4 text-accent" /> Modern Processing</li>
              <li className="flex items-center gap-2"><Sprout className="h-4 w-4 text-accent" /> Transparent Business</li>
            </ul>
            <Link href="/inquiry" className="mt-5 inline-flex rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-transform hover:scale-105">
              Request a Quote
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-white/50">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="text-xs text-white/50">
            From Farm to Market, Excellence in Every Seed.
          </p>
        </div>
      </div>
    </footer>
  );
}
