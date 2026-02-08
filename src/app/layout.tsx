import type { Metadata } from 'next';
import { I18nProvider } from '@/lib/i18n';
import { UserProvider } from '@/context/user-context';
import { Toaster } from "@/components/ui/toaster"
import './globals.css';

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
          <UserProvider>
            {children}
            <Toaster />
          </UserProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
