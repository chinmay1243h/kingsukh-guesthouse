'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  createdAt: string;
}

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }

    // Get user data from localStorage (stored during login)
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    } else {
      // If not in localStorage, fetch from API
      fetchUserData(token);
    }
    setLoading(false);
  }, [router]);

  const fetchUserData = async (token: string) => {
    try {
      const response = await fetch('/api/auth/me', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const userData = await response.json();
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    // Dispatch event to update navbar
    window.dispatchEvent(new Event('storage'));
    router.push('/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 flex items-center justify-center">
        <div className="text-neutral-600 dark:text-neutral-400">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white dark:bg-neutral-800 rounded-lg shadow-xl p-8">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-neutral-900 dark:text-neutral-50">
              My Profile
            </h1>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-md transition-colors"
            >
              Logout
            </button>
          </div>

          {user && (
            <div className="space-y-6">
              {/* Profile Header */}
              <div className="flex items-center gap-6 pb-6 border-b border-neutral-200 dark:border-neutral-700">
                <div className="w-20 h-20 rounded-full bg-accent-500 dark:bg-accent-400 flex items-center justify-center text-white text-2xl font-bold">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-neutral-900 dark:text-neutral-50">
                    {user.name}
                  </h2>
                  <p className="text-neutral-600 dark:text-neutral-400">{user.email}</p>
                </div>
              </div>

              {/* About Me Section */}
              <div>
                <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-50 mb-4">
                  About Me
                </h3>
                <div className="bg-neutral-50 dark:bg-neutral-900 rounded-lg p-6 space-y-4">
                  <div className="flex items-start gap-4">
                    <svg className="w-6 h-6 text-accent-500 dark:text-accent-400 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    <div>
                      <p className="text-sm font-semibold text-neutral-600 dark:text-neutral-400 mb-1">Full Name</p>
                      <p className="text-lg text-neutral-900 dark:text-neutral-50">{user.name}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <svg className="w-6 h-6 text-accent-500 dark:text-accent-400 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <div>
                      <p className="text-sm font-semibold text-neutral-600 dark:text-neutral-400 mb-1">Email Address</p>
                      <p className="text-lg text-neutral-900 dark:text-neutral-50">{user.email}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <svg className="w-6 h-6 text-accent-500 dark:text-accent-400 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <div>
                      <p className="text-sm font-semibold text-neutral-600 dark:text-neutral-400 mb-1">Phone Number</p>
                      <p className="text-lg text-neutral-900 dark:text-neutral-50">{user.phone}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <svg className="w-6 h-6 text-accent-500 dark:text-accent-400 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <div>
                      <p className="text-sm font-semibold text-neutral-600 dark:text-neutral-400 mb-1">Member Since</p>
                      <p className="text-lg text-neutral-900 dark:text-neutral-50">
                        {new Date(user.createdAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="pt-6 border-t border-neutral-200 dark:border-neutral-700">
                <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-50 mb-4">
                  Quick Actions
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Link
                    href="/booking"
                    className="p-4 bg-accent-500 hover:bg-accent-600 dark:bg-accent-400 dark:hover:bg-accent-500 text-white rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105"
                  >
                    <h4 className="font-semibold mb-1">Book a Room</h4>
                    <p className="text-sm text-white/90">Make a new booking</p>
                  </Link>

                  <Link
                    href="/dashboard"
                    className="p-4 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <h4 className="font-semibold text-neutral-900 dark:text-neutral-50 mb-1">Dashboard</h4>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">View your bookings</p>
                  </Link>
                </div>
              </div>

              {/* Back to Home */}
              <div className="pt-6 border-t border-neutral-200 dark:border-neutral-700">
                <Link
                  href="/home"
                  className="text-accent-500 dark:text-accent-400 hover:text-accent-600 dark:hover:text-accent-300"
                >
                  ← Back to home
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

