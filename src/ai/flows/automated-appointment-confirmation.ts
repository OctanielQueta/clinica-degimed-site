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
  appointmentDateTime: z.string().describe('The date and time of the appointment (e.g., YYYY-MM-DD HH:MM).'),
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
  prompt: `You are an automated assistant responsible for sending appointment confirmations to patients.\n\n  Patient Name: {{{patientName}}}\n  Appointment Date/Time: {{{appointmentDateTime}}}\n  Service: {{{service}}}\n\n  Based on the preferred contact method ({{{contactMethod}}}), send a confirmation message to the patient via {{{contactDetails}}}.\n\n  Respond in the following JSON format:\n  {
    "confirmationSent": true/false, // Indicate if the message was sent successfully\n    "message": "Confirmation message details here"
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
      return {
        confirmationSent: true,
        message: `Appointment confirmation sent to ${input.contactDetails} via ${input.contactMethod}. ${output?.message || ''}`,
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
