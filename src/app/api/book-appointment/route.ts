import { NextResponse } from 'next/server';

// This is the new API route for handling appointment bookings.
export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Here you would typically perform server-side validation (e.g., with Zod)
    // and save the data to a database.
    // For now, we just log it to confirm it's being received correctly.
    console.log('Received appointment data at API route:', body);

    // We can also trigger the AI flow from here if desired in the future.
    // For now, we focus on making the submission stable.

    return NextResponse.json({ success: true, message: 'Appointment booked successfully!' });

  } catch (error) {
    console.error('API Error booking appointment:', error);
    return NextResponse.json({ success: false, message: 'Failed to book appointment.' }, { status: 500 });
  }
}
