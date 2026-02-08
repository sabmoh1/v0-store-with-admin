'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { LoginForm } from '@/components/auth/login-form';
import { useI18n } from '@/lib/i18n';
import Link from 'next/link';

export default function LoginPage() {
  const { t } = useI18n();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md border-border/60">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-headline tracking-wider">
            {t('login_title')}
          </CardTitle>
          <CardDescription>{t('login_subtitle_id')}</CardDescription>
        </CardHeader>
        <CardContent>
          <LoginForm />
           <div className="mt-4 text-center text-sm">
              <Link href="/register" className="underline text-muted-foreground hover:text-primary">
                {t('go_to_register')}
              </Link>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
