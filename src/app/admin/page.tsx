'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getSupabaseClient, type PurchaseRecord } from '@/lib/supabase';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import {
  Loader2,
  LogIn,
  LogOut,
  Users,
  ShoppingBag,
  Clock,
  CheckCircle,
  XCircle,
  Eye,
  Shield,
} from 'lucide-react';

const ADMIN_SESSION_KEY = 'shadow_admin_session';

type Stats = {
  total: number;
  pending: number;
  approved: number;
  rejected: number;
};

export default function AdminPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [purchases, setPurchases] = useState<PurchaseRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState<Stats>({ total: 0, pending: 0, approved: 0, rejected: 0 });
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [selectedPurchase, setSelectedPurchase] = useState<PurchaseRecord | null>(null);
  const [reviewNote, setReviewNote] = useState('');
  const [deliveryContent, setDeliveryContent] = useState('');
  const [reviewLoading, setReviewLoading] = useState(false);
  const [imageModalOpen, setImageModalOpen] = useState(false);
  const [viewingImage, setViewingImage] = useState('');

  useEffect(() => {
    const session = localStorage.getItem(ADMIN_SESSION_KEY);
    if (session === 'true') {
      setIsLoggedIn(true);
    }
  }, []);

  useEffect(() => {
    if (isLoggedIn) {
      fetchPurchases();
    }
  }, [isLoggedIn, filterStatus]);

  const handleLogin = async () => {
    setLoginLoading(true);
    const sb = getSupabaseClient();
    const { data } = await sb
      .from('admin_credentials')
      .select('username')
      .eq('username', username)
      .eq('password', password)
      .maybeSingle();

    setLoginLoading(false);
    if (data) {
      localStorage.setItem(ADMIN_SESSION_KEY, 'true');
      setIsLoggedIn(true);
      toast({ title: 'Admin access granted' });
    } else {
      toast({ variant: 'destructive', title: 'Invalid credentials' });
    }
  };

  const handleLogout = () => {
    localStorage.removeItem(ADMIN_SESSION_KEY);
    setIsLoggedIn(false);
  };

  const fetchPurchases = async () => {
    setLoading(true);
    const sb = getSupabaseClient();
    let query = sb.from('purchases').select('*').order('created_at', { ascending: false });
    if (filterStatus !== 'all') {
      query = query.eq('status', filterStatus);
    }
    const { data } = await query;
    const all = data || [];
    setPurchases(all);

    const { data: allData } = await sb.from('purchases').select('status');
    const allPurchases = allData || [];
    setStats({
      total: allPurchases.length,
      pending: allPurchases.filter((p: any) => p.status === 'pending').length,
      approved: allPurchases.filter((p: any) => p.status === 'approved').length,
      rejected: allPurchases.filter((p: any) => p.status === 'rejected').length,
    });
    setLoading(false);
  };

  const handleReview = async (status: 'approved' | 'rejected') => {
    if (!selectedPurchase) return;
    setReviewLoading(true);
    const sb = getSupabaseClient();

    const { error } = await sb
      .from('purchases')
      .update({
        status,
        admin_note: reviewNote,
        product_delivery: status === 'approved' ? deliveryContent : '',
        reviewed_at: new Date().toISOString(),
      })
      .eq('id', selectedPurchase.id);

    setReviewLoading(false);

    if (error) {
      toast({ variant: 'destructive', title: 'Update failed', description: error.message });
    } else {
      toast({ title: status === 'approved' ? 'Purchase approved' : 'Purchase rejected' });
      setSelectedPurchase(null);
      setReviewNote('');
      setDeliveryContent('');
      fetchPurchases();
    }
  };

  const openReview = (purchase: PurchaseRecord) => {
    setSelectedPurchase(purchase);
    setReviewNote(purchase.admin_note || '');
    setDeliveryContent(purchase.product_delivery || '');
  };

  const statusBadge = (status: string) => {
    if (status === 'approved') return <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Approved</Badge>;
    if (status === 'rejected') return <Badge variant="destructive">Rejected</Badge>;
    return <Badge variant="secondary" className="text-yellow-400">Pending</Badge>;
  };

  if (!isLoggedIn) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background p-4">
        <Card className="w-full max-w-md border-border/60">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <Shield className="h-12 w-12 text-primary" />
            </div>
            <CardTitle className="text-2xl font-headline tracking-wider">Admin Panel</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Username</Label>
              <Input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin"
                onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
              />
            </div>
            <div className="space-y-2">
              <Label>Password</Label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
              />
            </div>
            <Button className="w-full" onClick={handleLogin} disabled={loginLoading}>
              {loginLoading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <LogIn className="h-4 w-4 mr-2" />}
              Login
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur">
        <div className="container flex h-14 items-center justify-between max-w-screen-xl mx-auto px-4">
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-primary" />
            <span className="font-headline font-bold tracking-wider">Admin Panel</span>
          </div>
          <Button variant="ghost" size="sm" onClick={handleLogout}>
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </header>

      <main className="container mx-auto max-w-screen-xl px-4 py-8 space-y-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="border-border/60">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <ShoppingBag className="h-8 w-8 text-primary" />
                <div>
                  <p className="text-2xl font-bold">{stats.total}</p>
                  <p className="text-xs text-muted-foreground">Total Orders</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-border/60">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Clock className="h-8 w-8 text-yellow-500" />
                <div>
                  <p className="text-2xl font-bold text-yellow-500">{stats.pending}</p>
                  <p className="text-xs text-muted-foreground">Pending</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-border/60">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <CheckCircle className="h-8 w-8 text-green-500" />
                <div>
                  <p className="text-2xl font-bold text-green-500">{stats.approved}</p>
                  <p className="text-xs text-muted-foreground">Approved</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-border/60">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <XCircle className="h-8 w-8 text-destructive" />
                <div>
                  <p className="text-2xl font-bold text-destructive">{stats.rejected}</p>
                  <p className="text-xs text-muted-foreground">Rejected</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 flex-wrap">
          {['all', 'pending', 'approved', 'rejected'].map((s) => (
            <Button
              key={s}
              variant={filterStatus === s ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilterStatus(s)}
            >
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </Button>
          ))}
          <Button variant="ghost" size="sm" onClick={fetchPurchases} className="ml-auto">
            Refresh
          </Button>
        </div>

        {/* Purchases list */}
        <div className="space-y-3">
          {loading ? (
            <div className="flex justify-center py-16">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : purchases.length === 0 ? (
            <Card className="border-border/60">
              <CardContent className="py-16 text-center text-muted-foreground">
                <Users className="h-12 w-12 mx-auto mb-4 opacity-30" />
                <p>No purchases found.</p>
              </CardContent>
            </Card>
          ) : (
            purchases.map((purchase) => (
              <Card key={purchase.id} className="border-border/60 hover:border-primary/40 transition-colors">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1 min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-semibold">{purchase.product_name_en}</span>
                        {statusBadge(purchase.status)}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground flex-wrap">
                        <span className="flex items-center gap-1">
                          <Users className="h-3 w-3" />
                          {purchase.user_id}
                        </span>
                        <span>${purchase.price}</span>
                        <span>{purchase.payment_method}</span>
                        <span>{new Date(purchase.created_at).toLocaleDateString()}</span>
                      </div>
                      <p className="text-xs font-mono text-muted-foreground truncate">
                        TX: {purchase.transaction_id}
                      </p>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setViewingImage(purchase.screenshot_data);
                          setImageModalOpen(true);
                        }}
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        Screenshot
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => openReview(purchase)}
                      >
                        Review
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </main>

      {/* Review Dialog */}
      <Dialog open={!!selectedPurchase} onOpenChange={(open) => !open && setSelectedPurchase(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Review Purchase</DialogTitle>
          </DialogHeader>
          {selectedPurchase && (
            <div className="space-y-4">
              <div className="bg-secondary rounded-lg p-3 space-y-1">
                <p className="font-semibold">{selectedPurchase.product_name_en}</p>
                <p className="text-sm text-muted-foreground">User: <span className="font-mono text-foreground">{selectedPurchase.user_id}</span></p>
                <p className="text-sm text-muted-foreground">Amount: <span className="text-primary font-semibold">${selectedPurchase.price}</span></p>
                <p className="text-sm text-muted-foreground">Method: {selectedPurchase.payment_method}</p>
                <p className="text-sm text-muted-foreground font-mono">TX: {selectedPurchase.transaction_id}</p>
              </div>

              <div className="space-y-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={() => {
                    setViewingImage(selectedPurchase.screenshot_data);
                    setImageModalOpen(true);
                  }}
                >
                  <Eye className="h-4 w-4 mr-2" />
                  View Payment Screenshot
                </Button>
              </div>

              <div className="space-y-2">
                <Label>Product Delivery (shown to buyer on approval)</Label>
                <Textarea
                  value={deliveryContent}
                  onChange={(e) => setDeliveryContent(e.target.value)}
                  placeholder="Enter license key, download link, or any delivery content..."
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label>Admin Note (shown to buyer on rejection)</Label>
                <Textarea
                  value={reviewNote}
                  onChange={(e) => setReviewNote(e.target.value)}
                  placeholder="Reason for rejection or additional note..."
                  rows={2}
                />
              </div>
            </div>
          )}
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setSelectedPurchase(null)}
              disabled={reviewLoading}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => handleReview('rejected')}
              disabled={reviewLoading}
            >
              {reviewLoading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <XCircle className="h-4 w-4 mr-2" />}
              Reject
            </Button>
            <Button
              onClick={() => handleReview('approved')}
              disabled={reviewLoading}
              className="bg-green-600 hover:bg-green-700 text-white"
            >
              {reviewLoading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <CheckCircle className="h-4 w-4 mr-2" />}
              Approve
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Image Modal */}
      <Dialog open={imageModalOpen} onOpenChange={setImageModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Payment Screenshot</DialogTitle>
          </DialogHeader>
          <div className="flex justify-center">
            {viewingImage && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={viewingImage}
                alt="Payment screenshot"
                className="max-h-[70vh] w-auto rounded-lg object-contain"
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
