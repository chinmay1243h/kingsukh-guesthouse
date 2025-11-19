'use client';

import { useState, type FormEvent } from 'react';

const ContactForm = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const [isLoading, setIsLoading] = useState(false);
  const [responseMessage, setResponseMessage] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setResponseMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, subject, message }),
      });

      if (!response.ok) {
        throw new Error('Something went wrong');
      }

      setResponseMessage('Message sent successfully! We will get back to you soon.');
      // Clear form
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');

    } catch (error) {
      setResponseMessage(`Error: ${error}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white dark:bg-neutral-800 p-8 md:p-12 rounded-lg shadow-xl dark:shadow-neutral-900/50 max-w-2xl mx-auto ring-1 ring-neutral-200 dark:ring-neutral-700">
      <h2 className="text-3xl font-bold text-neutral-900 dark:text-neutral-50 text-center">Get In Touch</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-neutral-700 dark:text-neutral-300">Full Name</label>
          <input
            type="text" id="name" required
            value={name} onChange={(e) => setName(e.target.value)}
            className="mt-1 block w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-md shadow-sm bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 focus:ring-accent-500 focus:border-accent-500 dark:focus:ring-accent-400 dark:focus:border-accent-400"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-neutral-700 dark:text-neutral-300">Email Address</label>
          <input
            type="email" id="email" required
            value={email} onChange={(e) => setEmail(e.target.value)}
            className="mt-1 block w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-md shadow-sm bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 focus:ring-accent-500 focus:border-accent-500 dark:focus:ring-accent-400 dark:focus:border-accent-400"
          />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="block text-sm font-medium text-neutral-700 dark:text-neutral-300">Subject</label>
        <input
          type="text" id="subject" required
          value={subject} onChange={(e) => setSubject(e.target.value)}
          className="mt-1 block w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-md shadow-sm bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 focus:ring-accent-500 focus:border-accent-500 dark:focus:ring-accent-400 dark:focus:border-accent-400"
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-neutral-700 dark:text-neutral-300">Message</label>
        <textarea
          id="message" rows={5} required
          value={message} onChange={(e) => setMessage(e.target.value)}
          className="mt-1 block w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-md shadow-sm bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 focus:ring-accent-500 focus:border-accent-500 dark:focus:ring-accent-400 dark:focus:border-accent-400"
        />
      </div>

      <div>
        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex justify-center py-3 px-6 border border-transparent rounded-md shadow-lg text-lg font-bold text-white bg-accent-500 hover:bg-accent-600 dark:bg-accent-400 dark:hover:bg-accent-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent-500 dark:focus:ring-accent-400 transition-all duration-300 disabled:opacity-50"
        >
          {isLoading ? 'Sending...' : 'Send Message'}
        </button>
      </div>

      {responseMessage && (
        <div className={`p-4 rounded-md text-center ${responseMessage.startsWith('Error:') ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300' : 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'}`}>
          {responseMessage}
        </div>
      )}
    </form>
  );
};

export default ContactForm;