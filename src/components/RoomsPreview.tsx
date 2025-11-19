import type { FC } from 'react';
import RoomCard from './RoomCard'; // Import our new component

const RoomsPreview: FC = () => {
  return (
    <section className="bg-neutral-50 dark:bg-neutral-950 py-16 md:py-24">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="font-semibold text-accent-500 dark:text-accent-400 uppercase">
            Our Rooms
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-neutral-50 mt-2">
            A Place To Relax
          </h2>
        </div>

        {/* Room Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* We will pass the props for each room to our RoomCard component */}
          <RoomCard
            imageUrl="/images/large.jpg"
            title="Deluxe Room"
            description="Spacious and comfortable, perfect for families or couples."
            price={3000}
            paymentNote="Rates are indicative and payment is settled at the property."
          />
          <RoomCard
            imageUrl="/images/room1.jpg" // Using room1.jpg from your assets
            title="Standard Room"
            description="Cozy and clean, ideal for solo travelers or short stays."
            price={2000}
            paymentNote="Rates are indicative and payment is settled at the property."
          />
          <RoomCard
            imageUrl="/images/small.jpg"
            title="Economy Room"
            description="Simple and affordable, providing all the basic necessities."
            price={1500}
            paymentNote="Rates are indicative and payment is settled at the property."
          />
        </div>
      </div>
    </section>
  );
};

export default RoomsPreview;