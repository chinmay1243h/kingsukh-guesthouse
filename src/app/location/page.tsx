import Link from 'next/link';

export default function LocationPage() {
  return (
    <div className="py-16 md:py-24 bg-neutral-50 dark:bg-neutral-950">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-12">
          <span className="font-semibold text-accent-500 dark:text-accent-400 uppercase tracking-[0.2em]">
            Location
          </span>
          <h1 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-neutral-50 mt-2">
            How to Reach King Sukh Guest House
          </h1>
          <p className="text-lg text-neutral-600 dark:text-neutral-400 mt-4 max-w-2xl mx-auto">
            Escape to the peaceful hills and lakes of Baranti in Purulia. Use the map below and our travel guide to
            easily plan your route to King Sukh Guest House.
          </p>
        </div>

        {/* Map */}
        <div className="mb-12">
          <div className="relative w-full overflow-hidden rounded-xl shadow-lg border border-neutral-200 dark:border-neutral-800">
            <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3681.2226514211755!2d86.865!3d23.598!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sKing%20Sukh%20Guest%20House!5e0!3m2!1sen!2sin!4v1700000000000"
                title="King Sukh Guest House Location"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full border-0"
              />
            </div>
          </div>
          <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-400 text-center">
            Tap on the map to open directions in Google Maps on your device.
          </p>
          <div className="mt-3 flex justify-center">
            <a
              href="https://www.google.com/maps/dir//Kingsukh+Guest+House+beside+Barshal+Water+Tank+Manpur,+Barhanti,+West+Bengal+723156/@23.5863324,86.8597904,3070m/data=!3m1!1e3!4m8!4m7!1m0!1m5!1m1!1s0x39f6e3fdd3ff9ebb:0x517a57e3f93c1807!2m2!1d86.8597904!2d23.5863324?entry=ttu&g_ep=EgoyMDI1MTExNy4wIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-5 py-2 rounded-full bg-accent-500 hover:bg-accent-600 dark:bg-accent-400 dark:hover:bg-accent-500 text-white text-sm font-semibold shadow-md transition-colors"
            >
              Open in Google Maps
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* How to reach */}
          <div className="bg-white dark:bg-neutral-900 rounded-xl shadow-md border border-neutral-200 dark:border-neutral-800 p-6 md:p-8">
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-50 mb-1">
              How to Reach
            </h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-4">
              A quick guide to the easiest ways to arrive at King Sukh Guest House.
            </p>
            <ul className="space-y-3 text-neutral-700 dark:text-neutral-300 text-sm md:text-base">
              <li>
                <span className="font-semibold">By Train:</span> The nearest major railway station is <span className="font-medium">Adra Junction</span>.
                From there, you can hire a car or take local transport towards Baranti / Manpur.
              </li>
              <li>
                <span className="font-semibold">By Road:</span> Convenient road connectivity from Kolkata, Asansol, and Durgapur.
                Search for <span className="font-medium">&quot;King Sukh Guest House, Baranti&quot;</span> in Google Maps and follow the route.
              </li>
              <li>
                <span className="font-semibold">Nearby Landmark:</span> Located beside <span className="font-medium">Barshal Water Tank</span> in Manpur, Barhanti.
              </li>
            </ul>
          </div>

          {/* Nearby attractions */}
          <div className="bg-white dark:bg-neutral-900 rounded-xl shadow-md border border-neutral-200 dark:border-neutral-800 p-6 md:p-8">
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-50 mb-1">
              Nearby Attractions
            </h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-4">
              Explore these beautiful spots around King Sukh Guest House during your stay.
            </p>
            <ul className="space-y-3 text-neutral-700 dark:text-neutral-300 text-sm md:text-base list-disc list-inside">
              <li>
                <span className="font-semibold">Baranti Lake:</span> Scenic reservoir surrounded by lush hills; perfect for sunsets and photography.
              </li>
              <li>
                <span className="font-semibold">Mithon Dam:</span> One of the oldest dams in the region, popular for its vast water view and peaceful ambience.
              </li>
              <li>
                <span className="font-semibold">Garh Panchakot:</span> Historic ruins at the foothills, combining heritage and natural beauty.
              </li>
              <li>
                <span className="font-semibold">Joychandi Pahar:</span> Famous hill and temple spot, great for a short trek and panoramic views.
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center px-6 py-3 rounded-full bg-accent-500 hover:bg-accent-600 dark:bg-accent-400 dark:hover:bg-accent-500 text-white font-semibold shadow-lg transition-colors"
          >
            Contact Us for More Travel Help
          </Link>
        </div>
      </div>
    </div>
  );
}
