import { NextRequest, NextResponse } from 'next/server';

interface BookingData {
  id: string;
  name: string;
  email: string;
  phone: string;
  trip: string;
  travelers: number;
  startDate: string;
  language: 'en' | 'es';
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
  notes?: string;
}

// Mock database - in a real app, this would be a proper database
let bookings: BookingData[] = [];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate required fields
    const { name, email, phone, trip, travelers, startDate, language = 'en', notes } = body;

    if (!name || !email || !phone || !trip || !travelers || !startDate) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Date validation
    const date = new Date(startDate);
    if (isNaN(date.getTime()) || date < new Date()) {
      return NextResponse.json(
        { error: 'Invalid or past date' },
        { status: 400 }
      );
    }

    // Create booking
    const booking: BookingData = {
      id: generateBookingId(),
      name,
      email,
      phone,
      trip,
      travelers: parseInt(travelers),
      startDate,
      language,
      status: 'pending',
      createdAt: new Date().toISOString(),
      notes
    };

    bookings.push(booking);

    console.log('New booking created:', booking);

    return NextResponse.json({
      success: true,
      booking: {
        id: booking.id,
        status: booking.status
      },
      message: language === 'es'
        ? 'Reserva creada exitosamente. Recibirá confirmación por email.'
        : 'Booking created successfully. You will receive confirmation via email.'
    });

  } catch (error) {
    console.error('Booking creation error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status');

  let filteredBookings = bookings;
  if (status) {
    filteredBookings = bookings.filter(booking => booking.status === status);
  }

  return NextResponse.json({
    bookings: filteredBookings,
    total: filteredBookings.length
  });
}

function generateBookingId(): string {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 8);
  return `PA${timestamp.toString().slice(-6)}${random.toUpperCase()}`;
}