'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { lenisRef } from './SmoothScroll';

/**
 * Next.js's App Router doesn't expose the URL hash via any navigation hook
 * (hash fragments never reach the server), so this reads window.location.hash
 * directly on pathname change instead of react-router's useLocation().hash.
 */
export default function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        setTimeout(() => {
          if (lenisRef.current) {
            lenisRef.current.scrollTo(element, { duration: 1 });
          } else {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      }
    } else if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return null;
}
