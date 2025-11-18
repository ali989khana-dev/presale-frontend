import type { Metadata } from 'next';
import { Space_Grotesk, Alexandria, Instrument_Sans } from 'next/font/google';
import Script from 'next/script';
import { clashGrotesk } from './fonts';
import './globals.css';
import '@rainbow-me/rainbowkit/styles.css';
import { Providers } from '@/components/Providers';
import { GoogleAnalytics } from '@next/third-parties/google';
import { AnalyticsInitializer } from '@/components/AnalyticsInitializer';
// import CustomCursor from '@/components/CustomCursor';

const spaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  subsets: ['latin']
});

const alexandria = Alexandria({
  variable: '--font-alexandria',
  subsets: ['latin']
});

const instrumentSans = Instrument_Sans({
  variable: '--font-instrument-sans',
  subsets: ['latin']
});

export const metadata: Metadata = {
  title: 'Metanews',
  description: 'Metanews Description',
  icons: {
    icon: [
      { url: '/images/favicon.ico', sizes: '32x32', type: 'image/png' },
      { url: '/images/favicon.ico', sizes: '16x16', type: 'image/png' }
    ],
    shortcut: '/images/favicon.ico',
    apple: '/images/favicon.ico'
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${spaceGrotesk.variable} ${clashGrotesk.variable} ${alexandria.variable} ${instrumentSans.variable} antialiased`}
      >
        <Providers>
          {children}
          <GoogleAnalytics gaId="G-PDLLJXP1XJ" />
          <Script id="google-analytics" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-PDLLJXP1XJ');
            `}
          </Script>
          <AnalyticsInitializer />
        </Providers>
        {/* <CustomCursor /> */}
      </body>
    </html>
  );
}
