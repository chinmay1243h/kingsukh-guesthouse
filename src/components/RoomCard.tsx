import type { FC } from 'react';
import Image from 'next/image';
import Link from 'next/link';

// Define the properties our component will accept
interface RoomCardProps {
  imageUrl: string;
  title: string;
  description: string;
  price?: number;
  paymentNote?: string;
}

const RoomCard: FC<RoomCardProps> = ({ imageUrl, title, description, price, paymentNote }) => {
  return (
    <div className="bg-white dark:bg-neutral-800 rounded-lg shadow-xl dark:shadow-neutral-900/50 overflow-hidden transform transition-all duration-300 hover:scale-105 ring-1 ring-neutral-200 dark:ring-neutral-700">
      {/* Room Image */}
      <div className="relative w-full h-56">
        <Image
          src={imageUrl}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      {/* Room Details */}
      <div className="p-6">
        <h3 className="text-2xl font-bold text-neutral-900 dark:text-neutral-50 mb-1">{title}</h3>
        <p className="text-neutral-600 dark:text-neutral-400 mb-3">{description}</p>
        {typeof price === 'number' && (
          <p className="text-lg font-semibold text-accent-500 dark:text-accent-400 mb-1">
            ₹{price.toLocaleString('en-IN')} / night
          </p>
        )}
        {paymentNote && (
          <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-3">
            {paymentNote}
          </p>
        )}
        <Link 
          href="/request-booking"
          className="text-accent-500 dark:text-accent-400 font-semibold hover:text-accent-600 dark:hover:text-accent-300 transition-colors inline-flex items-center gap-1"
        >
          Book Now <span>&rarr;</span>
        </Link>
      </div>
    </div>
  );
};

export default RoomCard;