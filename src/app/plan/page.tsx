import ItineraryPlanner from '@/components/ItineraryPlanner';

export default function PlanPage() {
  return (
    <main className="bg-white dark:bg-neutral-950 min-h-screen pb-16">
      <div className="pt-24">
        <ItineraryPlanner />
      </div>
    </main>
  );
}
