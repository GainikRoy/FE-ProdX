import { Analytics } from '@vercel/analytics/next';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Navbar from '../components/Navbar';
import ScrollToTop from '../components/ScrollToTop';
import SmoothScroll from '../components/SmoothScroll';
import WebsiteTracking from '../components/WebsiteTracking';
import WhatsAppContact from '../components/WhatsAppContact';
import { DEFAULT_DESCRIPTION, SITE_NAME, SITE_URL } from '../lib/seo';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Startup Product Development & Fractional CTO | ProdX Studio',
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  category: 'technology',
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  icons: {
    // Use one stable, square raster favicon as Google's primary candidate.
    // The same asset is also the Organization logo on the home page.
    icon: [{ url: '/prodx-studio-icon-512.png', type: 'image/png', sizes: '512x512' }],
    shortcut: [{ url: '/prodx-studio-icon-512.png', type: 'image/png' }],
    apple: [{ url: '/apple-touch-icon.png', type: 'image/png', sizes: '180x180' }],
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <WebsiteTracking />
        <SmoothScroll>
          <ScrollToTop />
          <Navbar />
          {children}
          <WhatsAppContact />
        </SmoothScroll>
        <Analytics />
      </body>
    </html>
  );
}
