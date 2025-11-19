import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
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
      paymentStatus,
      paymentReference,
    } = body;

    if (!name || !email || !checkIn || !checkOut || !guests || !roomType) {
      return NextResponse.json(
        { message: 'Missing required fields' },
        { status: 400 },
      );
    }

    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    const guestsNumber = Number(guests);

    if (Number.isNaN(checkInDate.getTime()) || Number.isNaN(checkOutDate.getTime())) {
      return NextResponse.json(
        { message: 'Invalid date format' },
        { status: 400 },
      );
    }

    if (checkOutDate <= checkInDate) {
      return NextResponse.json(
        { message: 'Check-out must be after check-in' },
        { status: 400 },
      );
    }

    if (Number.isNaN(guestsNumber) || guestsNumber < 1) {
      return NextResponse.json(
        { message: 'Guests must be a positive number' },
        { status: 400 },
      );
    }

    // Calculate number of nights (difference in days)
    const msPerDay = 1000 * 60 * 60 * 24;
    const nights = Math.max(1, Math.round((checkOutDate.getTime() - checkInDate.getTime()) / msPerDay));

    // Try to load pricing and inventory from RoomType in DB.
    // If not found, fall back to the previous hardcoded prices so existing behaviour keeps working.
    const roomTypeDoc = await prisma.roomType.findUnique({
      where: { name: roomType },
    });

    const fallbackBasePrices: Record<string, number> = {
      'Deluxe Room': 3000,
      'Standard Room': 2000,
      'Economy Room': 1500,
    };

    const basePrice = roomTypeDoc?.basePrice ?? fallbackBasePrices[roomType] ?? 2000;
    const price = basePrice * nights;

    // Basic availability check when RoomType has an inventory configured.
    // We treat both PENDING and CONFIRMED bookings as blocking inventory.
    if (roomTypeDoc?.totalRooms && roomTypeDoc.totalRooms > 0) {
      const overlappingBookingsCount = await prisma.booking.count({
        where: {
          roomType,
          status: { in: ['PENDING', 'CONFIRMED'] },
          // Overlap condition: existing.checkIn < newCheckOut && existing.checkOut > newCheckIn
          checkIn: { lt: checkOutDate },
          checkOut: { gt: checkInDate },
        },
      });

      if (overlappingBookingsCount >= roomTypeDoc.totalRooms) {
        return NextResponse.json(
          { message: 'Selected room type is fully booked for these dates. Please choose different dates or another room type.' },
          { status: 409 },
        );
      }
    }

    const booking = await prisma.booking.create({
      data: {
        name,
        email,
        phone: phone ?? '',
        checkIn: checkInDate,
        checkOut: checkOutDate,
        guests: guestsNumber,
        roomType,
        price,
        address,
        city,
        state,
        pinCode,
        idType,
        idNumber,
        specialRequests,
        paymentMethod,
        paymentStatus,
        paymentReference,
        status: 'PENDING',
      },
    });

    return NextResponse.json({ message: 'Booking saved', booking }, { status: 201 });
  } catch (error) {
    console.error('Error creating booking', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const email = searchParams.get('email');

    const where = email ? { email } : {};

    const bookings = await prisma.booking.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ bookings }, { status: 200 });
  } catch (error) {
    console.error('Error fetching bookings', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}

