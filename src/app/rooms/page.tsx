import RoomCard from '@/components/RoomCard';
import RecommendationQuiz from '@/components/RecommendationQuiz';
import Image from 'next/image';
import Link from 'next/link';

const rooms = [
  {
    imageUrl: '/images/large.jpg',
    title: 'Deluxe Lake View',
    description:
      'Spacious king bed, balcony facing Baranti Lake, premium linens, ensuite bath, complimentary breakfast.',
    amenities: ['King bed', 'Balcony', 'Air conditioning', 'Work desk', '24/7 room service'],
    price: 3000,
    paymentNote: 'Rates are indicative per night; payment is collected at the property.',
  },
  {
    imageUrl: '/images/room1.jpg',
    title: 'Standard Garden Suite',
    description:
      'Cozy queen bed with a seating nook, perfect for couples seeking comfort and access to the garden trail.',
    amenities: ['Queen bed', 'Garden access', 'Tea/coffee station', 'Smart TV', 'Daily housekeeping'],
    price: 2000,
    paymentNote: 'Rates are indicative per night; payment is collected at the property.',
  },
  {
    imageUrl: '/images/small.jpg',
    title: 'Economy Traveler Room',
    description:
      'Minimalist twin setup ideal for backpackers—clean, quiet, and steps away from the dining hall.',
    amenities: ['Twin beds', 'Ceiling fan', 'Shared balcony', 'High-speed Wi-Fi', 'Laundry access'],
    price: 1500,
    paymentNote: 'Rates are indicative per night; payment is collected at the property.',
  },
];

const quickFacts = [
  { label: 'Check-in', value: '12:00 PM' },
  { label: 'Check-out', value: '10:00 AM' },
  { label: 'Parking', value: 'Free on-site' },
  { label: 'Meals', value: 'Veg + Non-Veg' },
];

export default function RoomsPage() {
  return (
    <div className="bg-white text-gray-800">
      <section className="relative h-[55vh] min-h-[360px] flex items-center justify-center overflow-hidden">
        <Image
          src="/images/service.jpg"
          alt="Rooms hero"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 text-center px-6">
          <p className="text-yellow-400 font-semibold uppercase tracking-[0.3em]">Stay With Us</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mt-4">Rooms & Suites</h1>
          <p className="text-lg text-gray-100 mt-3 max-w-2xl mx-auto">
            Choose from handcrafted spaces that bring Baranti’s calm right to your window.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-f7f3e8">
        <div className="container mx-auto px-6">
          <div className="grid gap-10 lg:grid-cols-2 items-center mb-16">
            <div>
              <span className="font-semibold text-yellow-600 uppercase">Comfort Meets Nature</span>
              <h2 className="text-3xl font-bold mt-4 mb-6">
                Tailored experiences for families, solo travelers, and weekend explorers.
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Each room is designed with handcrafted furniture, locally sourced fabrics, and large
                windows to bring in the hills’ morning light. Whether you need work-friendly desks or
                a hammock-ready balcony, we’ve got you covered.
              </p>
              <div className="mt-6">
                <RecommendationQuiz />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {quickFacts.map((fact) => (
                <div key={fact.label} className="bg-white rounded-2xl shadow p-6 text-center">
                  <p className="text-sm uppercase tracking-wide text-gray-500">{fact.label}</p>
                  <p className="text-2xl font-bold text-yellow-600 mt-2">{fact.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {rooms.map(({ amenities, ...card }) => (
              <div key={card.title} className="flex flex-col">
                <RoomCard {...card} />
                <div className="bg-white border border-gray-100 border-t-0 rounded-b-lg p-6">
                  <p className="text-sm font-semibold text-gray-500 uppercase mb-3">Amenities</p>
                  <ul className="space-y-2 text-gray-600 text-sm">
                    {amenities.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="text-yellow-500">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="relative h-80 md:h-96 rounded-3xl overflow-hidden shadow-2xl">
              <Image src="/images/out.jpg" alt="Veranda view" fill className="object-cover" />
            </div>
            <div className="space-y-6">
              <span className="font-semibold text-yellow-600 uppercase">Why Guests Love Us</span>
              <h2 className="text-3xl font-bold">
                Quiet verandas, sunrise chai, and curated activities.
              </h2>
              <p className="text-gray-600">
                Beyond the room, your stay includes guided morning walks, bonfire evenings, and access
                to our travel desk for Purulia itineraries. Ask about custom décor for celebrations or
                corporate retreats.
              </p>
              <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                <div className="p-4 rounded-xl bg-f7f3e8">24/7 assistance</div>
                <div className="p-4 rounded-xl bg-f7f3e8">Meals on request</div>
                <div className="p-4 rounded-xl bg-f7f3e8">Local transport help</div>
                <div className="p-4 rounded-xl bg-f7f3e8">Custom décor setup</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-f7f3e8 text-center">
        <div className="container mx-auto px-6">
          <p className="text-sm font-semibold uppercase text-yellow-600 tracking-[0.2em]">
            Book Your Stay
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-6">
            Ready to wake up to Baranti’s sunrise?
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Let us know your travel dates, and we’ll confirm availability with exclusive seasonal
            offers for direct bookings.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/booking"
              className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-3 px-6 rounded-lg shadow transition-colors"
            >
              Check Availability
            </Link>
            <Link
              href="/contact"
              className="border border-gray-300 text-gray-800 hover:text-yellow-600 hover:border-yellow-600 font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              Talk To A Host
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

