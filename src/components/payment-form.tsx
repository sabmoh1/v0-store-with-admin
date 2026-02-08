'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { useI18n } from '@/lib/i18n';
import type { Product, PaymentMethod } from '@/lib/types';
import { handlePaymentVerification } from '@/lib/actions';
import { Loader2, Copy, Check, AlertTriangle, Info, Bot } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useUser } from '@/context/user-context';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

interface PaymentFormProps {
  product: Product;
  paymentMethods: PaymentMethod[];
  onSuccess: () => void;
}

const formSchema = z.object({
  paymentMethod: z.string().min(1, 'Payment method is required.'),
  transactionId: z.string().min(1, 'Transaction ID is required.'),
  paymentScreenshot: z
    .custom<FileList>()
    .refine((files) => files?.length > 0, 'Screenshot is required.')
    .refine((files) => files?.[0]?.size <= 5 * 1024 * 1024, 'Max file size is 5MB.')
    .refine(
      (files) => ['image/jpeg', 'image/png', 'image/webp'].includes(files?.[0]?.type),
      'Only .jpg, .png, and .webp formats are supported.'
    ),
});

export function PaymentForm({ product, paymentMethods, onSuccess }: PaymentFormProps) {
  const { t } = useI18n();
  const { toast } = useToast();
  const { addPurchase } = useUser();
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState<any>(null);
  const [isCopied, setIsCopied] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      transactionId: '',
      paymentMethod: '',
    },
  });

  const handleMethodChange = (methodName: string) => {
    setSelectedMethod(paymentMethods.find((m) => m.name === methodName) || null);
    form.setValue('paymentMethod', methodName);
  };

  const copyToClipboard = () => {
    if (selectedMethod) {
      navigator.clipboard.writeText(selectedMethod.address);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsVerifying(true);
    setVerificationResult(null);

    const formData = new FormData();
    formData.append('transactionId', values.transactionId);
    formData.append('paymentMethod', values.paymentMethod);
    formData.append('expectedPaymentAmount', product.price.toString());
    formData.append('paymentScreenshot', values.paymentScreenshot[0]);

    const result = await handlePaymentVerification(formData);
    setIsVerifying(false);

    if (result.success) {
        setVerificationResult(result.data);
        if (result.data.isAuthentic) {
            toast({
                title: t('payment_verified_success_title'),
                description: t('payment_verified_success_desc'),
            });
            addPurchase(product);
            setTimeout(onSuccess, 1000);
        } else {
             toast({
                variant: 'destructive',
                title: t('payment_verified_fail_title'),
                description: result.data.notes || t('payment_verified_fail_desc'),
            });
        }
    } else {
        toast({
            variant: 'destructive',
            title: t('payment_verified_fail_title'),
            description: result.error || t('payment_verified_fail_desc'),
        });
    }
  };

  return (
    <div className="space-y-6">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <FormField
            control={form.control}
            name="paymentMethod"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('payment_method')}</FormLabel>
                <Select onValueChange={handleMethodChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder={t('select_payment_method')} />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {paymentMethods.map((method) => (
                      <SelectItem key={method.name} value={method.name}>
                        {method.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          {selectedMethod && (
            <Card className="bg-secondary">
              <CardHeader>
                <CardTitle className="text-base">{selectedMethod.name}</CardTitle>
                <CardDescription>{t('contact_telegram')}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-2 rounded-md bg-background p-3">
                  <p className="flex-1 truncate text-sm font-mono">{selectedMethod.address}</p>
                  <Button type="button" variant="ghost" size="icon" onClick={copyToClipboard}>
                    {isCopied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          <FormField
            control={form.control}
            name="transactionId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('transaction_id')}</FormLabel>
                <FormControl>
                  <Input placeholder="0x..." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="paymentScreenshot"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('payment_screenshot')}</FormLabel>
                <FormControl>
                  <Input type="file" accept="image/png, image/jpeg, image/webp" onChange={(e) => field.onChange(e.target.files)} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <Button type="submit" className="w-full" disabled={isVerifying || !selectedMethod}>
            {isVerifying ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {t('verifying_payment')}
              </>
            ) : (
              t('verify_payment')
            )}
          </Button>
        </form>
      </Form>
      {verificationResult && (
        <Alert variant={verificationResult.isAuthentic ? "default" : "destructive"}>
            <Bot className="h-4 w-4" />
            <AlertTitle className="flex items-center gap-2">AI Verification Result</AlertTitle>
            <AlertDescription className="space-y-2 mt-2">
               <p><span className="font-semibold">{t('notes')}:</span> {verificationResult.notes}</p>
               <p><span className="font-semibold">{t('confidence')}:</span> {Math.round(verificationResult.confidenceLevel * 100)}%</p>
            </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
