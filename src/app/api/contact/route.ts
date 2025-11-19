import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma'; // Import our shared prisma client

// This function handles POST requests to /api/contact
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    // Basic validation
    if (!name || !email || !subject || !message) {
      return new NextResponse('Missing required fields', { status: 400 });
    }

    // Create a new contact message in the database
    const newContactMessage = await prisma.contactMessage.create({
      data: {
        name,
        email,
        subject,
        message,
      },
    });

    // Send back a success response
    return NextResponse.json(newContactMessage, { status: 201 });

  } catch (error) {
    console.error("Error creating contact message:", error);
    // Send back an error response
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}

// This function handles GET requests to /api/contact for admin listing
export async function GET() {
  try {
    const messages = await prisma.contactMessage.findMany({
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ messages }, { status: 200 });
  } catch (error) {
    console.error('Error fetching contact messages:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}