'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { RegisterForm } from '@/components/auth/register-form';
import { useI18n } from '@/lib/i18n';
import Link from 'next/link';

export default function RegisterPage() {
  const { t } = useI18n();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-2xl border-border/60">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-headline tracking-wider">
            {t('register_title')}
          </CardTitle>
          <CardDescription>{t('register_subtitle')}</CardDescription>
        </CardHeader>
        <CardContent>
          <RegisterForm />
           <div className="mt-6 text-center text-sm">
              <Link href="/login" className="underline text-muted-foreground hover:text-primary">
                {t('go_to_login')}
              </Link>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
