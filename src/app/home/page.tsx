import Hero from '@/components/Hero';
import AboutUs from '@/components/AboutUs';
import RoomsPreview from '@/components/RoomsPreview';
import GalleryPreview from '@/components/GalleryPreview';
import BookingForm from '@/components/BookingForm';
import FAQSection from '@/components/FAQSection';
import ContactForm from '@/components/ContactForm';

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutUs />
      <RoomsPreview />
      <GalleryPreview />

      <section className="bg-neutral-50 dark:bg-neutral-950 py-16 md:py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <span className="font-semibold text-accent-500 dark:text-accent-400 uppercase">
              Ready to Stay?
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-neutral-50 mt-2">
              Request Your Booking
            </h2>
          </div>
          <BookingForm />
        </div>
      </section>

      <section className="bg-white dark:bg-neutral-900 py-16 md:py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <span className="font-semibold text-accent-500 dark:text-accent-400 uppercase">
              Contact Us
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-neutral-50 mt-2">
              We&rsquo;d love to hear from you
            </h2>
          </div>
          <ContactForm />
        </div>
      </section>

      <FAQSection />
    </>
  );
}

