'use client';

import { useUser } from '@/context/user-context';
import { useI18n } from '@/lib/i18n';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';

export default function DashboardPage() {
  const { user } = useUser();
  const { t, lang } = useI18n();

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 bg-background px-4 py-8 md:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl space-y-8">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold font-headline tracking-tight neon-text">{t('Your Dashboard')}</h1>
            <p className="text-muted-foreground">
              {t('View your purchase history and manage your account.')}
            </p>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>{t('purchase_history')}</CardTitle>
              <CardDescription>{user.name}</CardDescription>
            </CardHeader>
            <CardContent>
              {user.purchases.length > 0 ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>{t('product')}</TableHead>
                      <TableHead>{t('price')}</TableHead>
                      <TableHead className="text-right">{t('date')}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {user.purchases.map((purchase) => (
                      <TableRow key={purchase.purchaseDate}>
                        <TableCell className="font-medium">
                          {purchase.product.name[lang]}
                        </TableCell>
                        <TableCell>${purchase.product.price}</TableCell>
                        <TableCell className="text-right">
                          {new Date(purchase.purchaseDate).toLocaleDateString(lang)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  {t('no_purchases')}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
