import BookingForm from '../../components/BookingForm';

export default function RequestBookingPage() {
  return (
    <div className="py-16 md:py-24 bg-neutral-50 dark:bg-neutral-950">
      <div className="container mx-auto px-6">
        <BookingForm />
      </div>
    </div>
  );
}
