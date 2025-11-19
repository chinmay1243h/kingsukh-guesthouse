'use client';

import { FormEvent, useState } from 'react';

const travelStyles = ['Family getaway', 'Romantic escape', 'Adventure & hiking', 'Workation', 'Quiet solo reset'];
const budgets = ['₹1500-₹2000', '₹2000-₹2500', '₹2500-₹3000'];
const stayLengths = ['1 night', '2 nights', '3+ nights'];

const initialState = {
  travelStyle: travelStyles[0],
  budget: budgets[1],
  groupSize: '2',
  stayLength: stayLengths[1],
  specialNotes: '',
};

type Recommendation = {
  headline: string;
  suggestion: string;
  highlights: string[];
  cta: string;
};

export default function RecommendationQuiz() {
  const [isOpen, setIsOpen] = useState(false);
  const [formState, setFormState] = useState(initialState);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [recommendation, setRecommendation] = useState<Recommendation | null>(null);

  const closeModal = () => {
    setIsOpen(false);
    setError('');
  };

  const handleChange = (field: keyof typeof initialState) => (value: string) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setError('');
    setRecommendation(null);

    try {
      const response = await fetch('/api/recommendation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.message || 'Could not fetch recommendation');
      }

      const data = await response.json();
      setRecommendation(data?.recommendation ?? null);
    } catch (err: unknown) {
      setRecommendation(null);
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
    <div className="text-center">
      <button
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center gap-2 rounded-full bg-accent-500 px-6 py-3 text-white font-semibold shadow-lg hover:bg-accent-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
      >
        🧭 Need help choosing?
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 px-4 py-8">
          <div className="w-full max-w-2xl rounded-3xl bg-white dark:bg-neutral-900 shadow-2xl">
            <div className="flex items-center justify-between border-b border-neutral-200 dark:border-neutral-800 px-6 py-4">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-accent-500">AI stay stylist</p>
                <h3 className="text-xl font-semibold">Tell us about your trip</h3>
              </div>
              <button
                onClick={closeModal}
                className="rounded-full bg-neutral-100 p-2 text-neutral-500 hover:bg-neutral-200"
                aria-label="Close quiz"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="grid gap-6 px-6 py-6 md:grid-cols-2">
              <label className="text-left text-sm font-medium text-neutral-600 dark:text-neutral-200">
                Travel vibe
                <select
                  value={formState.travelStyle}
                  onChange={(e) => handleChange('travelStyle')(e.target.value)}
                  className="mt-2 w-full rounded-2xl border border-neutral-300 bg-white px-4 py-3 text-neutral-900 focus:border-accent-500 focus:ring-2 focus:ring-accent-500"
                >
                  {travelStyles.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </label>

              <label className="text-left text-sm font-medium text-neutral-600 dark:text-neutral-200">
                Budget per night
                <select
                  value={formState.budget}
                  onChange={(e) => handleChange('budget')(e.target.value)}
                  className="mt-2 w-full rounded-2xl border border-neutral-300 bg-white px-4 py-3 text-neutral-900 focus:border-accent-500 focus:ring-2 focus:ring-accent-500"
                >
                  {budgets.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </label>

              <label className="text-left text-sm font-medium text-neutral-600 dark:text-neutral-200">
                Number of guests
                <input
                  type="number"
                  min="1"
                  value={formState.groupSize}
                  onChange={(e) => handleChange('groupSize')(e.target.value)}
                  className="mt-2 w-full rounded-2xl border border-neutral-300 px-4 py-3 focus:border-accent-500 focus:ring-2 focus:ring-accent-500"
                />
              </label>

              <label className="text-left text-sm font-medium text-neutral-600 dark:text-neutral-200">
                Stay length
                <select
                  value={formState.stayLength}
                  onChange={(e) => handleChange('stayLength')(e.target.value)}
                  className="mt-2 w-full rounded-2xl border border-neutral-300 bg-white px-4 py-3 text-neutral-900 focus:border-accent-500 focus:ring-2 focus:ring-accent-500"
                >
                  {stayLengths.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </label>

              <label className="md:col-span-2 text-left text-sm font-medium text-neutral-600 dark:text-neutral-200">
                Anything special we should plan?
                <textarea
                  value={formState.specialNotes}
                  onChange={(e) => handleChange('specialNotes')(e.target.value)}
                  rows={3}
                  className="mt-2 w-full rounded-2xl border border-neutral-300 px-4 py-3 focus:border-accent-500 focus:ring-2 focus:ring-accent-500"
                  placeholder="Anniversary surprise, kids, senior citizens, sunrise trek, remote work setups..."
                />
              </label>

              <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-neutral-500">AI uses Groq models to craft on-point suggestions instantly.</p>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="rounded-full bg-accent-500 px-6 py-3 font-semibold text-white shadow-lg hover:bg-accent-600 disabled:opacity-60"
                >
                  {isLoading ? 'Crafting...' : 'Get my plan'}
                </button>
              </div>
            </form>

            {(error || recommendation) && (
              <div className="border-t border-neutral-200 bg-neutral-50 px-6 py-5 text-left">
                {error && <p className="text-sm font-medium text-red-600">{error}</p>}
                {recommendation && (
                  <div className="space-y-3">
                    <p className="text-xs uppercase tracking-[0.3em] text-accent-500">Your tailored plan</p>
                    <h4 className="text-2xl font-bold text-neutral-900">{recommendation.headline}</h4>
                    <p className="text-neutral-700">{recommendation.suggestion}</p>
                    <ul className="flex flex-wrap gap-2">
                      {recommendation.highlights?.map((item) => (
                        <li key={item} className="rounded-full bg-white px-4 py-1 text-sm shadow">
                          {item}
                        </li>
                      ))}
                    </ul>
                    <p className="text-sm font-semibold text-neutral-900">{recommendation.cta}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
