'use client';

import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { ProductCard } from '@/components/product-card';
import { products, paymentMethods } from '@/lib/products';
import { useI18n } from '@/lib/i18n';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { Product } from '@/lib/types';
import { useState } from 'react';
import { PaymentModal } from '@/components/payment-modal';

export default function Home() {
  const { t, lang } = useI18n();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const categories = Array.from(new Set(products.map((p) => p.category)));

  const handlePurchase = (product: Product) => {
    setSelectedProduct(product);
  };

  return (
    <>
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1 px-4 py-8 md:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-6xl font-bold font-headline neon-text tracking-wider">
                {t('welcome')}
              </h1>
              <p className="mt-4 text-lg text-muted-foreground">{t('subtitle')}</p>
            </div>

            <Tabs defaultValue="all" className="w-full">
              <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-8">
                <TabsTrigger value="all">{t('category_all')}</TabsTrigger>
                {categories.map((category) => (
                  <TabsTrigger key={category} value={category}>
                    {t(`category_${category}`)}
                  </TabsTrigger>
                ))}
              </TabsList>

              <TabsContent value="all">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {products.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onPurchase={() => handlePurchase(product)}
                    />
                  ))}
                </div>
              </TabsContent>

              {categories.map((category) => (
                <TabsContent key={category} value={category}>
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {products
                      .filter((p) => p.category === category)
                      .map((product) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          onPurchase={() => handlePurchase(product)}
                        />
                      ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </main>
        <Footer />
      </div>
      <PaymentModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        paymentMethods={paymentMethods}
      />
    </>
  );
}
