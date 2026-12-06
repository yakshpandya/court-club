import { NextResponse } from "next/server";

type Booking = {
  id: string;
  courtId: string;
  date: string;
  time: string;
  duration: number;
  name: string;
  email: string;
};

// Demo-only storage. Use a persistent database for a real deployment.
const globalForBookings = globalThis as typeof globalThis & { demoBookings?: Booking[] };
const bookings = globalForBookings.demoBookings ?? (globalForBookings.demoBookings = []);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { courtId, date, time, duration, name, email } = body;

    if (![courtId, date, time, name, email].every(Boolean) ||
        !Number.isInteger(duration) || duration < 1 || duration > 3) {
      return NextResponse.json({ error: "Please complete all booking fields." }, { status: 400 });
    }

    const start = Number(time.slice(0, 2));
    const overlaps = bookings.some((booking) => {
      if (booking.courtId !== courtId || booking.date !== date) return false;
      const existingStart = Number(booking.time.slice(0, 2));
      return start < existingStart + booking.duration && existingStart < start + duration;
    });

    if (overlaps) {
      return NextResponse.json({ error: "That time is already booked. Please choose another." }, { status: 409 });
    }

    const booking: Booking = {
      id: crypto.randomUUID(),
      courtId, date, time, duration, name, email,
    };
    bookings.push(booking);

    return NextResponse.json(booking, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}