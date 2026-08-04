import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Navbar from '../components/Navbar';
import ScrollToTop from '../components/ScrollToTop';
import SmoothScroll from '../components/SmoothScroll';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'ProdXStudio — Your Fractional Product Team',
  description:
    'ProdXStudio is your fractional product team. We partner with founders to validate, build, and launch MVPs without the overhead.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <SmoothScroll>
          <ScrollToTop />
          <Navbar />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
