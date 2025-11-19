'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';

interface Booking {
  id: string;
  name: string;
  email: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  roomType: string;
  price?: number;
   paymentMethod?: string;
   paymentStatus?: string;
  createdAt: string;
}

const MyBookings = () => {
  const searchParams = useSearchParams();
  const email = searchParams.get('email');
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        setLoading(true);
        setError(null);
        const url = email
          ? `/api/booking?email=${encodeURIComponent(email)}`
          : '/api/booking';
        const res = await fetch(url);
        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error(data.message || 'Failed to load bookings');
        }
        const data = await res.json();
        setBookings(data.bookings ?? []);
      } catch (err: unknown) {
        if (err instanceof Error) setError(err.message);
        else setError('Something went wrong while loading bookings');
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [email]);

  return (
    <div className="mt-10 max-w-3xl mx-auto bg-white dark:bg-neutral-900 rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-semibold mb-4 text-neutral-900 dark:text-neutral-50 text-center">
        My Bookings
      </h2>

      {loading && (
        <p className="text-center text-neutral-600 dark:text-neutral-300">Loading bookings...</p>
      )}

      {error && (
        <p className="text-center text-red-600 dark:text-red-400 text-sm mb-4">{error}</p>
      )}

      {!loading && !error && bookings.length === 0 && (
        <p className="text-center text-neutral-600 dark:text-neutral-300 text-sm">
          You don&apos;t have any bookings yet.
        </p>
      )}

      {!loading && !error && bookings.length > 0 && (
        <div className="space-y-4">
          {bookings.map((b) => (
            <div
              key={b.id}
              className="border border-neutral-200 dark:border-neutral-700 rounded-md p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3"
            >
              <div>
                <p className="font-semibold text-neutral-900 dark:text-neutral-50">
                  {b.roomType}
                </p>
                <p className="text-sm text-neutral-600 dark:text-neutral-300">
                  {new Date(b.checkIn).toLocaleDateString()} 
                  {' - '}
                  {new Date(b.checkOut).toLocaleDateString()} ({b.guests} guest{b.guests > 1 ? 's' : ''})
                </p>
                {typeof b.price === 'number' && (
                  <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100 mt-1">
                    Total: ₹{b.price.toLocaleString('en-IN')}
                  </p>
                )}
                {(b.paymentMethod || b.paymentStatus) && (
                  <p className="text-xs text-neutral-600 dark:text-neutral-300 mt-1">
                    {b.paymentMethod && <span>Payment: {b.paymentMethod}</span>}
                    {b.paymentMethod && b.paymentStatus && <span> · </span>}
                    {b.paymentStatus && <span>Status: {b.paymentStatus}</span>}
                  </p>
                )}
              </div>
              <div className="text-xs text-neutral-500 dark:text-neutral-400 text-right">
                Booked on {new Date(b.createdAt).toLocaleDateString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookings;
