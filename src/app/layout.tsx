import type { Metadata } from 'next';
import Header from '@/components/Header/Header';
import Providers from './providers';
import './globals.css';
import { Toaster } from 'react-hot-toast';

export const metadata: Metadata = {
  title: 'TravelTrucks - Campers of your dreams',
  description: 'Rent comfortable campervans for your perfect road trips',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Header />
          {children}
          <Toaster position="top-right" reverseOrder={false} />
        </Providers>
      </body>
    </html>
  );
}
