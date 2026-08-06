'use client';

import React, { useState } from 'react';
import { NAV_ITEMS } from '../constants';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import * as Dialog from '@radix-ui/react-dialog';
import { lenisRef } from './SmoothScroll';
import './ui/Button.css';
import './Navbar.css';

const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const handleNavClick = (e: React.MouseEvent<HTMLElement>, href: string, isExternal?: boolean) => {
    setIsMobileMenuOpen(false);
    if (isExternal && href.includes('#') && pathname === '/') {
      const targetId = href.split('#')[1];
      const element = document.getElementById(targetId);
      if (element) {
        e.preventDefault();
        // Drive the same Lenis instance the page scroll uses — a competing
        // native scrollIntoView animation is what made anchor nav feel slow.
        // No explicit offset: Lenis already reads the [id] scroll-margin-top
        // rule in global.css to clear the floating nav.
        if (lenisRef.current) {
          lenisRef.current.scrollTo(element, { duration: 1 });
        } else {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  };

  return (
    <header className="navbar-shell">
      <nav className="navbar-pill">
        <Link href="/" className="nav-logo">
          ProdXStudio
        </Link>

        <div className="nav-links">
          {NAV_ITEMS.map((item) =>
            item.isExternal ? (
              <a key={item.label} href={item.href} className="nav-item" onClick={(e) => handleNavClick(e, item.href, true)}>
                {item.label}
              </a>
            ) : (
              <Link key={item.label} href={item.href} className="nav-item">
                {item.label}
              </Link>
            )
          )}
        </div>

        <Link href="/start-building?ref=navbar" className="ui-btn ui-btn-primary nav-cta">
          Let&apos;s talk
        </Link>

        <Dialog.Root open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
          <Dialog.Trigger asChild>
            <button className="mobile-toggle" aria-label="Open menu">
              <Menu size={22} />
            </button>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="mobile-overlay" />
            <Dialog.Content className="mobile-menu" aria-describedby={undefined}>
              <Dialog.Title className="sr-only">Navigation menu</Dialog.Title>
              <Dialog.Close asChild>
                <button className="mobile-close" aria-label="Close menu">
                  <X size={26} />
                </button>
              </Dialog.Close>
              {NAV_ITEMS.map((item) =>
                item.isExternal ? (
                  <a key={item.label} href={item.href} onClick={(e) => handleNavClick(e, item.href, true)} className="mobile-link">
                    {item.label}
                  </a>
                ) : (
                  <Link key={item.label} href={item.href} onClick={() => setIsMobileMenuOpen(false)} className="mobile-link">
                    {item.label}
                  </Link>
                )
              )}
              <Link
                href="/start-building?ref=navbar-mobile"
                onClick={() => setIsMobileMenuOpen(false)}
                className="ui-btn ui-btn-primary mobile-cta"
              >
                Let&apos;s shape what&apos;s next
              </Link>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </nav>
    </header>
  );
};

export default Navbar;
