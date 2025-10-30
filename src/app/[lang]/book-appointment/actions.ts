'use server'

import { z } from 'zod'
import { sendAppointmentConfirmation } from '@/ai/flows/automated-appointment-confirmation'
import { format } from 'date-fns'
import { enUS, pt } from 'date-fns/locale'
import { getServiceInfo } from '@/lib/data'
import { getDictionary } from '@/lib/get-dictionary'
import { i18n } from '@/i18n-config'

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

  const { date, time, service: serviceId, ...rest } = validatedFields.data

  const [hours, minutes] = time.split(':').map(Number)
  const appointmentDateTime = new Date(date)
  appointmentDateTime.setHours(hours, minutes)
  
  // This needs a locale to format correctly, but we don't know the user's lang here easily.
  // The AI flow expects ISO format, so let's format it that way.
  const formattedDateTime = appointmentDateTime.toISOString();
  
  // We need a dictionary to get the service name. We'll just use the default locale.
  const dictionary = await getDictionary(i18n.defaultLocale);
  const { title: serviceName } = getServiceInfo(serviceId, dictionary);

  try {
    const confirmationResult = await sendAppointmentConfirmation({
      ...rest,
      appointmentDateTime: formattedDateTime,
      service: serviceName,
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
