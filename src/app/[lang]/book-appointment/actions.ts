'use server'

import { z } from 'zod'
import { sendAppointmentConfirmation } from '@/ai/flows/automated-appointment-confirmation'
import { format } from 'date-fns'

const formSchema = z.object({
  date: z.date(),
  time: z.string(),
  patientName: z.string(),
  contactDetails: z.string(),
  service: z.string(),
  contactMethod: z.enum(['email', 'whatsapp']),
})

export async function createAppointment(values: z.infer<typeof formSchema>) {
  const validatedFields = formSchema.safeParse(values)

  if (!validatedFields.success) {
    return { success: false, message: 'Invalid form data.' }
  }

  const { date, time, ...rest } = validatedFields.data

  const [hours, minutes] = time.split(':').map(Number)
  const appointmentDateTime = new Date(date)
  appointmentDateTime.setHours(hours, minutes)
  
  const formattedDateTime = format(appointmentDateTime, "yyyy-MM-dd'T'HH:mm:ss");

  try {
    const confirmationResult = await sendAppointmentConfirmation({
      ...rest,
      appointmentDateTime: formattedDateTime,
    })

    if (!confirmationResult.confirmationSent) {
      throw new Error(confirmationResult.message || 'Failed to send confirmation.')
    }

    // Here you would typically save the appointment to your database
    console.log('Appointment created and confirmation sent:', validatedFields.data)
    
    return { success: true, message: confirmationResult.message }

  } catch (error) {
    console.error('Appointment creation failed:', error)
    return {
      success: false,
      message: error instanceof Error ? error.message : 'An unexpected error occurred.',
    }
  }
}
