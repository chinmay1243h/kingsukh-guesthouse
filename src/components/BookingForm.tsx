'use client';

import { useState, type FormEvent } from 'react';

const BookingForm = () => {
  // 1. State for each form field
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('1');
  const [roomType, setRoomType] = useState('Deluxe Room');

  // Guest details
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [pinCode, setPinCode] = useState('');
  const [idType, setIdType] = useState('Aadhaar');
  const [idNumber, setIdNumber] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');

  // Payment (reference only)
  const [paymentMethod, setPaymentMethod] = useState('Cash');

  // 2. State for loading and success/error messages
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');

  // 3. AI copilot helper state
  const [copilotSummary, setCopilotSummary] = useState('');
  const [copilotDraft, setCopilotDraft] = useState('');
  const [copilotLoading, setCopilotLoading] = useState(false);
  const [copilotError, setCopilotError] = useState('');

  // 3. Handle form submission
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault(); // Prevent default browser submission
    setIsLoading(true);
    setMessage('');

    try {
      const response = await fetch('/api/booking', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          phone,
          checkIn,
          checkOut,
          guests,
          roomType,
          address,
          city,
          state,
          pinCode,
          idType,
          idNumber,
          specialRequests,
          paymentMethod,
          paymentStatus: 'Pending',
          paymentReference: null,
        }),
      });

      if (!response.ok) {
        // Handle HTTP errors
        const errorData = await response.json();
        throw new Error(errorData.message || 'Something went wrong');
      }

      // Success!
      setMessage('Booking request sent successfully! We will contact you soon.');
      // Clear the form
      setName('');
      setEmail('');
      setPhone('');
      setCheckIn('');
      setCheckOut('');
      setGuests('1');
      setRoomType('Deluxe Room');
      setAddress('');
      setCity('');
      setState('');
      setPinCode('');
      setIdType('Aadhaar');
      setIdNumber('');
      setSpecialRequests('');
      setPaymentMethod('Cash');
      setCopilotSummary('');
      setCopilotDraft('');
      setCopilotError('');

    } catch (error: unknown) {
      if (error instanceof Error) {
        setMessage(`Error: ${error.message}`);
      } else {
        setMessage('Error: Something went wrong');
      }

    } finally {
      setIsLoading(false);
    }
  };

  const requestCopilot = async () => {
    setCopilotLoading(true);
    setCopilotError('');
    setCopilotSummary('');
    setCopilotDraft('');

    try {
      const response = await fetch('/api/booking-helper', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          guests,
          roomType,
          checkIn,
          checkOut,
          specialRequests,
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.message || 'Unable to reach booking copilot');
      }

      const data = await response.json();
      setCopilotSummary(data?.summary ?? '');
      setCopilotDraft(data?.whatsappDraft ?? '');
    } catch (error: unknown) {
      if (error instanceof Error) {
        setCopilotError(error.message);
      } else {
        setCopilotError('Unexpected error. Please try again.');
      }
    } finally {
      setCopilotLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto grid gap-6 lg:grid-cols-[3fr_2fr]">
      <form onSubmit={handleSubmit} className="space-y-6 bg-white dark:bg-neutral-800 p-8 md:p-12 rounded-lg shadow-xl dark:shadow-neutral-900/50 ring-1 ring-neutral-200 dark:ring-neutral-700">
      {/* Form Title */}
      <h2 className="text-3xl font-bold text-neutral-900 dark:text-neutral-50 text-center">Request a Booking</h2>

      {/* Row 1: Name and Email */}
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

      {/* Row 2: Phone */}
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-neutral-700 dark:text-neutral-300">Phone Number (Optional)</label>
        <input
          type="tel" id="phone"
          value={phone} onChange={(e) => setPhone(e.target.value)}
          className="mt-1 block w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-md shadow-sm bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 focus:ring-accent-500 focus:border-accent-500 dark:focus:ring-accent-400 dark:focus:border-accent-400"
        />
      </div>

      {/* Row 3: Check-in and Check-out */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="checkIn" className="block text-sm font-medium text-neutral-700 dark:text-neutral-300">Check-in Date</label>
          <input
            type="date" id="checkIn" required
            value={checkIn} onChange={(e) => setCheckIn(e.target.value)}
            className="mt-1 block w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-md shadow-sm bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 focus:ring-accent-500 focus:border-accent-500 dark:focus:ring-accent-400 dark:focus:border-accent-400"
          />
        </div>
        <div>
          <label htmlFor="checkOut" className="block text-sm font-medium text-neutral-700 dark:text-neutral-300">Check-out Date</label>
          <input
            type="date" id="checkOut" required
            value={checkOut} onChange={(e) => setCheckOut(e.target.value)}
            className="mt-1 block w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-md shadow-sm bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 focus:ring-accent-500 focus:border-accent-500 dark:focus:ring-accent-400 dark:focus:border-accent-400"
          />
        </div>
      </div>

      {/* Row 4: Guests and Room Type */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="guests" className="block text-sm font-medium text-neutral-700 dark:text-neutral-300">Number of Guests</label>
          <input
            type="number" id="guests" required min="1"
            value={guests} onChange={(e) => setGuests(e.target.value)}
            className="mt-1 block w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-md shadow-sm bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 focus:ring-accent-500 focus:border-accent-500 dark:focus:ring-accent-400 dark:focus:border-accent-400"
          />
        </div>
        <div>
          <label htmlFor="roomType" className="block text-sm font-medium text-neutral-700 dark:text-neutral-300">Room Type</label>
          <select
            id="roomType" required
            value={roomType} onChange={(e) => setRoomType(e.target.value)}
            className="mt-1 block w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-md shadow-sm bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 focus:ring-accent-500 focus:border-accent-500 dark:focus:ring-accent-400 dark:focus:border-accent-400"
          >
            <option>Deluxe Room</option>
            <option>Standard Room</option>
            <option>Economy Room</option>
          </select>
        </div>
      </div>

      {/* Row 5: Address & City */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="address" className="block text-sm font-medium text-neutral-700 dark:text-neutral-300">Full Address</label>
          <textarea
            id="address"
            rows={3}
            placeholder="House / Street / Landmark"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="mt-1 block w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-md shadow-sm bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 focus:ring-accent-500 focus:border-accent-500 dark:focus:ring-accent-400 dark:focus:border-accent-400"
          />
        </div>
        <div className="space-y-4">
          <div>
            <label htmlFor="city" className="block text-sm font-medium text-neutral-700 dark:text-neutral-300">City</label>
            <input
              id="city"
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="mt-1 block w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-md shadow-sm bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 focus:ring-accent-500 focus:border-accent-500 dark:focus:ring-accent-400 dark:focus:border-accent-400"
            />
          </div>
          <div>
            <label htmlFor="state" className="block text-sm font-medium text-neutral-700 dark:text-neutral-300">State</label>
            <input
              id="state"
              type="text"
              value={state}
              onChange={(e) => setState(e.target.value)}
              className="mt-1 block w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-md shadow-sm bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 focus:ring-accent-500 focus:border-accent-500 dark:focus:ring-accent-400 dark:focus:border-accent-400"
            />
          </div>
        </div>
      </div>

      {/* Row 6: PIN code and ID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label htmlFor="pinCode" className="block text-sm font-medium text-neutral-700 dark:text-neutral-300">PIN Code</label>
          <input
            id="pinCode"
            type="text"
            value={pinCode}
            onChange={(e) => setPinCode(e.target.value)}
            className="mt-1 block w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-md shadow-sm bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 focus:ring-accent-500 focus:border-accent-500 dark:focus:ring-accent-400 dark:focus:border-accent-400"
          />
        </div>
        <div>
          <label htmlFor="idType" className="block text-sm font-medium text-neutral-700 dark:text-neutral-300">ID Type</label>
          <select
            id="idType"
            value={idType}
            onChange={(e) => setIdType(e.target.value)}
            className="mt-1 block w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-md shadow-sm bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 focus:ring-accent-500 focus:border-accent-500 dark:focus:ring-accent-400 dark:focus:border-accent-400"
          >
            <option value="Aadhaar">Aadhaar</option>
            <option value="PAN">PAN</option>
            <option value="Passport">Passport</option>
            <option value="Driving Licence">Driving Licence</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div>
          <label htmlFor="idNumber" className="block text-sm font-medium text-neutral-700 dark:text-neutral-300">ID Number</label>
          <input
            id="idNumber"
            type="text"
            value={idNumber}
            onChange={(e) => setIdNumber(e.target.value)}
            className="mt-1 block w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-md shadow-sm bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 focus:ring-accent-500 focus:border-accent-500 dark:focus:ring-accent-400 dark:focus:border-accent-400"
          />
        </div>
      </div>

      {/* Row 7: Special requests and Payment method */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="specialRequests" className="block text-sm font-medium text-neutral-700 dark:text-neutral-300">Special Requests (optional)</label>
          <textarea
            id="specialRequests"
            rows={3}
            value={specialRequests}
            onChange={(e) => setSpecialRequests(e.target.value)}
            className="mt-1 block w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-md shadow-sm bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 focus:ring-accent-500 focus:border-accent-500 dark:focus:ring-accent-400 dark:focus:border-accent-400"
          />
        </div>
        <div>
          <label htmlFor="paymentMethod" className="block text-sm font-medium text-neutral-700 dark:text-neutral-300">Preferred Payment Method</label>
          <select
            id="paymentMethod"
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            className="mt-1 block w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-md shadow-sm bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 focus:ring-accent-500 focus:border-accent-500 dark:focus:ring-accent-400 dark:focus:border-accent-400"
          >
            <option value="Cash">Cash at property</option>
            <option value="Card">Card at property</option>
            <option value="UPI">UPI (on arrival)</option>
          </select>
          <p className="mt-2 text-xs text-neutral-500 dark:text-neutral-400">
            Payment is collected by the hotel. This form does not charge your card/UPI.
          </p>
        </div>
      </div>

        {/* Submit Button */}
        <div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex justify-center py-3 px-6 border border-transparent rounded-md shadow-lg text-lg font-bold text-white bg-accent-500 hover:bg-accent-600 dark:bg-accent-400 dark:hover:bg-accent-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent-500 dark:focus:ring-accent-400 transition-all duration-300 disabled:opacity-50"
          >
            {isLoading ? 'Sending...' : 'Send Booking Request'}
          </button>
        </div>

        {/* Message Area */}
        {message && (
          <div className={`p-4 rounded-md text-center ${message.startsWith('Error:') ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300' : 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'}`}>
            {message}
          </div>
        )}
      </form>

      <aside className="order-first lg:order-none rounded-3xl border border-neutral-200 bg-white p-6 shadow-lg dark:border-neutral-700 dark:bg-neutral-900">
        <p className="text-xs uppercase tracking-[0.25em] text-accent-500">AI Copilot</p>
        <h3 className="mt-3 text-2xl font-semibold text-neutral-900 dark:text-neutral-50">Booking summary & follow-up</h3>
        <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
          Let our AI craft a neat summary plus a WhatsApp-ready message for your guest. We only use the
          details you filled above.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={requestCopilot}
            disabled={copilotLoading || !checkIn || !checkOut}
            className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white shadow-lg transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {copilotLoading ? 'Generating...' : 'Generate summary'}
          </button>
          <p className="text-xs text-neutral-500">
            Requires check-in & check-out dates
          </p>
        </div>

        {copilotError && (
          <p className="mt-4 rounded-2xl bg-red-100 px-4 py-2 text-sm text-red-700 dark:bg-red-900/30 dark:text-red-300">
            {copilotError}
          </p>
        )}

        {copilotSummary && (
          <div className="mt-5 space-y-2 rounded-2xl bg-neutral-50 p-4 text-sm text-neutral-700 dark:bg-neutral-800/60 dark:text-neutral-200">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-neutral-500">Summary</p>
            <p>{copilotSummary}</p>
          </div>
        )}

        {copilotDraft && (
          <div className="mt-4 space-y-2 rounded-2xl bg-white p-4 text-sm shadow-inner dark:bg-neutral-800">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-neutral-500">WhatsApp draft</p>
            <p className="whitespace-pre-line text-neutral-700 dark:text-neutral-200">{copilotDraft}</p>
          </div>
        )}

        {!copilotSummary && !copilotDraft && !copilotError && (
          <div className="mt-5 rounded-2xl border border-dashed border-neutral-300 p-4 text-sm text-neutral-500 dark:border-neutral-700">
            <p>Preview will appear here once you generate it.</p>
          </div>
        )}
      </aside>
    </div>
  );
};

export default BookingForm;