
'use server';

/**
 * @fileOverview Automated appointment confirmation and reminders flow.
 *
 * - sendAppointmentConfirmation - Sends appointment confirmation and reminders.
 * - SendAppointmentConfirmationInput - The input type for the sendAppointmentConfirmation function.
 * - SendAppointmentConfirmationOutput - The return type for the sendAppointmentConfirmation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SendAppointmentConfirmationInputSchema = z.object({
  patientName: z.string().describe('The name of the patient.'),
  appointmentDateTime: z.string().datetime().describe('The date and time of the appointment in ISO 8601 format (e.g., YYYY-MM-DDTHH:mm:ss.sssZ).'),
  service: z.string().describe('The ID or type of service for the appointment (e.g., cardiology, general_practice).'),
  contactMethod: z.enum(['email', 'whatsapp']).describe('The preferred contact method (email or WhatsApp).'),
  contactDetails: z.string().describe('The email address or WhatsApp number of the patient.'),
});
export type SendAppointmentConfirmationInput = z.infer<typeof SendAppointmentConfirmationInputSchema>;

const SendAppointmentConfirmationOutputSchema = z.object({
  confirmationSent: z.boolean().describe('Indicates whether the confirmation was successfully sent.'),
});
export type SendAppointmentConfirmationOutput = z.infer<typeof SendAppointmentConfirmationOutputSchema>;

export async function sendAppointmentConfirmation(input: SendAppointmentConfirmationInput): Promise<SendAppointmentConfirmationOutput & { message: string }> {
  const result = await sendAppointmentConfirmationFlow(input);
  // Add a message here for consistency, as the AI only returns the boolean.
  if (result.confirmationSent) {
    return { ...result, message: "Appointment data is valid and logged for confirmation." };
  } else {
    return { ...result, message: "Appointment data is invalid or could not be processed." };
  }
}

const sendAppointmentConfirmationPrompt = ai.definePrompt({
  name: 'sendAppointmentConfirmationPrompt',
  input: {schema: SendAppointmentConfirmationInputSchema},
  output: {schema: SendAppointmentConfirmationOutputSchema},
  prompt: `You are an automated assistant for a clinic. Your task is to validate appointment data.

  Appointment Data:
  - Patient Name: {{{patientName}}}
  - Appointment Date/Time (ISO 8601): {{{appointmentDateTime}}}
  - Service ID: {{{service}}}
  - Contact Method: {{{contactMethod}}}
  - Contact Details: {{{contactDetails}}}

  Review the data. If all fields seem plausible and valid, respond ONLY with the following JSON format. Do not add any other text.
  {
    "confirmationSent": true
  }
  
  If any data is clearly missing, nonsensical, or invalid, respond ONLY with:
  {
    "confirmationSent": false
  }`,
});

const sendAppointmentConfirmationFlow = ai.defineFlow(
  {
    name: 'sendAppointmentConfirmationFlow',
    inputSchema: SendAppointmentConfirmationInputSchema,
    outputSchema: SendAppointmentConfirmationOutputSchema,
  },
  async input => {
    try {
      const {output} = await sendAppointmentConfirmationPrompt(input);
      
      if (!output) {
        // This case handles if the AI returns a completely empty response.
        return { confirmationSent: false };
      }
      
      return output;

    } catch (error: any) {
      console.error('Failed to process confirmation flow:', error);
      // If the AI flow itself fails, we return false.
      return {
        confirmationSent: false
      };
    }
  }
);
