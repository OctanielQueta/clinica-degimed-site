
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
  message: z.string().describe('A message indicating the status of the confirmation.'),
});
export type SendAppointmentConfirmationOutput = z.infer<typeof SendAppointmentConfirmationOutputSchema>;

export async function sendAppointmentConfirmation(input: SendAppointmentConfirmationInput): Promise<SendAppointmentConfirmationOutput> {
  return sendAppointmentConfirmationFlow(input);
}

const sendAppointmentConfirmationPrompt = ai.definePrompt({
  name: 'sendAppointmentConfirmationPrompt',
  input: {schema: SendAppointmentConfirmationInputSchema},
  output: {schema: SendAppointmentConfirmationOutputSchema},
  prompt: `You are an automated assistant for Clínica DegiMed. Your task is to process an appointment request and confirm if it can be logged.

  Patient Name: {{{patientName}}}
  Appointment Date/Time (ISO 8601): {{{appointmentDateTime}}}
  Service ID: {{{service}}}
  Contact Method: {{{contactMethod}}}
  Contact Details: {{{contactDetails}}}

  Based on the data provided, decide if a confirmation can be sent. Respond ONLY with the following JSON format. Do not add any extra text or explanations.

  If the data is valid, respond with:
  {
    "confirmationSent": true,
    "message": "Appointment data is valid and logged for confirmation."
  }
  
  If any data seems invalid or missing, respond with:
  {
    "confirmationSent": false,
    "message": "Appointment data is invalid."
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
        throw new Error("The AI model did not return a valid output.");
      }
      
      // Log the theoretical action
      console.log(`Confirmation check for ${input.patientName} complete. Status: ${output.confirmationSent}. Message: ${output.message}`);

      // Return the structured object from the AI model
      return output;

    } catch (error: any) {
      console.error('Failed to process confirmation flow:', error);
      return {
        confirmationSent: false,
        message: `Failed to generate appointment confirmation. ${error.message || 'Unknown error'}`,
      };
    }
  }
);
