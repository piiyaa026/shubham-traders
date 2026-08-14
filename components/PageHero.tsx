import { Breadcrumbs } from '@/components/Breadcrumbs';
import { SectionHeading } from '@/components/SectionHeading';

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
  crumbs: { label: string; href?: string }[];
}

export function PageHero({ eyebrow, title, description, crumbs }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-primary pt-32 pb-16 text-white sm:pt-36 sm:pb-20">
      <div className="absolute inset-0 bg-grid opacity-10" />
      <div className="absolute -top-24 right-0 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
      <div className="absolute -bottom-24 left-0 h-72 w-72 rounded-full bg-secondary/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mb-5 [&_a]:text-white/70 [&_a:hover]:text-white [&_span:last-child]:text-white">
          <Breadcrumbs items={crumbs} />
        </div>
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description={description}
          align="left"
          light
        />
      </div>
    </section>
  );
}
