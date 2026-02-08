'use server';

/**
 * @fileOverview Verifies payment details using AI by comparing provided details against transaction records.
 *
 * - verifyPaymentDetails - A function that takes payment details and returns a verification result.
 * - VerifyPaymentDetailsInput - The input type for the verifyPaymentDetails function.
 * - VerifyPaymentDetailsOutput - The return type for the verifyPaymentDetails function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VerifyPaymentDetailsInputSchema = z.object({
  transactionId: z.string().describe('The transaction ID provided by the user.'),
  paymentScreenshotDataUri: z
    .string()
    .describe(
      "A screenshot of the payment as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  expectedPaymentAmount: z.number().describe('The expected payment amount.'),
  paymentMethod: z.string().describe('The payment method used (e.g., USDT TRC, BTC BSC).'),
});
export type VerifyPaymentDetailsInput = z.infer<typeof VerifyPaymentDetailsInputSchema>;

const VerifyPaymentDetailsOutputSchema = z.object({
  isAuthentic: z.boolean().describe('Whether the payment details are likely authentic.'),
  confidenceLevel: z
    .number() 
    .min(0)
    .max(1)
    .describe('A confidence score (0 to 1) indicating the reliability of the verification.'),
  notes: z.string().describe('Any additional notes or observations from the verification process.'),
});
export type VerifyPaymentDetailsOutput = z.infer<typeof VerifyPaymentDetailsOutputSchema>;

export async function verifyPaymentDetails(input: VerifyPaymentDetailsInput): Promise<VerifyPaymentDetailsOutput> {
  return verifyPaymentDetailsFlow(input);
}

const verifyPaymentDetailsPrompt = ai.definePrompt({
  name: 'verifyPaymentDetailsPrompt',
  input: {schema: VerifyPaymentDetailsInputSchema},
  output: {schema: VerifyPaymentDetailsOutputSchema},
  prompt: `You are an expert in verifying cryptocurrency payment details.

  Analyze the provided transaction ID, payment screenshot, expected payment amount, and payment method to determine if the payment is authentic.

  Consider the following:
  - Consistency between the transaction ID and the details in the screenshot.
  - Whether the amount in the screenshot matches the expected payment amount.
  - Whether the payment method aligns with the details provided.
  - Any anomalies or inconsistencies that may indicate fraud.

  Provide a confidence level (0 to 1) indicating the reliability of your verification.

  Transaction ID: {{{transactionId}}}
  Payment Screenshot: {{media url=paymentScreenshotDataUri}}
  Expected Payment Amount: {{{expectedPaymentAmount}}}
  Payment Method: {{{paymentMethod}}}

  Return your assessment in the following JSON format:
  {
    "isAuthentic": true/false,
    "confidenceLevel": 0.0 to 1.0,
    "notes": "Any relevant notes about the verification."
  }`,
});

const verifyPaymentDetailsFlow = ai.defineFlow(
  {
    name: 'verifyPaymentDetailsFlow',
    inputSchema: VerifyPaymentDetailsInputSchema,
    outputSchema: VerifyPaymentDetailsOutputSchema,
  },
  async input => {
    const {output} = await verifyPaymentDetailsPrompt(input);
    return output!;
  }
);
