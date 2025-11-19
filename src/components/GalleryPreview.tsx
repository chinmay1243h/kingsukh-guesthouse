import type { FC } from 'react';
import Image from 'next/image';
import Link from 'next/link';

// A small helper component for each gallery image
const GalleryImage: FC<{ src: string; alt: string }> = ({ src, alt }) => (
  <div className="relative w-full h-64 rounded-lg shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl">
    <Image
      src={src}
      alt={alt}
      fill
      className="object-cover"
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
    />
  </div>
);

const GalleryPreview: FC = () => {
  return (
    <section className="bg-white dark:bg-neutral-900 py-16 md:py-24">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="font-semibold text-accent-500 dark:text-accent-400 uppercase">
            Gallery
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-neutral-50 mt-2">
            Explore Our Surroundings
          </h2>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <GalleryImage src="/images/baranti.webp" alt="Baranti Lake" />
          <GalleryImage src="/images/mithonDam.webp" alt="Mithon Dam" />
          <GalleryImage src="/images/flower.jpg" alt="Palash Flower" />
          <GalleryImage src="/images/1.jpg" alt="Ayodhya Hills" />
          <GalleryImage src="/images/ayodhya.webp" alt="Ayodhya Hills Scenery" />
          <GalleryImage src="/images/recep.jpg" alt="Reception" />
          <GalleryImage src="/images/service.jpg" alt="Guest Service" />
          <GalleryImage src="/images/palash.webp" alt="Palash Flowers" />
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link
            href="/gallery"
            className="bg-accent-500 hover:bg-accent-600 dark:bg-accent-400 dark:hover:bg-accent-500 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105"
          >
            View Full Gallery
          </Link>
        </div>
      </div>
    </section>
  );
};

export default GalleryPreview;