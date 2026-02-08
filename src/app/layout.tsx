import type { Metadata } from 'next';
import { I18nProvider } from '@/lib/i18n';
import { Toaster } from "@/components/ui/toaster"
import './globals.css';
import { AuthProvider } from '@/auth/provider';
import { FirebaseClientProvider } from '@/firebase';

export const metadata: Metadata = {
  title: 'Market',
  description: 'Your one-stop shop for specialized servers and tools.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
      </head>
      <body className="font-body antialiased">
        <I18nProvider>
          <FirebaseClientProvider>
            <AuthProvider>
              {children}
              <Toaster />
            </AuthProvider>
          </FirebaseClientProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
