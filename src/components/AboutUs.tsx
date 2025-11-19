import type { FC } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const AboutUs: FC = () => {
  return (
    <section className="bg-white dark:bg-neutral-900 py-16 md:py-24">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* Image Column */}
          <div className="relative w-full h-64 md:h-96 rounded-lg shadow-xl overflow-hidden ring-1 ring-neutral-200 dark:ring-neutral-800">
            <Image
              src="/images/out.jpg"
              alt="King Sukh Guest House exterior"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>

          {/* Text Content Column */}
          <div className="text-neutral-900 dark:text-neutral-100">
            <span className="font-semibold text-accent-500 dark:text-accent-400 uppercase">
              About Us
            </span>
            <h2 className="text-3xl md:text-4xl font-bold my-4 text-neutral-900 dark:text-neutral-50">
              Welcome to King Sukh Guest House
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-6">
              Located in the heart of the serene Baranti hills, King Sukh Guest House
              offers a perfect blend of comfort and nature. Our mission is to
              provide a memorable and peaceful stay for all our guests.
            </p>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-8">
              Whether you are here for a weekend getaway or a longer retreat,
              our friendly staff and modern amenities will make you feel right at home.
            </p>
            <Link
              href="/about"
              className="bg-accent-500 hover:bg-accent-600 dark:bg-accent-400 dark:hover:bg-accent-500 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              Learn More
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutUs;