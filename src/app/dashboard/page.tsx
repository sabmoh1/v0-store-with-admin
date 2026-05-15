'use client';

import { useUser } from '@/auth/provider';
import { useI18n } from '@/lib/i18n';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Loader2, Package, Clock, CheckCircle, XCircle } from 'lucide-react';
import { getSupabaseClient, type PurchaseRecord } from '@/lib/supabase';
import { Badge } from '@/components/ui/badge';

export default function DashboardPage() {
  const { user, loading } = useUser();
  const { t, lang } = useI18n();
  const router = useRouter();
  const [purchases, setPurchases] = useState<PurchaseRecord[]>([]);
  const [purchasesLoading, setPurchasesLoading] = useState(true);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  useEffect(() => {
    if (user) {
      fetchPurchases();
    }
  }, [user]);

  const fetchPurchases = async () => {
    if (!user) return;
    setPurchasesLoading(true);
    const sb = getSupabaseClient();
    const { data } = await sb
      .from('purchases')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });
    setPurchases(data || []);
    setPurchasesLoading(false);
  };

  if (loading || !user) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

  const statusIcon = (status: string) => {
    if (status === 'approved') return <CheckCircle className="h-4 w-4 text-green-500" />;
    if (status === 'rejected') return <XCircle className="h-4 w-4 text-destructive" />;
    return <Clock className="h-4 w-4 text-yellow-500" />;
  };

  const statusBadge = (status: string) => {
    if (status === 'approved') return <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Approved</Badge>;
    if (status === 'rejected') return <Badge variant="destructive">Rejected</Badge>;
    return <Badge variant="secondary" className="text-yellow-400">Pending</Badge>;
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 bg-background px-4 py-8 md:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl space-y-8">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold font-headline tracking-tight">{t('Your Dashboard')}</h1>
            <p className="text-muted-foreground">ID: <span className="text-foreground font-mono">{user.id}</span></p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>{t('purchase_history')}</CardTitle>
              <CardDescription>{t('View your purchase history and manage your account.')}</CardDescription>
            </CardHeader>
            <CardContent>
              {purchasesLoading ? (
                <div className="flex justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              ) : purchases.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <Package className="h-12 w-12 mx-auto mb-4 opacity-30" />
                  <p>{t('no_purchases')}</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {purchases.map((purchase) => (
                    <div key={purchase.id} className="border border-border/60 rounded-lg p-4 space-y-3">
                      <div className="flex items-start justify-between gap-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            {statusIcon(purchase.status)}
                            <span className="font-semibold">
                              {lang === 'ru' ? purchase.product_name_ru : purchase.product_name_en}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {t('payment_method')}: {purchase.payment_method}
                          </p>
                          <p className="text-xs text-muted-foreground font-mono">
                            TX: {purchase.transaction_id}
                          </p>
                        </div>
                        <div className="flex flex-col items-end gap-2 shrink-0">
                          {statusBadge(purchase.status)}
                          <span className="text-sm font-semibold text-primary">${purchase.price}</span>
                        </div>
                      </div>

                      {purchase.status === 'approved' && purchase.product_delivery && (
                        <div className="bg-green-500/10 border border-green-500/30 rounded-md p-3">
                          <p className="text-xs text-green-400 font-semibold mb-1">Your Product:</p>
                          <p className="text-sm font-mono text-green-300 break-all">{purchase.product_delivery}</p>
                        </div>
                      )}

                      {purchase.status === 'rejected' && purchase.admin_note && (
                        <div className="bg-destructive/10 border border-destructive/30 rounded-md p-3">
                          <p className="text-xs text-destructive font-semibold mb-1">Reason:</p>
                          <p className="text-sm text-muted-foreground">{purchase.admin_note}</p>
                        </div>
                      )}

                      <p className="text-xs text-muted-foreground">
                        {new Date(purchase.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  ))}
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
