import ContactForm from '../../components/ContactForm';
import Image from 'next/image';
import Link from 'next/link';

export default function ContactPage() {
  return (
    <div className="py-16 md:py-24 bg-neutral-50 dark:bg-neutral-950">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <span className="font-semibold text-accent-500 dark:text-accent-400 uppercase">
            Get In Touch
          </span>
          <h1 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-neutral-50 mt-2">
            Contact Us
          </h1>
          <p className="text-lg text-neutral-600 dark:text-neutral-400 mt-4 max-w-2xl mx-auto">
            We had love to hear from you. Reach out to us for bookings, inquiries, or any assistance you need.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Contact Info Card */}
          <div className="bg-gradient-to-br from-accent-500 to-accent-600 dark:from-accent-600 dark:to-accent-700 p-8 rounded-lg shadow-xl text-white">
            <h2 className="text-3xl font-bold mb-6">Contact Info</h2>
            
            <div className="space-y-6">
              {/* Address */}
              <div className="flex items-start gap-4">
                <svg className="w-6 h-6 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div>
                  <p className="font-semibold mb-1">Address</p>
                  <p className="text-white/90">
                    Beside Barshal Water Tank,<br />
                    Manpur, Barhanti,<br />
                    West Bengal 723156
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-4">
                <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <div>
                  <p className="font-semibold mb-1">Email</p>
                  <a href="mailto:kkghosh0099@gmail.com" className="text-white/90 hover:text-white transition-colors">
                    kkghosh0099@gmail.com
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-4">
                <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <div>
                  <p className="font-semibold mb-1">Phone</p>
                  <a href="tel:+919007062180" className="text-white/90 hover:text-white transition-colors">
                    +91 9007062180
                  </a>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="pt-4 flex flex-wrap gap-3">
                <a
                  href="tel:+919007062180"
                  className="inline-flex items-center px-4 py-2 rounded-full bg-white text-accent-600 font-semibold text-sm shadow-sm hover:bg-accent-50 transition-colors"
                >
                  Call Now
                </a>
                <a
                  href="https://wa.me/919007062180?text=Hi%2C%20I%20would%20like%20to%20know%20about%20room%20availability%20at%20King%20Sukh%20Guest%20House."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2 rounded-full bg-emerald-500 text-white font-semibold text-sm shadow-sm hover:bg-emerald-600 transition-colors"
                >
                  WhatsApp Us
                </a>
              </div>

              {/* Social Media */}
              <div className="pt-4 border-t border-white/20">
                <p className="font-semibold mb-4">Follow Us</p>
                <div className="flex gap-4">
                  <Link href="#" className="opacity-90 hover:opacity-100 transition-opacity hover:scale-110 transform">
                    <Image src="/images/facebook.png" alt="Facebook" width={32} height={32} className="brightness-0 invert" />
                  </Link>
                  <Link href="#" className="opacity-90 hover:opacity-100 transition-opacity hover:scale-110 transform">
                    <Image src="/images/instagram.png" alt="Instagram" width={32} height={32} className="brightness-0 invert" />
                  </Link>
                  <Link href="#" className="opacity-90 hover:opacity-100 transition-opacity hover:scale-110 transform">
                    <Image src="/images/twitter.png" alt="Twitter" width={32} height={32} className="brightness-0 invert" />
                  </Link>
                  <Link href="#" className="opacity-90 hover:opacity-100 transition-opacity hover:scale-110 transform">
                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <ContactForm />
          </div>
        </div>

        {/* Google Maps Location */}
        <div className="max-w-6xl mx-auto mt-12">
          <h2 className="text-2xl md:text-3xl font-bold text-neutral-900 dark:text-neutral-50 mb-4 text-center">
            Find Us on Google Maps
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 mb-6 text-center max-w-2xl mx-auto">
            King Sukh Guest House is located near Barshal Water Tank in Barhanti, West Bengal. Use the map below to
            get directions directly in Google Maps.
          </p>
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
          <div className="mt-4 flex justify-center">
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
      </div>
    </div>
  );
}


