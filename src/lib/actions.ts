'use server';

import { verifyPaymentDetails } from '@/ai/flows/verify-payment-details';
import type { VerifyPaymentDetailsInput } from '@/ai/flows/verify-payment-details';
import { z } from 'zod';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

function getSupabaseAdmin(): SupabaseClient {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}

const FormSchema = z.object({
  transactionId: z.string().min(1, 'Transaction ID is required.'),
  paymentScreenshot: z.any().refine((file) => file.size > 0, 'Screenshot is required.'),
  expectedPaymentAmount: z.number(),
  paymentMethod: z.string(),
  userId: z.string(),
  productId: z.string(),
  productNameEn: z.string(),
  productNameRu: z.string(),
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
    userId: formData.get('userId'),
    productId: formData.get('productId'),
    productNameEn: formData.get('productNameEn'),
    productNameRu: formData.get('productNameRu'),
    paymentScreenshot,
  };

  const validatedFields = FormSchema.safeParse(rawFormData);
  if (!validatedFields.success) {
    return { success: false, error: 'Invalid form data.' };
  }

  const { transactionId, expectedPaymentAmount, paymentMethod, userId, productId, productNameEn, productNameRu } = validatedFields.data;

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

    // Save purchase to Supabase regardless of AI result
    const { error: dbError } = await getSupabaseAdmin()
      .from('purchases')
      .insert({
        user_id: userId,
        product_id: productId,
        product_name_en: productNameEn,
        product_name_ru: productNameRu,
        price: expectedPaymentAmount,
        payment_method: paymentMethod,
        transaction_id: transactionId,
        screenshot_data: paymentScreenshotDataUri,
        status: 'pending',
      });

    if (dbError) {
      console.error('DB save error:', dbError);
    }

    return { success: true, data: result };
  } catch (error) {
    console.error('Verification failed:', error);
    return { success: false, error: 'AI verification process failed.' };
  }
}
