import type { FC } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const Hero: FC = () => {
  return (
    <div className="relative h-[85vh] min-h-[500px] text-white overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/ayodhya.webp"
          alt="Ayodhya background"
          fill
          priority
          className="object-cover object-center"
        />
        {/* Overlay */}
        {/* This adds a dark, semi-transparent layer over the image to make text readable */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 h-full flex flex-col justify-center relative z-10">
        <div className="max-w-2xl text-left">
          <span className="text-lg font-semibold uppercase tracking-wider text-accent-300">
            Simple - Unique - Friendly
          </span>
          <h1 className="text-4xl md:text-6xl font-bold my-4 leading-tight">
            Make Yourself At Home In Our <span className="text-accent-400">Guest House.</span>
          </h1>
          <p className="text-lg md:text-xl mb-8 text-neutral-100">
            Experience the tranquility of the Baranti hills, surrounded by
            nature, comfort, and warm hospitality.
          </p>
          <Link
            href="/booking"
            className="bg-accent-500 hover:bg-accent-600 dark:bg-accent-400 dark:hover:bg-accent-500 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105"
          >
            Book Your Stay
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Hero;