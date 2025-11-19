'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function DashboardPage() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white dark:bg-neutral-800 rounded-lg shadow-lg p-8">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-neutral-900 dark:text-neutral-50">
              Dashboard
            </h1>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-md transition-colors"
            >
              Logout
            </button>
          </div>

          <div className="space-y-6">
            <div className="p-6 bg-neutral-50 dark:bg-neutral-900 rounded-lg">
              <h2 className="text-xl font-semibold text-neutral-900 dark:text-neutral-50 mb-4">
                Welcome to your dashboard!
              </h2>
              <p className="text-neutral-600 dark:text-neutral-400">
                This is your personal dashboard. You can manage your bookings, view your profile, and more.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Link
                href="/request-booking"
                className="p-6 bg-accent-500 hover:bg-accent-600 dark:bg-accent-400 dark:hover:bg-accent-500 text-white rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105"
              >
                <h3 className="text-xl font-semibold mb-2">Book a Room</h3>
                <p className="text-white/90">Make a new booking for your stay</p>
              </Link>

              <Link
                href="/booking"
                className="p-6 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105"
              >
                <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-50 mb-2">
                  My Bookings
                </h3>
                <p className="text-neutral-600 dark:text-neutral-400">
                  View and manage your existing bookings
                </p>
              </Link>
            </div>

            <div className="pt-2">
              <Link
                href="/admin/bookings"
                className="text-sm text-neutral-600 dark:text-neutral-400 hover:text-accent-500 dark:hover:text-accent-400 underline"
              >
                Go to admin bookings (owner)
              </Link>
              <div className="mt-1">
                <Link
                  href="/admin/messages"
                  className="text-sm text-neutral-600 dark:text-neutral-400 hover:text-accent-500 dark:hover:text-accent-400 underline"
                >
                  View contact messages (owner)
                </Link>
              </div>
            </div>

            <div className="pt-6 border-t border-neutral-200 dark:border-neutral-700">
              <Link
                href="/home"
                className="text-accent-500 dark:text-accent-400 hover:text-accent-600 dark:hover:text-accent-300"
              >
                ← Back to home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

