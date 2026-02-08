'use client';

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { PaymentForm } from './payment-form';
import { useI18n } from '@/lib/i18n';
import type { Product, PaymentMethod } from '@/lib/types';

interface PaymentModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  paymentMethods: PaymentMethod[];
}

export function PaymentModal({ product, isOpen, onClose, paymentMethods }: PaymentModalProps) {
  const { t, lang } = useI18n();

  if (!product) return null;

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
        <SheetHeader className="mb-6">
          <SheetTitle className="text-2xl font-headline">{t('payment_title')}</SheetTitle>
          <SheetDescription>
            {t('payment_for', { productName: product.name[lang] })}
          </SheetDescription>
        </SheetHeader>
        <PaymentForm product={product} paymentMethods={paymentMethods} onSuccess={onClose}/>
      </SheetContent>
    </Sheet>
  );
}
