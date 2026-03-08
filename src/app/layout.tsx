import type { Metadata } from 'next';
import { Instrument_Serif, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const instrumentSerif = Instrument_Serif({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'CTC to In-Hand Salary Calculator — India 2025-26',
  description:
    'Calculate your actual monthly in-hand pay from CTC. Compare New vs Old tax regime, run a reverse calculator for salary negotiation. Free, private, no login.',
  keywords: [
    'salary calculator india',
    'ctc to in-hand calculator',
    'take home salary calculator',
    'new regime tax calculator',
    'old regime tax calculator',
    'epf calculator',
    'professional tax calculator',
  ],
  openGraph: {
    title: 'CTC to In-Hand Salary Calculator — India 2025-26',
    description: 'Calculate your actual monthly in-hand pay from CTC. Compare New vs Old tax regime, run a reverse calculator for salary negotiation. Free, private, no login.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${plusJakarta.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} font-sans antialiased`}
        style={{ fontFamily: 'var(--font-sans)' }}
      >
        {children}
      </body>
    </html>
  );
}
