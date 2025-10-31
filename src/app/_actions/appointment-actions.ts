'use server'

import { z } from 'zod'

// This file is no longer used for form submission but is kept to avoid breaking imports.
// The form now submits to /api/book-appointment.
// We will remove this file in a future step.

export async function createAppointment(values: any) {
  console.log('createAppointment server action called (but is deprecated)');
  // Returning a success-like object to prevent crashes on the client,
  // even though this logic is not executed.
  return { success: true };
}
