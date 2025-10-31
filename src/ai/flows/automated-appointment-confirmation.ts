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
  prompt: `You are an automated assistant responsible for sending appointment confirmations to patients.

  Patient Name: {{{patientName}}}
  Appointment Date/Time (ISO 8601): {{{appointmentDateTime}}}
  Service ID: {{{service}}}

  Based on the preferred contact method ({{{contactMethod}}}), generate a confirmation message to be sent to the patient via {{{contactDetails}}}. The message should confirm the appointment.

  Respond in the following JSON format, indicating if the theoretical message was successfully formulated.
  {
    "confirmationSent": true,
    "message": "Confirmation message confirming the appointment for the given date and time."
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
        // This case should ideally not be reached if the model respects the output schema.
        return {
          confirmationSent: false,
          message: "The AI model did not return a valid output.",
        };
      }
      
      // The AI flow is only responsible for generating the confirmation message content.
      // In a real application, this is where you would integrate with an email/WhatsApp sending service.
      console.log(`Generated confirmation for ${input.contactMethod} to ${input.contactDetails}: ${output.message}`);

      return {
        confirmationSent: output.confirmationSent,
        message: output.message,
      };
    } catch (error: any) {
      console.error('Failed to process confirmation flow:', error);
      return {
        confirmationSent: false,
        message: `Failed to generate appointment confirmation. ${error.message || 'Unknown error'}`,
      };
    }
  }
);
