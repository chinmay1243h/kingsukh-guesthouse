'use client';

import { useState } from 'react';
import Image from 'next/image';

// All available gallery images
const galleryImages = [
  { src: '/images/baranti.webp', alt: 'Baranti Lake', category: 'nature' },
  { src: '/images/mithonDam.webp', alt: 'Mithon Dam', category: 'nature' },
  { src: '/images/flower.jpg', alt: 'Palash Flower', category: 'nature' },
  { src: '/images/1.jpg', alt: 'Ayodhya Hills', category: 'nature' },
  { src: '/images/ayodhya.webp', alt: 'Ayodhya Hills Scenery', category: 'nature' },
  { src: '/images/palash.webp', alt: 'Palash Flowers', category: 'nature' },
  { src: '/images/recep.jpg', alt: 'Reception Area', category: 'facility' },
  { src: '/images/service.jpg', alt: 'Guest Service', category: 'facility' },
  { src: '/images/room1.jpg', alt: 'Guest Room', category: 'rooms' },
  { src: '/images/large.jpg', alt: 'Deluxe Room', category: 'rooms' },
  { src: '/images/small.jpg', alt: 'Economy Room', category: 'rooms' },
  { src: '/images/out.jpg', alt: 'Guest House Exterior', category: 'facility' },
  { src: '/images/header.jpg', alt: 'Guest House View', category: 'facility' },
];

const categories = ['all', 'nature', 'rooms', 'facility'];

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const filteredImages = selectedCategory === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory);

  const openLightbox = (index: number) => {
    setSelectedImage(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const navigateImage = (direction: 'prev' | 'next') => {
    if (selectedImage === null) return;
    const currentIndex = filteredImages.findIndex(
      (_, idx) => idx === selectedImage
    );
    if (direction === 'prev') {
      setSelectedImage(currentIndex > 0 ? currentIndex - 1 : filteredImages.length - 1);
    } else {
      setSelectedImage(currentIndex < filteredImages.length - 1 ? currentIndex + 1 : 0);
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] text-white overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/header.jpg"
            alt="Gallery Header"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        <div className="container mx-auto px-6 h-full flex flex-col justify-center relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-lg font-semibold uppercase tracking-wider text-yellow-400">
              Photo Gallery
            </span>
            <h1 className="text-4xl md:text-6xl font-bold my-4 leading-tight">
              Explore Our Beautiful Guest House
            </h1>
            <p className="text-lg md:text-xl">
              Discover the serene beauty of Baranti hills, our comfortable rooms, and warm hospitality
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="bg-white py-16 md:py-24">
        <div className="container mx-auto px-6">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-yellow-500 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>

          {/* Image Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredImages.map((image, index) => (
              <div
                key={index}
                onClick={() => openLightbox(index)}
                className="relative w-full h-64 rounded-lg shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer group"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover group-hover:brightness-110"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                  <svg
                    className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
                    />
                  </svg>
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                  <p className="text-white font-semibold text-sm">{image.alt}</p>
                </div>
              </div>
            ))}
          </div>

          {filteredImages.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No images found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white hover:text-yellow-400 transition-colors z-10"
            aria-label="Close"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              navigateImage('prev');
            }}
            className="absolute left-4 text-white hover:text-yellow-400 transition-colors z-10"
            aria-label="Previous"
          >
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              navigateImage('next');
            }}
            className="absolute right-4 text-white hover:text-yellow-400 transition-colors z-10"
            aria-label="Next"
          >
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <div
            className="relative max-w-7xl max-h-[90vh] w-full h-full"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={filteredImages[selectedImage].src}
              alt={filteredImages[selectedImage].alt}
              fill
              className="object-contain"
              sizes="90vw"
              priority
            />
            <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white p-4 text-center">
              <p className="text-lg font-semibold">{filteredImages[selectedImage].alt}</p>
              <p className="text-sm text-gray-300 mt-1">
                {selectedImage + 1} of {filteredImages.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

