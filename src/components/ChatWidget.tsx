'use client';

import { useState, useRef, useEffect, FormEvent } from 'react';

type Message = {
  role: 'user' | 'assistant';
  content: string;
};

const initialGreeting: Message = {
  role: 'assistant',
  content: 'Hi! I\'m the King Sukh Guest House assistant. Ask me about rooms, availability, or how to reach us.',
};

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([initialGreeting]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const sendMessage = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMessage: Message = { role: 'user', content: trimmed };
    const newMessages: Message[] = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: newMessages.slice(-6),
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to reach assistant');
      }

      const data = await response.json();
      const reply = data.reply ?? 'Sorry, I could not fetch a response right now.';
      setMessages((prev) => [...prev, { role: 'assistant', content: reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: 'Sorry, I could not reach the AI service at the moment. Please try again later or call +91 9007062180.',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen && (
        <div className="mb-3 w-80 sm:w-96 rounded-2xl shadow-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex flex-col overflow-hidden">
          <div className="bg-accent-500 text-white px-4 py-3 flex items-center justify-between">
            <div>
              <p className="font-semibold">Guest House Assistant</p>
              <p className="text-xs text-white/80">Ask us anything</p>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white" aria-label="Close chat">
              ✕
            </button>
          </div>

          <div className="flex-1 max-h-80 overflow-y-auto p-4 space-y-3 bg-white dark:bg-neutral-950">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`rounded-2xl px-3 py-2 text-sm shadow ${
                  msg.role === 'assistant'
                    ? 'bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 self-start'
                    : 'bg-accent-500 text-white self-end ml-auto'
                }`}
              >
                {msg.content}
              </div>
            ))}
            {isLoading && (
              <div className="text-xs text-neutral-500 dark:text-neutral-400">Assistant is typing…</div>
            )}
            <div ref={bottomRef} />
          </div>

          <form onSubmit={sendMessage} className="border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your question..."
                className="flex-1 rounded-full border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-3 py-2 text-sm focus:ring-2 focus:ring-accent-500 focus:outline-none"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-full bg-accent-500 hover:bg-accent-600 text-white text-sm font-semibold disabled:opacity-60"
                disabled={isLoading}
              >
                Send
              </button>
            </div>
          </form>
        </div>
      )}

      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="relative w-14 h-14 rounded-full shadow-lg bg-accent-500 hover:bg-accent-600 text-white flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent-500"
        aria-label="Toggle chat widget"
      >
        {isOpen ? '−' : '💬'}
      </button>
    </div>
  );
}
