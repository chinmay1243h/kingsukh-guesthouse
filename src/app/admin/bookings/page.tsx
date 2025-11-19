"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Booking {
  id: string;
  name: string;
  email: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  roomType: string;
  price?: number;
  paymentMethod?: string;
  paymentStatus?: string;
  status?: 'PENDING' | 'CONFIRMED' | 'CANCELLED';
  createdAt: string;
}

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  // Basic auth guard: reuse token check logic similar to dashboard
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
    }
  }, [router]);

  const loadBookings = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch("/api/booking");
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || "Failed to load bookings");
      }
      const data = await res.json();
      setBookings(data.bookings ?? []);
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
      else setError("Something went wrong while loading bookings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const markAsPaid = async (id: string) => {
    try {
      setUpdatingId(id);
      setError(null);
      const res = await fetch(`/api/booking/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ paymentStatus: "Paid" }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || "Failed to update booking");
      }
      await loadBookings();
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
      else setError("Something went wrong while updating booking");
    } finally {
      setUpdatingId(null);
    }
  };

  const updateStatus = async (id: string, status: 'PENDING' | 'CONFIRMED' | 'CANCELLED') => {
    try {
      setUpdatingId(id);
      setError(null);
      const res = await fetch(`/api/booking/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || "Failed to update booking status");
      }
      await loadBookings();
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
      else setError("Something went wrong while updating booking status");
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto bg-white dark:bg-neutral-900 rounded-lg shadow-lg p-6 md:p-8">
        <h1 className="text-2xl md:text-3xl font-bold mb-4 text-neutral-900 dark:text-neutral-50">
          All Bookings (Admin)
        </h1>
        <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-4">
          This page is for the hotel owner to review bookings and mark payments as paid. It does not process real payments.
        </p>

        {loading && <p className="text-neutral-600 dark:text-neutral-300 mb-4">Loading bookings...</p>}
        {error && (
          <p className="text-red-600 dark:text-red-400 text-sm mb-4">
            {error}
          </p>
        )}

        {!loading && bookings.length === 0 && !error && (
          <p className="text-neutral-600 dark:text-neutral-300 text-sm">No bookings found.</p>
        )}

        {!loading && bookings.length > 0 && (
          <div className="space-y-4 mt-4">
            {bookings.map((b) => (
              <div
                key={b.id}
                className="border border-neutral-200 dark:border-neutral-700 rounded-md p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3"
              >
                <div>
                  <p className="font-semibold text-neutral-900 dark:text-neutral-50">
                    {b.name} – {b.roomType}
                  </p>
                  <p className="text-xs text-neutral-600 dark:text-neutral-300">
                    {new Date(b.checkIn).toLocaleDateString()} - {new Date(b.checkOut).toLocaleDateString()} · {b.guests} guest{b.guests > 1 ? "s" : ""}
                  </p>
                  <p className="text-xs text-neutral-600 dark:text-neutral-300">
                    {b.phone} · {b.email}
                  </p>
                  {typeof b.price === "number" && (
                    <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100 mt-1">
                      Total: ₹{b.price.toLocaleString("en-IN")}
                    </p>
                  )}
                  {b.status && (
                    <p className="text-xs text-neutral-600 dark:text-neutral-300 mt-1">
                      Booking status: {b.status}
                    </p>
                  )}
                  {(b.paymentMethod || b.paymentStatus) && (
                    <p className="text-xs text-neutral-600 dark:text-neutral-300 mt-1">
                      {b.paymentMethod && <span>Payment: {b.paymentMethod}</span>}
                      {b.paymentMethod && b.paymentStatus && <span> · </span>}
                      {b.paymentStatus && <span>Status: {b.paymentStatus}</span>}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => markAsPaid(b.id)}
                    disabled={b.paymentStatus === "Paid" || updatingId === b.id}
                    className="px-3 py-2 text-sm font-semibold rounded-md border border-emerald-500 text-emerald-600 dark:text-emerald-300 disabled:opacity-60 hover:bg-emerald-500 hover:text-white dark:hover:text-white transition-colors"
                  >
                    {b.paymentStatus === "Paid" ? "Paid" : updatingId === b.id ? "Updating..." : "Mark as Paid"}
                  </button>
                  <button
                    onClick={() => updateStatus(b.id, "CONFIRMED")}
                    disabled={b.status === "CONFIRMED" || updatingId === b.id}
                    className="px-3 py-2 text-sm font-semibold rounded-md border border-blue-500 text-blue-600 dark:text-blue-300 disabled:opacity-60 hover:bg-blue-500 hover:text-white dark:hover:text-white transition-colors"
                  >
                    {b.status === "CONFIRMED" ? "Confirmed" : updatingId === b.id ? "Updating..." : "Mark Confirmed"}
                  </button>
                  <button
                    onClick={() => updateStatus(b.id, "CANCELLED")}
                    disabled={b.status === "CANCELLED" || updatingId === b.id}
                    className="px-3 py-2 text-sm font-semibold rounded-md border border-red-500 text-red-600 dark:text-red-300 disabled:opacity-60 hover:bg-red-500 hover:text-white dark:hover:text-white transition-colors"
                  >
                    {b.status === "CANCELLED" ? "Cancelled" : updatingId === b.id ? "Updating..." : "Cancel"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
