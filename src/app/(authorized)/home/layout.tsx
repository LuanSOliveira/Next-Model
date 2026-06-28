import type { Metadata } from 'next';
import { Kanit } from 'next/font/google';
import '../../globals.css';
import { Providers } from '@/providers';
import ThemeInitializer from '@/shared/components/ThemeInitializer';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const kanit = Kanit({
  subsets: ['latin'],
  variable: '--font-kanit',
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'Next Model',
  description: 'Sistema Modelo',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br" suppressHydrationWarning>
      <body className={`${kanit.variable} antialiased`}>
        <Providers>
          <ThemeInitializer />
          <ToastContainer
            className="toast-container"
            style={{ marginTop: 60 }}
          />
          <main className="min-h-screen relative w-full">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
