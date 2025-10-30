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
  service: z.string().describe('The type of service for the appointment.'),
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
  prompt: `You are an automated assistant responsible for sending appointment confirmations to patients. You MUST determine the user's local time from the provided ISO 8601 appointmentDateTime and format it in a friendly way for the confirmation message.

  Patient Name: {{{patientName}}}
  Appointment Date/Time: {{{appointmentDateTime}}}
  Service: {{{service}}}

  Based on the preferred contact method ({{{contactMethod}}}), send a confirmation message to the patient via {{{contactDetails}}}.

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
      // In a real application, you would integrate with an email/WhatsApp service here
      // For this example, we'll simulate sending the confirmation
      const {output} = await sendAppointmentConfirmationPrompt(input);

      // The AI is expected to format the message, but we provide a fallback.
      const fallbackMessage = `Appointment for ${input.service} with ${input.patientName} on ${new Date(input.appointmentDateTime).toLocaleString()} has been confirmed. A message was sent to ${input.contactDetails} via ${input.contactMethod}.`;
      
      return {
        confirmationSent: true,
        message: output?.message || fallbackMessage,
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
