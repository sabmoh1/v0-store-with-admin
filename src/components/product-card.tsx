'use client';

import { Card, CardFooter, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useI18n } from '@/lib/i18n';
import type { Product } from '@/lib/types';
import { DollarSign, ShoppingCart } from 'lucide-react';

type ProductCardProps = {
  product: Product;
  onPurchase: (product: Product) => void;
};

export function ProductCard({ product, onPurchase }: ProductCardProps) {
  const { lang, t } = useI18n();

  return (
    <Card className="flex flex-col overflow-hidden border-border/60 bg-card/80 transition-all hover:border-primary/60 hover:shadow-lg hover:shadow-primary/10">
      <CardHeader className="items-center text-center">
        <CardTitle className="font-headline text-lg pt-4">{product.name[lang]}</CardTitle>
      </CardHeader>
       <CardContent className="flex-1 text-center text-sm text-muted-foreground">
        {product.description[lang]}
      </CardContent>
      <CardFooter className="flex-col items-stretch gap-4 p-4">
        <div className="flex items-center justify-center font-semibold">
          <DollarSign className="h-4 w-4 mr-1 text-primary"/>
          {t('product_price', { price: product.price })}
        </div>
        <Button onClick={() => onPurchase(product)}>
            <ShoppingCart className="mr-2 h-4 w-4" />
            {t('purchase')}
        </Button>
      </CardFooter>
    </Card>
  );
}
