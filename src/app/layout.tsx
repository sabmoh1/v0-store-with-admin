import type { Metadata } from 'next';
import { I18nProvider } from '@/lib/i18n';
import { UserProvider } from '@/context/user-context';
import { Toaster } from "@/components/ui/toaster"
import './globals.css';

export const metadata: Metadata = {
  title: 'Shadow Market',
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300..700&display=swap" rel="stylesheet" />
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
