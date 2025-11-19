import Image from 'next/image';
import Link from 'next/link';

const facilities = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
    title: 'Comfortable Rooms',
    description: 'Well-furnished rooms with modern amenities, clean linens, and comfortable beds for a restful stay.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
      </svg>
    ),
    title: 'Free Wi-Fi',
    description: 'High-speed internet connectivity available throughout the property for your convenience.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
      </svg>
    ),
    title: 'Parking Facility',
    description: 'Secure on-site parking available for guests, free of charge.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: '24/7 Reception',
    description: 'Round-the-clock reception service to assist you with any queries or needs.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'Security',
    description: 'Safe and secure environment with CCTV surveillance for your peace of mind.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: 'Prime Location',
    description: 'Located beside Barshal Water Tank, close to major attractions and natural beauty spots.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Affordable Rates',
    description: 'Competitive pricing with value for money, making your stay budget-friendly.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Friendly Staff',
    description: 'Welcoming and helpful staff ready to make your stay memorable and comfortable.',
  },
];

const services = [
  {
    title: 'Room Service',
    description: 'In-room dining and housekeeping services available for your convenience.',
    image: '/images/service.jpg',
  },
  {
    title: 'Tour Guide Assistance',
    description: 'Get recommendations and assistance for exploring nearby attractions like Baranti Lake, Mithon Dam, and Ayodhya Hills.',
    image: '/images/baranti.webp',
  },
  {
    title: 'Meal Services',
    description: 'Delicious vegetarian and non-vegetarian meals prepared with fresh, local ingredients.',
    image: '/images/recep.jpg',
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] text-white overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/header.jpg"
            alt="Services Header"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        <div className="container mx-auto px-6 h-full flex flex-col justify-center relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-lg font-semibold uppercase tracking-wider text-accent-300">
              Our Services
            </span>
            <h1 className="text-4xl md:text-6xl font-bold my-4 leading-tight">
              Facilities & Services
            </h1>
            <p className="text-lg md:text-xl text-neutral-100">
              Experience comfort and convenience with our range of amenities and services
            </p>
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section className="bg-white dark:bg-neutral-900 py-16 md:py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <span className="font-semibold text-accent-500 dark:text-accent-400 uppercase">
              Facilities
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-neutral-50 mt-2">
              What We Offer
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 mt-4 max-w-2xl mx-auto">
              Our guest house is equipped with modern amenities to ensure a comfortable and enjoyable stay
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {facilities.map((facility, index) => (
              <div
                key={index}
                className="bg-neutral-50 dark:bg-neutral-800 p-6 rounded-lg shadow-lg dark:shadow-neutral-900/50 hover:shadow-xl dark:hover:shadow-neutral-900 transition-all duration-300 transform hover:-translate-y-2 ring-1 ring-neutral-200 dark:ring-neutral-700"
              >
                <div className="text-accent-500 dark:text-accent-400 mb-4">
                  {facility.icon}
                </div>
                <h3 className="text-xl font-bold text-neutral-900 dark:text-neutral-50 mb-2">
                  {facility.title}
                </h3>
                <p className="text-neutral-600 dark:text-neutral-400">
                  {facility.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-neutral-50 dark:bg-neutral-950 py-16 md:py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <span className="font-semibold text-accent-500 dark:text-accent-400 uppercase">
              Services
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-neutral-50 mt-2">
              Additional Services
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white dark:bg-neutral-800 rounded-lg shadow-xl dark:shadow-neutral-900/50 overflow-hidden transform transition-all duration-300 hover:scale-105 ring-1 ring-neutral-200 dark:ring-neutral-700"
              >
                <div className="relative w-full h-48">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-neutral-900 dark:text-neutral-50 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-neutral-600 dark:text-neutral-400">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-white dark:bg-neutral-900 py-16 md:py-24">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-neutral-50 mb-4">
            Ready to Experience Our Services?
          </h2>
          <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-8 max-w-2xl mx-auto">
            Book your stay now and enjoy all our facilities and services
          </p>
          <Link
            href="/booking"
            className="inline-block bg-accent-500 hover:bg-accent-600 dark:bg-accent-400 dark:hover:bg-accent-500 text-white font-bold py-3 px-8 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105"
          >
            Book Your Stay
          </Link>
        </div>
      </section>
    </>
  );
}

