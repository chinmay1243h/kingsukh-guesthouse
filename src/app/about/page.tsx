import Image from 'next/image';
import Link from 'next/link';
import AboutUs from '@/components/AboutUs';

const highlights = [
  { label: 'Years Hosting', value: '12+' },
  { label: 'Happy Guests', value: '4,500+' },
  { label: 'Rooms & Suites', value: '18' },
  { label: 'Avg. Rating', value: '4.8/5' },
];

const values = [
  {
    title: 'Warm Hospitality',
    description:
      "Guests arrive as visitors but leave as friends—our team focuses on genuine care and personal touches.",
  },
  {
    title: 'Immersive Nature',
    description:
      'Wake up to Baranti Lake and Ayodhya Hills; we protect the environment and promote mindful travel.',
  },
  {
    title: 'Local Experiences',
    description:
      'From folk art to food trails, we partner with local experts so you can explore Purulia authentically.',
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white text-gray-800">
      <section className="relative h-[55vh] min-h-[360px] flex items-center justify-center overflow-hidden">
        <Image
          src="/images/header.jpg"
          alt="King Sukh Guest House"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center px-6">
          <p className="text-yellow-400 font-semibold uppercase tracking-[0.3em]">
            Our Story
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mt-4">
            About King Sukh Guest House
          </h1>
          <p className="text-lg text-gray-100 mt-3 max-w-2xl mx-auto">
            Rooted in Baranti, crafted for travelers who crave nature, culture, and comfort.
          </p>
        </div>
      </section>

      <AboutUs />

      <section className="py-16 md:py-24 bg-f7f3e8">
        <div className="container mx-auto px-6">
          <div className="grid gap-10 lg:grid-cols-2 items-center">
            <div>
              <span className="font-semibold text-yellow-600 uppercase">Our Mission</span>
              <h2 className="text-3xl font-bold mt-4 mb-6">
                Creating slow, meaningful journeys around the Baranti hills.
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                We started as a family-run retreat to keep the calm spirit of the hills alive.
                Every upgrade we make—solar power, organic meals, guided village walks—is meant to
                deepen your connection to this place and support the people who live here.
              </p>
              <div className="grid grid-cols-2 gap-6">
                {highlights.map((item) => (
                  <div key={item.label} className="bg-white rounded-xl shadow p-6 text-center">
                    <p className="text-3xl font-bold text-yellow-600">{item.value}</p>
                    <p className="text-sm uppercase tracking-wide text-gray-500 mt-2">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative h-80 md:h-96 rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/images/recep.jpg"
                alt="Guest house interior"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="font-semibold text-yellow-600 uppercase">Our Values</span>
            <h2 className="text-3xl md:text-4xl font-bold my-4">
              Hospitality inspired by local culture.
            </h2>
            <p className="text-gray-600">
              Every stay is curated by locals who know the hills, the trails, and the stories that make
              Purulia special.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {values.map((value) => (
              <div key={value.title} className="p-8 rounded-2xl border border-gray-100 shadow-sm">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">{value.title}</h3>
                <p className="text-gray-600 text-base leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-f7f3e8">
        <div className="container mx-auto px-6 text-center">
          <p className="text-sm font-semibold uppercase text-yellow-600 tracking-[0.2em]">
            Visit Us
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-6">
            Ready to plan your stay in Baranti?
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-10">
            Tell us about your dates and interests—we’ll craft the perfect itinerary with room
            suggestions, local experiences, and travel tips.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/booking"
              className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-3 px-6 rounded-lg shadow transition-colors"
            >
              Start Booking
            </Link>
            <Link
              href="/contact"
              className="border border-gray-300 text-gray-800 hover:text-yellow-600 hover:border-yellow-600 font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              Talk To Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

