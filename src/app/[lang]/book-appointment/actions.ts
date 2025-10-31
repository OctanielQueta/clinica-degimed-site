'use server'

import { z } from 'zod'
import { sendAppointmentConfirmation } from '@/ai/flows/automated-appointment-confirmation'
import { i18n, type Locale } from '@/i18n-config'

const formSchema = z.object({
  date: z.string(), // Changed from z.date() to z.string()
  time: z.string(),
  patientName: z.string(),
  contactDetails: z.string(),
  service: z.string(),
  contactMethod: z.enum(['email', 'whatsapp']),
})

type FormValues = z.infer<typeof formSchema>;

export async function createAppointment(values: FormValues, lang: Locale) {
  const validatedFields = formSchema.safeParse(values)

  if (!validatedFields.success) {
    return { success: false, message: 'Invalid form data.' }
  }

  const { date, time, service, ...rest } = validatedFields.data

  const [hours, minutes] = time.split(':').map(Number)
  
  // Create Date object from the string 'YYYY-MM-DD'
  const appointmentDateTime = new Date(date)
  appointmentDateTime.setHours(hours, minutes, 0, 0)
  
  // Adjust for timezone to ensure ISO string is correct
  const timezoneOffset = appointmentDateTime.getTimezoneOffset() * 60000;
  const adjustedDate = new Date(appointmentDateTime.getTime() - timezoneOffset);
  const formattedDateTime = adjustedDate.toISOString();


  try {
    const confirmationResult = await sendAppointmentConfirmation({
      ...rest,
      appointmentDateTime: formattedDateTime,
      service: service,
    })

    if (!confirmationResult.confirmationSent) {
      console.error('AI Confirmation failed:', confirmationResult.message);
      return { success: false, message: confirmationResult.message || 'AI flow failed.' }
    }

    console.log('Appointment created and confirmation sent:', validatedFields.data)
    
    return { success: true }

  } catch (error) {
    console.error('Appointment creation failed:', error)
    return {
      success: false,
      message: error instanceof Error ? error.message : "An unknown error occurred.",
    }
  }
}
