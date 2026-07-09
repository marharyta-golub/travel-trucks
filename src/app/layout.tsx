import type { Metadata } from 'next';
import Header from '@/components/Header/Header';
import Providers from './providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'TravelTrucks - Кемпери вашої мрії',
  description: 'Оренда комфортабельних кемперів для ваших подорожей',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uk">
      <body>
        <Providers>
          <Header />
          {children}
        </Providers>
      </body>
    </html>
  );
}
