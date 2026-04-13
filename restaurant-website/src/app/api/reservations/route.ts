import { db } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, date, time, partySize, specialRequest } = body;

    // Validation
    if (!name || !email || !phone || !date || !time || !partySize) {
      return NextResponse.json(
        { error: "All required fields must be filled" },
        { status: 400 }
      );
    }

    if (partySize < 1 || partySize > 20) {
      return NextResponse.json(
        { error: "Party size must be between 1 and 20" },
        { status: 400 }
      );
    }

    // Check existing reservations for the same date/time
    const existingReservations = await db.reservation.findMany({
      where: { date, time, status: { in: ["pending", "confirmed"] } },
    });

    const totalGuests = existingReservations.reduce(
      (sum: number, r: { partySize: number }) => sum + r.partySize,
      0
    );

    // Assume restaurant has 80 seats
    const available = 80 - totalGuests;
    if (available < partySize) {
      return NextResponse.json(
        { error: `Only ${available} seats available for this time slot` },
        { status: 409 }
      );
    }

    const reservation = await db.reservation.create({
      data: {
        name,
        email,
        phone,
        date,
        time,
        partySize: parseInt(partySize),
        specialRequest: specialRequest || null,
      },
    });

    return NextResponse.json(
      { message: "Reservation created successfully", reservation },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating reservation:", error);
    return NextResponse.json(
      { error: "Failed to create reservation" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const reservations = await db.reservation.findMany({
      orderBy: { createdAt: "desc" },
      take: 50,
    });

    return NextResponse.json({ reservations });
  } catch (error) {
    console.error("Error fetching reservations:", error);
    return NextResponse.json(
      { error: "Failed to fetch reservations" },
      { status: 500 }
    );
  }
}
