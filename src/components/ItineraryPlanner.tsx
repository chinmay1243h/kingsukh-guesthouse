'use client';

import { FormEvent, useState } from 'react';

const groupTypes = ['Family with kids', 'Couple getaway', 'Friends trip', 'Solo traveler', 'Corporate retreat'];
const paces = ['Relaxed', 'Balanced', 'Packed'];
const interestOptions = ['Nature walks', 'Photography', 'Cultural heritage', 'Adventure', 'Food', 'Remote work'];

type Itinerary = {
  intro: string;
  days: {
    title: string;
    morning: string;
    afternoon: string;
    evening: string;
  }[];
  extras: {
    packing: string[];
    reminders: string[];
  };
};

const defaultState = {
  startDate: '',
  nights: '2',
  groupType: groupTypes[0],
  interests: [] as string[],
  pace: paces[1],
  notes: '',
};

export default function ItineraryPlanner() {
  const [formState, setFormState] = useState(defaultState);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<Itinerary | null>(null);

  const handleChange = (field: keyof typeof defaultState) => (value: string | string[]) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
  };

  const toggleInterest = (interest: string) => {
    setFormState((prev) => {
      const set = new Set(prev.interests);
      if (set.has(interest)) set.delete(interest);
      else set.add(interest);
      return { ...prev, interests: Array.from(set) };
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!formState.startDate) {
      setError('Please pick an arrival date.');
      return;
    }
    setIsLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await fetch('/api/itinerary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.message || 'Could not generate itinerary');
      }

      const data = await response.json();
      setResult(data?.itinerary ?? null);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Unexpected error. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="bg-f7f3e8 py-16 dark:bg-neutral-950">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent-500">Plan your stay</p>
          <h2 className="mt-3 text-3xl font-bold text-neutral-900 dark:text-neutral-50">AI itinerary maker</h2>
          <p className="mt-2 text-neutral-600 dark:text-neutral-300">
            Tell us about your dates and vibe—our Groq-powered concierge maps out mornings by the lake, afternoon drives,
            and cozy evening plans around King Sukh Guest House.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-10 grid gap-6 rounded-3xl border border-neutral-200 bg-white p-6 shadow-xl dark:border-neutral-800 dark:bg-neutral-900 lg:grid-cols-[2fr_3fr]">
          <div className="space-y-4">
            <label className="block text-sm font-semibold text-neutral-600 dark:text-neutral-200">
              Arrival date
              <input
                type="date"
                value={formState.startDate}
                onChange={(e) => handleChange('startDate')(e.target.value)}
                className="mt-2 w-full rounded-2xl border border-neutral-300 px-4 py-3 focus:border-accent-500 focus:ring-2 focus:ring-accent-500"
                required
              />
            </label>

            <label className="block text-sm font-semibold text-neutral-600 dark:text-neutral-200">
              Nights
              <input
                type="number"
                min="1"
                max="7"
                value={formState.nights}
                onChange={(e) => handleChange('nights')(e.target.value)}
                className="mt-2 w-full rounded-2xl border border-neutral-300 px-4 py-3 focus:border-accent-500 focus:ring-2 focus:ring-accent-500"
                required
              />
            </label>

            <label className="block text-sm font-semibold text-neutral-600 dark:text-neutral-200">
              Group type
              <select
                value={formState.groupType}
                onChange={(e) => handleChange('groupType')(e.target.value)}
                className="mt-2 w-full rounded-2xl border border-neutral-300 bg-white px-4 py-3 focus:border-accent-500 focus:ring-2 focus:ring-accent-500"
              >
                {groupTypes.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>

            <label className="block text-sm font-semibold text-neutral-600 dark:text-neutral-200">
              Preferred pace
              <select
                value={formState.pace}
                onChange={(e) => handleChange('pace')(e.target.value)}
                className="mt-2 w-full rounded-2xl border border-neutral-300 bg-white px-4 py-3 focus:border-accent-500 focus:ring-2 focus:ring-accent-500"
              >
                {paces.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>

            <label className="block text-sm font-semibold text-neutral-600 dark:text-neutral-200">
              Any notes?
              <textarea
                rows={3}
                value={formState.notes}
                onChange={(e) => handleChange('notes')(e.target.value)}
                className="mt-2 w-full rounded-2xl border border-neutral-300 px-4 py-3 focus:border-accent-500 focus:ring-2 focus:ring-accent-500"
                placeholder="Share flight timing, senior travelers, sunrise photos wish..."
              />
            </label>
          </div>

          <div className="space-y-4">
            <p className="text-sm font-semibold text-neutral-600 dark:text-neutral-200">Pick your interests</p>
            <div className="flex flex-wrap gap-3">
              {interestOptions.map((interest) => {
                const active = formState.interests.includes(interest);
                return (
                  <button
                    type="button"
                    key={interest}
                    onClick={() => toggleInterest(interest)}
                    className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                      active
                        ? 'border-accent-500 bg-accent-50 text-accent-600'
                        : 'border-neutral-300 text-neutral-600 hover:border-accent-300 hover:text-accent-500'
                    }`}
                  >
                    {interest}
                  </button>
                );
              })}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="mt-4 rounded-full bg-accent-500 px-6 py-3 text-sm font-semibold text-white shadow-lg hover:bg-accent-600 disabled:opacity-60"
            >
              {isLoading ? 'Sketching days…' : 'Generate itinerary'}
            </button>

            {error && <p className="text-sm text-red-600">{error}</p>}
          </div>
        </form>

        {result && (
          <div className="mt-10 rounded-3xl border border-neutral-200 bg-white p-6 shadow-xl dark:border-neutral-800 dark:bg-neutral-900">
            <p className="text-sm uppercase tracking-[0.3em] text-accent-500">Your plan</p>
            <h3 className="mt-3 text-2xl font-bold text-neutral-900 dark:text-neutral-50">{result.intro}</h3>

            <div className="mt-6 space-y-5">
              {result.days?.map((day) => (
                <div key={day.title} className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-800">
                  <h4 className="text-lg font-semibold text-neutral-900 dark:text-neutral-50">{day.title}</h4>
                  <dl className="mt-3 grid gap-3 text-sm text-neutral-700 dark:text-neutral-200 md:grid-cols-3">
                    <div>
                      <dt className="font-semibold text-neutral-500 uppercase text-xs">Morning</dt>
                      <dd>{day.morning}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-neutral-500 uppercase text-xs">Afternoon</dt>
                      <dd>{day.afternoon}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-neutral-500 uppercase text-xs">Evening</dt>
                      <dd>{day.evening}</dd>
                    </div>
                  </dl>
                </div>
              ))}
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-dashed border-neutral-300 p-4">
                <p className="text-sm font-semibold text-neutral-600">Packing list</p>
                <ul className="mt-2 list-disc pl-5 text-sm text-neutral-600 dark:text-neutral-300">
                  {result.extras?.packing?.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-dashed border-neutral-300 p-4">
                <p className="text-sm font-semibold text-neutral-600">Reminders</p>
                <ul className="mt-2 list-disc pl-5 text-sm text-neutral-600 dark:text-neutral-300">
                  {result.extras?.reminders?.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
