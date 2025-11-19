import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// Update payment-related fields or status for a booking
export async function PATCH(
  request: NextRequest,
  // 1. Update type: params is now a Promise
  { params }: { params: Promise<{ id: string }> },
) {
  // 2. Await the params to get the ID
  const { id } = await params;

  try {
    const body = await request.json().catch(() => ({}));
    const { paymentStatus, paymentMethod, paymentReference, status } = body ?? {};

    if (!paymentStatus && !paymentMethod && !paymentReference && !status) {
      return NextResponse.json(
        { message: 'Nothing to update' },
        { status: 400 },
      );
    }

    const updated = await prisma.booking.update({
      where: { id },
      data: {
        ...(paymentStatus ? { paymentStatus } : {}),
        ...(paymentMethod ? { paymentMethod } : {}),
        ...(paymentReference ? { paymentReference } : {}),
        ...(status ? { status } : {}),
      },
    });

    return NextResponse.json({ booking: updated }, { status: 200 });
  } catch (error) {
    console.error('Error updating booking payment', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}