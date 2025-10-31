'use server'

import { z } from 'zod'
import { sendAppointmentConfirmation } from '@/ai/flows/automated-appointment-confirmation'

// This schema defines the data we expect from the form.
const formSchema = z.object({
  appointmentDateTime: z.string().datetime(),
  patientName: z.string(),
  contactDetails: z.string(),
  service: z.string(), // This is the service ID, e.g., 'cardiology'
  contactMethod: z.enum(['email', 'whatsapp']),
})

type FormValues = z.infer<typeof formSchema>;

export async function createAppointment(values: FormValues) {
  // Defensive programming: Explicitly build the object to be validated
  // to ensure no extra properties (like locale) are passed to Zod.
  const dataToValidate = {
    appointmentDateTime: values.appointmentDateTime,
    patientName: values.patientName,
    contactDetails: values.contactDetails,
    service: values.service,
    contactMethod: values.contactMethod,
  };

  const validatedFields = formSchema.safeParse(dataToValidate)

  if (!validatedFields.success) {
    console.error('Validation failed:', validatedFields.error);
    return { success: false, message: 'Invalid form data.' }
  }

  try {
    const confirmationResult = await sendAppointmentConfirmation(
      validatedFields.data
    )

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
