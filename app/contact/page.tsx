import { PageHero } from '@/components/PageHero';
import { site } from '@/constants/site';
import { Phone, Mail, MapPin, Clock, MessageCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'Contact Us',
  description: 'Get in touch with Shubham Traders. Whether you are a farmer, trader, wholesaler, or business partner, our team is ready to assist you.',
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Contact' }]}
        eyebrow="Contact"
        title="Let's Connect"
        description="Whether you are a farmer, trader, wholesaler, or business partner, our team is ready to assist you with your requirements."
      />

      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Contact info */}
            <div>
              <h2 className="reveal font-display text-2xl font-semibold">Get in Touch</h2>
              <p className="reveal mt-2 text-base text-muted-foreground">Reach us through any of these channels — we're here to help.</p>

              <div className="mt-8 space-y-4">
                <a href={`tel:${site.contact.phoneRaw}`} className="reveal group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-all hover:border-primary/40 hover:shadow-md">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform group-hover:scale-110">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">Phone</p>
                    <p className="font-semibold text-foreground">{site.contact.phone}</p>
                  </div>
                </a>

                <a href={`https://wa.me/${site.contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="reveal group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-all hover:border-[#25D366]/40 hover:shadow-md">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#25D366]/10 text-[#25D366] transition-transform group-hover:scale-110">
                    <MessageCircle className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">WhatsApp</p>
                    <p className="font-semibold text-foreground">{site.contact.phone}</p>
                  </div>
                </a>

                <a href={`mailto:${site.contact.email}`} className="reveal group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-all hover:border-primary/40 hover:shadow-md">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/15 text-accent transition-transform group-hover:scale-110">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">Email</p>
                    <p className="font-semibold text-foreground">{site.contact.email}</p>
                  </div>
                </a>

                <div className="reveal flex items-center gap-4 rounded-2xl border border-border bg-card p-5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">Address</p>
                    <p className="font-semibold text-foreground">{site.contact.address}</p>
                  </div>
                </div>

                <div className="reveal flex items-center gap-4 rounded-2xl border border-border bg-card p-5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Clock className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">Working Hours</p>
                    <p className="font-semibold text-foreground">{site.contact.hours}</p>
                  </div>
                </div>
              </div>

              <Link href="/inquiry" className="reveal mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-md transition-all hover:shadow-lg hover:brightness-110">
                Request a Quote <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Map placeholder */}
            <div className="reveal relative overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5" />
              <div className="relative flex h-full min-h-[400px] flex-col items-center justify-center p-8 text-center">
                <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <MapPin className="h-10 w-10" />
                </div>
                <h3 className="font-display text-2xl font-semibold">{site.location.city}, {site.location.state}</h3>
                <p className="mt-2 max-w-xs text-sm text-muted-foreground">{site.contact.address}</p>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(site.contact.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
                >
                  View on Map <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
