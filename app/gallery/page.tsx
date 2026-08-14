import { PageHero } from '@/components/PageHero';
import { GalleryGrid } from '@/components/GalleryGrid';

export const metadata = {
  title: 'Gallery',
  description: 'Explore our processing facility, machinery, products, and day-to-day operations through our gallery.',
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Gallery' }]}
        eyebrow="Gallery"
        title="Inside Shubham Traders"
        description="Explore our processing facility, machinery, products, and day-to-day operations through our gallery."
      />

      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryGrid />
        </div>
      </section>
    </>
  );
}
