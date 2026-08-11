import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Navbar from '../components/Navbar';
import ScrollToTop from '../components/ScrollToTop';
import SmoothScroll from '../components/SmoothScroll';
import WebsiteTracking from '../components/WebsiteTracking';
import WhatsAppContact from '../components/WhatsAppContact';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'ProdXStudio — Your CTO, Product Team, and Growth Partner',
  description:
    'Product strategy, engineering, automation, and investor readiness—in one embedded team from day one.',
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
      </body>
    </html>
  );
}
