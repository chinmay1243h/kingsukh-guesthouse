'use client';

import { useState } from 'react';

const faqs = [
  {
    id: 'access',
    question: 'How do I reach King Sukh Guest House?',
    baseAnswer:
      'We are beside the Barshal Water Tank in Baranti village. Most guests arrive via Adra Junction, then hire a cab or our pickup (45 mins).',
  },
  {
    id: 'rooms',
    question: 'What room categories and pricing can I expect?',
    baseAnswer:
      'We offer Deluxe, Standard, and Economy rooms ranging from ₹1500-₹3000 per night including breakfast and hill views.',
  },
  {
    id: 'activities',
    question: 'Which local experiences can you help arrange?',
    baseAnswer:
      'We curate sunrise hikes to Baranti Lake, visits to Garh Panchakot, and bonfire evenings with homely food.',
  },
];

type AIAnswer = {
  answer: string;
  suggestions: string[];
};

type AIState = Record<
  string,
  {
    loading: boolean;
    data: AIAnswer | null;
    error: string;
  }
>;

const initialAIState = faqs.reduce<AIState>((acc, item) => {
  acc[item.id] = { loading: false, data: null, error: '' };
  return acc;
}, {});

export default function FAQSection() {
  const [expandedId, setExpandedId] = useState<string | null>(faqs[0]?.id ?? null);
  const [aiState, setAIState] = useState<AIState>(initialAIState);

  const toggle = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const askAI = async (id: string) => {
    setAIState((prev) => ({
      ...prev,
      [id]: { loading: true, data: null, error: '' },
    }));

    const faq = faqs.find((item) => item.id === id);
    if (!faq) return;

    try {
      const response = await fetch('/api/faq', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: faq.question, baseAnswer: faq.baseAnswer }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.message || 'Could not reach AI');
      }

      const payload = await response.json();
      setAIState((prev) => ({
        ...prev,
        [id]: { loading: false, data: payload?.enriched ?? null, error: '' },
      }));
    } catch (error: unknown) {
      setAIState((prev) => ({
        ...prev,
        [id]: {
          loading: false,
          data: null,
          error: error instanceof Error ? error.message : 'Unexpected error',
        },
      }));
    }
  };

  return (
    <section className="bg-white py-16 dark:bg-neutral-900">
      <div className="container mx-auto px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent-500">Stay informed</p>
          <h2 className="mt-3 text-3xl font-bold text-neutral-900 dark:text-neutral-50">Frequently asked</h2>
          <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
            Quick answers plus AI-powered deep dives if you need more context.
          </p>
        </div>

        <div className="mt-10 space-y-4">
          {faqs.map((item) => {
            const isOpen = expandedId === item.id;
            const state = aiState[item.id];

            return (
              <div key={item.id} className="rounded-3xl border border-neutral-200 bg-white p-5 shadow-md dark:border-neutral-800 dark:bg-neutral-800">
                <button
                  onClick={() => toggle(item.id)}
                  className="flex w-full items-center justify-between text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-lg font-semibold text-neutral-900 dark:text-neutral-50">{item.question}</span>
                  <span className="text-2xl text-accent-500">{isOpen ? '−' : '+'}</span>
                </button>

                {isOpen && (
                  <div className="mt-4 space-y-4 text-sm text-neutral-600 dark:text-neutral-200">
                    <p>{item.baseAnswer}</p>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-500">
                      <button
                        type="button"
                        onClick={() => askAI(item.id)}
                        disabled={state?.loading}
                        className="rounded-full border border-neutral-300 px-4 py-2 text-sm font-semibold text-neutral-800 transition hover:border-accent-500 hover:text-accent-600 disabled:opacity-60"
                      >
                        {state?.loading ? 'Asking…' : 'Ask AI for more'}
                      </button>
                      <span>Powered by Groq concierge</span>
                    </div>

                    {state?.error && (
                      <p className="rounded-2xl bg-red-100 px-4 py-2 text-xs text-red-700 dark:bg-red-900/30 dark:text-red-300">
                        {state.error}
                      </p>
                    )}

                    {state?.data && (
                      <div className="rounded-2xl border border-dashed border-accent-200 bg-accent-50 p-4 text-neutral-800 dark:border-accent-400/40 dark:bg-neutral-900/40 dark:text-neutral-50">
                        <p className="text-sm font-semibold text-accent-600 dark:text-accent-300">AI says:</p>
                        <p className="mt-2 text-sm leading-relaxed">{state.data.answer}</p>
                        {state.data.suggestions?.length > 0 && (
                          <ul className="mt-3 flex flex-wrap gap-2 text-xs">
                            {state.data.suggestions.map((tip) => (
                              <li key={tip} className="rounded-full bg-white px-3 py-1 text-neutral-700 shadow-sm dark:bg-neutral-800 dark:text-neutral-200">
                                {tip}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
