import { Suspense } from 'react';
import MyBookings from '../../components/MyBookings';

export default function BookingPage() {
  return (
    <div className="py-16 md:py-24 bg-neutral-50 dark:bg-neutral-950">
      <div className="container mx-auto px-6">
        {/* The Suspense boundary is required for components using useSearchParams */}
        <Suspense fallback={<div className="text-center py-10 text-neutral-600 dark:text-neutral-400">Loading search results...</div>}>
          <MyBookings />
        </Suspense>
      </div>
    </div>
  );
}