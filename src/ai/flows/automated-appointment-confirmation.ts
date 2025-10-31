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
  appointmentDateTime: z.string().describe('The date and time of the appointment in ISO 8601 format (e.g., YYYY-MM-DDTHH:mm:ss.sssZ).'),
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
  prompt: `You are an automated assistant responsible for sending appointment confirmations to patients. You MUST determine the user's local time from the provided ISO 8601 appointmentDateTime and format it in a friendly way for the confirmation message (e.g., "August 23, 2024 at 10:30 AM"). Assume the user is in the Luanda, Angola timezone (WAT, GMT+1).

  Patient Name: {{{patientName}}}
  Appointment Date/Time (ISO 8601): {{{appointmentDateTime}}}
  Service: {{{service}}}

  Based on the preferred contact method ({{{contactMethod}}}), send a confirmation message to the patient via {{{contactDetails}}}. The service name in the message should be human-readable (e.g., 'Cardiology' instead of 'cardiology').

  Respond in the following JSON format:
  {
    "confirmationSent": true/false, // Indicate if the message was sent successfully
    "message": "Confirmation message details here, including the formatted friendly date and time."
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
      
      return {
        confirmationSent: output.confirmationSent,
        message: output.message,
      };
    } catch (error: any) {
      console.error('Failed to send confirmation:', error);
      return {
        confirmationSent: false,
        message: `Failed to send appointment confirmation. ${error.message || 'Unknown error'}`,
      };
    }
  }
);
