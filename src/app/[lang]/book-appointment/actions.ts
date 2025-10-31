
'use server'

import { z } from 'zod'
import { sendAppointmentConfirmation } from '@/ai/flows/automated-appointment-confirmation'
import type { Locale } from '@/i18n-config'

// The schema now expects a full ISO datetime string.
const formSchema = z.object({
  appointmentDateTime: z.string().datetime(),
  patientName: z.string(),
  contactDetails: z.string(),
  service: z.string(), // This is the service ID, e.g., 'cardiology'
  contactMethod: z.enum(['email', 'whatsapp']),
})

type FormValues = z.infer<typeof formSchema>;

export async function createAppointment(values: FormValues) {
  const validatedFields = formSchema.safeParse(values)

  if (!validatedFields.success) {
    console.error('Validation failed:', validatedFields.error);
    return { success: false, message: 'Invalid form data.' }
  }

  try {
    // The server action now directly uses the pre-formatted ISO string
    // and the service ID. No more locale-dependent operations.
    const confirmationResult = await sendAppointmentConfirmation({
      patientName: validatedFields.data.patientName,
      contactDetails: validatedFields.data.contactDetails,
      service: validatedFields.data.service,
      contactMethod: validatedFields.data.contactMethod,
      appointmentDateTime: validatedFields.data.appointmentDateTime,
    })

    if (!confirmationResult.confirmationSent) {
      console.error('AI Confirmation failed:', confirmationResult.message);
      return { success: false, message: confirmationResult.message }
    }

    console.log('Appointment created and confirmation sent:', validatedFields.data)
    
    return { success: true }

  } catch (error) {
    console.error('Appointment creation failed:', error)
    const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
    return {
      success: false,
      message: errorMessage,
    }
  }
}
