'use server';

import { verifyPaymentDetails } from '@/ai/flows/verify-payment-details';
import type { VerifyPaymentDetailsInput } from '@/ai/flows/verify-payment-details';
import { z } from 'zod';

const FormSchema = z.object({
  transactionId: z.string().min(1, 'Transaction ID is required.'),
  paymentScreenshot: z.any().refine((file) => file.size > 0, 'Screenshot is required.'),
  expectedPaymentAmount: z.number(),
  paymentMethod: z.string(),
});

type VerificationResult = {
    success: boolean;
    data?: any;
    error?: string;
}

export async function handlePaymentVerification(
  formData: FormData
): Promise<VerificationResult> {
  const paymentScreenshot = formData.get('paymentScreenshot') as File;
  const rawFormData = {
    transactionId: formData.get('transactionId'),
    expectedPaymentAmount: parseFloat(formData.get('expectedPaymentAmount') as string),
    paymentMethod: formData.get('paymentMethod'),
    paymentScreenshot,
  };

  const validatedFields = FormSchema.safeParse(rawFormData);
  if (!validatedFields.success) {
    return {
      success: false,
      error: 'Invalid form data.',
    };
  }

  const { transactionId, expectedPaymentAmount, paymentMethod } = validatedFields.data;

  try {
    const bytes = await paymentScreenshot.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const paymentScreenshotDataUri = `data:${paymentScreenshot.type};base64,${buffer.toString('base64')}`;

    const verificationInput: VerifyPaymentDetailsInput = {
      transactionId,
      paymentScreenshotDataUri,
      expectedPaymentAmount,
      paymentMethod,
    };

    const result = await verifyPaymentDetails(verificationInput);

    return { success: true, data: result };
  } catch (error) {
    console.error('Verification failed:', error);
    return { success: false, error: 'AI verification process failed.' };
  }
}
