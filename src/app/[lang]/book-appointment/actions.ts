'use server'

import { z } from 'zod'
import { sendAppointmentConfirmation } from '@/ai/flows/automated-appointment-confirmation'
import { getServiceInfo } from '@/lib/data'
import { getDictionary } from '@/lib/get-dictionary'
import { i18n } from '@/i18n-config'
import { format } from 'date-fns'

const formSchema = z.object({
  date: z.date(),
  time: z.string(),
  patientName: z.string(),
  contactDetails: z.string(),
  service: z.string(),
  contactMethod: z.enum(['email', 'whatsapp']),
})

type FormValues = z.infer<typeof formSchema>;

// We need a dictionary to get the service name.
const dictionaries = {
  en: () => import('@/dictionaries/en.json').then((module) => module.default),
  pt: () => import('@/dictionaries/pt.json').then((module) => module.default),
}

async function getServiceName(serviceId: string, lang: 'en' | 'pt') {
    const dictionary = await dictionaries[lang]();
    const { title: serviceName } = getServiceInfo(serviceId, dictionary);
    return serviceName;
}


export async function createAppointment(values: FormValues, lang: 'en' | 'pt') {
  const validatedFields = formSchema.safeParse(values)

  if (!validatedFields.success) {
    return { success: false, message: 'Invalid form data.' }
  }

  const { date, time, service: serviceId, ...rest } = validatedFields.data

  const [hours, minutes] = time.split(':').map(Number)
  const appointmentDateTime = new Date(date)
  appointmentDateTime.setHours(hours, minutes)
  
  // Format the date and time in a simple, non-locale-dependent way for the backend/AI
  const formattedDateTime = format(appointmentDateTime, "yyyy-MM-dd'T'HH:mm:ss");
  
  const serviceName = await getServiceName(serviceId, lang);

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
    
    // Use the user's current language for the success message
    const dictionary = await dictionaries[lang]();
    return { success: true, message: dictionary.booking.success_message }

  } catch (error) {
    console.error('Appointment creation failed:', error)
    // Use the user's current language for the error message
    const dictionary = await dictionaries[lang]();
    return {
      success: false,
      message: error instanceof Error ? error.message : dictionary.booking.error_message,
    }
  }
}
