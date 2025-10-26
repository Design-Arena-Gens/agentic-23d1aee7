import type { Metadata } from 'next';
import './globals.css';
import { Open_Sans, Lato } from 'next/font/google';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';

const openSans = Open_Sans({ subsets: ['latin'], variable: '--font-open-sans' });
const lato = Lato({ subsets: ['latin'], weight: ['300','400','700'], variable: '--font-lato' });

export const metadata: Metadata = {
  title: 'Paws & Pamper Grooming',
  description: 'Warm, modern dog grooming with easy online booking.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${openSans.variable} ${lato.variable}`}>
      <body className="min-h-screen flex flex-col font-sans [--font-sans:var(--font-open-sans)] text-earth-900">
        <NavBar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
