'use client';

import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import type { FC } from 'react';
import { useTheme } from './ThemeProvider';
import { useRouter } from 'next/navigation';

const Navbar: FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userInitial, setUserInitial] = useState<string | null>(null);
  const [isAvatarOpen, setIsAvatarOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const router = useRouter();
  const avatarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem('token');
      setIsAuthenticated(!!token);
      const userRaw = localStorage.getItem('user');
      if (userRaw) {
        try {
          const parsed = JSON.parse(userRaw);
          const name = typeof parsed === 'string' ? parsed : parsed.name ?? parsed.fullName ?? '';
          setUserInitial(name ? String(name).trim().charAt(0).toUpperCase() : null);
        } catch {
          // not JSON, assume plain string
          const name = userRaw;
          setUserInitial(name ? String(name).trim().charAt(0).toUpperCase() : null);
        }
      } else {
        setUserInitial(null);
      }
    };

    // Check on mount
    checkAuth();

    // Listen for storage changes (login/logout)
    window.addEventListener('storage', checkAuth);

    // Also listen for custom event from login page
    window.addEventListener('auth-change', checkAuth);

    return () => {
      window.removeEventListener('storage', checkAuth);
      window.removeEventListener('auth-change', checkAuth);
    };
  }, []);

  // close avatar menu on outside click
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (!avatarRef.current) return;
      if (!avatarRef.current.contains(e.target as Node)) {
        setIsAvatarOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  // keep document root class in sync with theme (persisted in your ThemeProvider)
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
  }, [theme]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsAuthenticated(false);
    setUserInitial(null);
    window.dispatchEvent(new Event('storage'));
    router.push('/');
  };

  const goTo = (path: string) => {
    setIsAvatarOpen(false);
    setIsMenuOpen(false);
    router.push(path);
  };

  return (
    <nav className="fixed w-full z-40">
      <div className="backdrop-blur-md bg-white/70 dark:bg-neutral-900/60 shadow-sm border-b border-neutral-200 dark:border-neutral-800">
        <div className="container mx-auto px-6 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Link href={isAuthenticated ? "/home" : "/login"}>
                <div className="flex flex-col text-left">
                  <span className="text-2xl font-extrabold text-neutral-900 dark:text-neutral-50">
                    Kingsukh
                  </span>
                  <span className="text-xs font-medium text-neutral-600 dark:text-neutral-400 -mt-0.5">
                    Guest House
                  </span>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center space-x-6">
              {/* Main site navigation - always visible */}
              <Link href="/home" className="relative nav-underline text-neutral-700 dark:text-neutral-200 font-medium">
                Home
              </Link>
              <Link href="/about" className="relative nav-underline text-neutral-700 dark:text-neutral-200 font-medium">
                About
              </Link>
              <Link href="/services" className="relative nav-underline text-neutral-700 dark:text-neutral-200 font-medium">
                Services
              </Link>
              <Link href="/rooms" className="relative nav-underline text-neutral-700 dark:text-neutral-200 font-medium">
                Rooms
              </Link>
              <Link href="/gallery" className="relative nav-underline text-neutral-700 dark:text-neutral-200 font-medium">
                Gallery
              </Link>
              <Link href="/location" className="relative nav-underline text-neutral-700 dark:text-neutral-200 font-medium">
                Location
              </Link>
              <Link href="/plan" className="relative nav-underline text-neutral-700 dark:text-neutral-200 font-medium">
                Plan
              </Link>
              <Link href="/contact" className="relative nav-underline text-neutral-700 dark:text-neutral-200 font-medium">
                Contact
              </Link>

              {/* Theme Toggle Button */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full border border-neutral-200 dark:border-neutral-700 bg-white/60 dark:bg-neutral-800/60 text-neutral-700 dark:text-neutral-200 hover:scale-105 transition-transform"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                  </svg>
                )}
              </button>

              {/* Booking CTA - goes to dedicated request booking page */}
              <button
                onClick={() => goTo('/request-booking')}
                className="bg-accent-500 hover:bg-accent-600 dark:bg-accent-400 dark:hover:bg-accent-500 text-white font-bold py-2 px-4 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105"
              >
                Book Now
              </button>

              {/* Avatar dropdown when authenticated */}
              {isAuthenticated ? (
                <div className="relative" ref={avatarRef}>
                  <button
                    onClick={() => setIsAvatarOpen(!isAvatarOpen)}
                    aria-haspopup="true"
                    aria-expanded={isAvatarOpen}
                    className="h-10 w-10 rounded-full bg-accent-400 text-white font-semibold flex items-center justify-center focus:outline-none"
                    title="User menu"
                  >
                    {userInitial ?? 'U'}
                  </button>

                  {isAvatarOpen && (
                    <div className="absolute right-0 mt-2 w-44 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg shadow-lg py-1 z-50">
                      <button
                        onClick={() => goTo('/dashboard')}
                        className="w-full text-left px-4 py-2 text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                      >
                        Dashboard
                      </button>
                      <button
                        onClick={() => goTo('/profile')}
                        className="w-full text-left px-4 py-2 text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                      >
                        Profile
                      </button>
                      <button
                        onClick={() => goTo('/booking')}
                        className="w-full text-left px-4 py-2 text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                      >
                        My Bookings
                      </button>
                      <div className="border-t border-neutral-100 dark:border-neutral-800 my-1" />
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                      >
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <Link href="/login" className="text-neutral-700 dark:text-neutral-200 transition-colors duration-300 font-medium px-4 py-2 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800">
                    Login
                  </Link>
                  <Link href="/signup" className="bg-accent-500 hover:bg-accent-600 dark:bg-accent-400 dark:hover:bg-accent-500 text-white font-bold py-2 px-4 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105">
                    Sign Up
                  </Link>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center md:hidden space-x-2">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full border border-neutral-200 dark:border-neutral-700 bg-white/60 dark:bg-neutral-800/60 text-neutral-700 dark:text-neutral-200"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                  </svg>
                )}
              </button>

              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-neutral-700 dark:text-neutral-200 focus:outline-none p-2"
                aria-label="Toggle menu"
              >
                {isMenuOpen ? (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu - animated max-height + opacity */}
        <div
          className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 origin-top`}
          style={{
            maxHeight: isMenuOpen ? 420 : 0,
            opacity: isMenuOpen ? 1 : 0,
          }}
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white/70 dark:bg-neutral-900/60 border-t border-neutral-200 dark:border-neutral-800">
            {/* Main navigation - always visible on mobile */}
            <Link href="/home" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800">
              Home
            </Link>
            <Link href="/about" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800">
              About
            </Link>
            <Link href="/services" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800">
              Services
            </Link>
            <Link href="/rooms" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800">
              Rooms
            </Link>
            <Link href="/gallery" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800">
              Gallery
            </Link>
            <Link href="/location" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800">
              Location
            </Link>
            <Link href="/plan" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800">
              Plan
            </Link>
            <Link href="/contact" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800">
              Contact
            </Link>

            {/* Auth-only actions */}
            {isAuthenticated && (
              <>
                <Link href="/dashboard" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800">
                  Dashboard
                </Link>
                <Link href="/profile" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800">
                  Profile
                </Link>
                <button
                  onClick={() => {
                    goTo('/booking');
                    setIsMenuOpen(false);
                  }}
                  className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-white bg-accent-500 hover:bg-accent-600 dark:bg-accent-400 dark:hover:bg-accent-500"
                >
                  My Bookings
                </button>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsMenuOpen(false);
                  }}
                  className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                >
                  Logout
                </button>
              </>
            )}
            {!isAuthenticated && (
              <>
                <Link href="/login" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800">
                  Login
                </Link>
                <Link href="/signup" onClick={() => setIsMenuOpen(false)} className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-white bg-accent-500 hover:bg-accent-600 dark:bg-accent-400 dark:hover:bg-accent-500">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;