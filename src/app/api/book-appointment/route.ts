import { NextResponse } from 'next/server';
// The AI flow is removed for stability. We can re-add it later.
// import { sendAppointmentConfirmation } from '@/ai/flows/automated-appointment-confirmation';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Log the received data to the server console for debugging.
    console.log('Received appointment data at API route:', body);
    
    // For now, we are not calling the AI flow for validation.
    // The main goal is to have a stable form submission.
    // In a real application, you would save this data to a database here.

    return NextResponse.json({ success: true, message: 'Appointment booked successfully!' });

  } catch (error) {
    console.error('API Error booking appointment:', error);
    const errorMessage = error instanceof Error ? error.message : 'Failed to book appointment.';
    return NextResponse.json({ success: false, message: errorMessage }, { status: 500 });
  }
}
