import type { FC } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const Footer: FC = () => {
  return (
    <footer className="bg-neutral-900 dark:bg-neutral-950 text-neutral-300 dark:text-neutral-400 pt-16 pb-8 border-t border-neutral-800 dark:border-neutral-900">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          {/* Column 1: About */}
          <div>
            <h3 className="text-xl font-bold text-neutral-50 dark:text-neutral-100 mb-4">
              King Sukh Guest House
            </h3>
            <p className="text-neutral-400 dark:text-neutral-500">
              Your home away from home in the beautiful Baranti hills. 
              Experience peace, comfort, and nature.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-neutral-50 dark:text-neutral-100 mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/home" className="hover:text-accent-400 dark:hover:text-accent-300 transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-accent-400 dark:hover:text-accent-300 transition-colors">About Us</Link></li>
              <li><Link href="/rooms" className="hover:text-accent-400 dark:hover:text-accent-300 transition-colors">Rooms</Link></li>
              <li><Link href="/gallery" className="hover:text-accent-400 dark:hover:text-accent-300 transition-colors">Gallery</Link></li>
              <li><Link href="/services" className="hover:text-accent-400 dark:hover:text-accent-300 transition-colors">Services</Link></li>
              <li><Link href="/contact" className="hover:text-accent-400 dark:hover:text-accent-300 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-neutral-50 dark:text-neutral-100 mb-4">Contact Us</h4>
            <ul className="space-y-2 text-neutral-400 dark:text-neutral-500">
              <li className="flex items-start gap-2">
                <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span><span className="font-semibold text-neutral-200 dark:text-neutral-300">Address:</span> Beside Barshal Water Tank, Manpur, Barhanti, West Bengal 723156</span>
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span><span className="font-semibold text-neutral-200 dark:text-neutral-300">Phone:</span> +91 9007062180</span>
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span><span className="font-semibold text-neutral-200 dark:text-neutral-300">Email:</span> kkghosh0099@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Social Media */}
          <div>
            <h4 className="text-lg font-semibold text-neutral-50 dark:text-neutral-100 mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <Link href="#" className="opacity-80 hover:opacity-100 transition-opacity hover:scale-110 transform">
                <Image src="/images/facebook.png" alt="Facebook" width={32} height={32} className="dark:brightness-90" />
              </Link>
              <Link href="#" className="opacity-80 hover:opacity-100 transition-opacity hover:scale-110 transform">
                <Image src="/images/instagram.png" alt="Instagram" width={32} height={32} className="dark:brightness-90" />
              </Link>
              <Link href="#" className="opacity-80 hover:opacity-100 transition-opacity hover:scale-110 transform">
                <Image src="/images/twitter.png" alt="Twitter" width={32} height={32} className="dark:brightness-90" />
              </Link>
            </div>
          </div>

        </div>

        {/* Copyright Bar */}
        <div className="border-t border-neutral-800 dark:border-neutral-900 mt-12 pt-8 text-center text-neutral-500 dark:text-neutral-600">
          <p>&copy; {new Date().getFullYear()} King Sukh Guest House. All rights reserved.</p>
          <p className="mt-2 text-sm">Redesigned by Chinmay Joshi</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;