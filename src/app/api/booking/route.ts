import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// GET: Fetch all bookings (or filter by email)
// Used by: src/components/MyBookings.tsx and src/app/admin/bookings/page.tsx
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const email = searchParams.get('email');

    // If an email is provided in the URL (e.g. ?email=test@example.com), filter by it.
    // Otherwise, fetch all bookings.
    const whereClause = email ? { email } : {};

    const bookings = await prisma.booking.findMany({
      where: whereClause,
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ bookings }, { status: 200 });
  } catch (error) {
    console.error('Error fetching bookings:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}

// POST: Create a new booking request
// Used by: src/components/BookingForm.tsx
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { 
      name, email, phone, checkIn, checkOut, guests, roomType, 
      address, city, state, pinCode, idType, idNumber, 
      specialRequests, paymentMethod 
    } = body;

    // Create the booking in the database
    const newBooking = await prisma.booking.create({
      data: {
        name,
        email,
        phone,
        checkIn: new Date(checkIn),
        checkOut: new Date(checkOut),
        guests: parseInt(guests, 10),
        roomType,
        address,
        city,
        state,
        pinCode,
        idType,
        idNumber,
        specialRequests,
        paymentMethod,
        status: 'PENDING',          // Default booking status
        paymentStatus: 'Pending'    // Default payment status
      },
    });

    return NextResponse.json({ booking: newBooking }, { status: 201 });
  } catch (error) {
    console.error('Error creating booking:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}