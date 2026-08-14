import Link from 'next/link';
import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { ButtonLink } from '@/components/Button';
import { products, packagingOptions } from '@/constants/site';
import { Droplets, ShieldCheck, Sparkles, Package, ArrowRight, Check } from 'lucide-react';

export const metadata = {
  title: 'Products',
  description: 'Premium machine cleaned coriander, graded coriander, and bulk supply — quality products for traders, wholesalers, and businesses.',
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Products' }]}
        eyebrow="Our Products"
        title="Premium Coriander Products"
        description="Carefully processed, graded, and packaged coriander for traders, wholesalers, and businesses."
      />

      {/* Product cards */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-3">
            {products.map((product, i) => (
              <div key={product.slug} className="reveal group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl" style={{ transitionDelay: `${i * 80}ms` }}>
                <div className="relative overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={product.image} alt={product.name} className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-semibold">{product.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{product.desc}</p>

                  {/* Quality metrics */}
                  <div className="mt-5 space-y-2.5">
                    <div className="flex items-center gap-2 text-sm">
                      <Droplets className="h-4 w-4 text-primary" />
                      <span className="text-muted-foreground">Moisture:</span>
                      <span className="font-semibold text-foreground">{product.quality.moisture}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <ShieldCheck className="h-4 w-4 text-primary" />
                      <span className="text-muted-foreground">Purity:</span>
                      <span className="font-semibold text-foreground">{product.quality.purity}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Sparkles className="h-4 w-4 text-primary" />
                      <span className="text-muted-foreground">Foreign Matter:</span>
                      <span className="font-semibold text-foreground">{product.quality.foreignMatter}</span>
                    </div>
                  </div>

                  {/* Packing options */}
                  <div className="mt-5">
                    <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      <Package className="h-3.5 w-3.5" /> Packing Options
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {product.packing.map((p) => (
                        <span key={p} className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">{p}</span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex gap-2 pt-2">
                    <ButtonLink href="/inquiry" className="flex-1" size="sm">Enquire <ArrowRight className="h-4 w-4" /></ButtonLink>
                    <Link href="/contact" className="flex h-9 items-center justify-center rounded-full border border-border px-4 text-sm font-semibold transition-colors hover:bg-muted">
                      Contact
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packaging showcase */}
      <section className="relative overflow-hidden bg-muted/40 py-24 sm:py-32">
        <div className="absolute inset-0 bg-dots opacity-30" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Packaging" title="Packaging Options" description="Available in multiple sizes, with custom packaging on request." />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {packagingOptions.map((pkg, i) => (
              <div key={pkg.size} className="reveal group rounded-2xl border border-border bg-card p-6 text-center transition-all hover:-translate-y-1 hover:shadow-lg" style={{ transitionDelay: `${i * 70}ms` }}>
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-accent/15 text-accent transition-transform group-hover:scale-110">
                  <Package className="h-7 w-7" />
                </div>
                <h3 className="font-display text-2xl font-bold">{pkg.size}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{pkg.use}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="reveal relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-secondary px-6 py-14 text-center text-white sm:px-12">
            <div className="absolute inset-0 bg-grid opacity-10" />
            <div className="relative">
              <h2 className="font-display text-3xl font-semibold sm:text-4xl">Need a Custom Product?</h2>
              <p className="mt-3 text-white/70">Tell us your specifications and we'll deliver.</p>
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
