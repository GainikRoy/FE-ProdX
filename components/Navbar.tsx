'use client';

import React, { useEffect, useRef, useState } from 'react';
import { NAV_ITEMS } from '../constants';
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import * as Dialog from '@radix-ui/react-dialog';
import { lenisRef } from './SmoothScroll';
import './ui/Button.css';
import './Navbar.css';

const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isEcosystemOpen, setIsEcosystemOpen] = useState(false);
  const ecosystemRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const isEcosystemPage = pathname === '/';
  const isProductPage = pathname === '/product-incubator';
  const isMarketingPage = pathname === '/marketing';
  const isStartBuildingPage = pathname === '/start-building';
  const productNavItems = NAV_ITEMS.map((item) => ({
    ...item,
    href: item.href === '/' ? '/product-incubator' : item.href.replace('/#', '/product-incubator#'),
  }));
  const navItems = isEcosystemPage
    ? [
        { label: 'The System', href: '/#system', isExternal: true },
        { label: 'What We Do', href: '/#pillars', isExternal: true },
        { label: 'Journey', href: '/#journey', isExternal: true },
        { label: 'Find Your Fit', href: '/#find-your-fit', isExternal: true },
        { label: 'Contact', href: '/#contact', isExternal: true },
      ]
    : isMarketingPage
    ? [
        { label: 'Growth Pattern', href: '/marketing#growth-pattern', isExternal: true },
        { label: 'What We Do', href: '/marketing#what-we-do', isExternal: true },
        { label: 'Brands', href: '/marketing#brands', isExternal: true },
        { label: 'How We Grow', href: '/marketing#how-we-grow', isExternal: true },
        { label: 'Engagement', href: '/marketing#engagement', isExternal: true },
      ]
    : productNavItems;
  const pageNavItems = navItems.filter((item) => item.label !== 'Home');
  const logoHref = isMarketingPage ? '/marketing' : isProductPage ? '/product-incubator' : '/';

  useEffect(() => {
    setIsEcosystemOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isEcosystemOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (ecosystemRef.current && !ecosystemRef.current.contains(event.target as Node)) {
        setIsEcosystemOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsEcosystemOpen(false);
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isEcosystemOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLElement>, href: string, isExternal?: boolean) => {
    setIsMobileMenuOpen(false);
    if (isExternal && href.includes('#') && href.split('#')[0] === pathname) {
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
      <div className="navbar-stack" ref={ecosystemRef}>
      <nav className="navbar-pill">
        {isStartBuildingPage ? (
          <button type="button" className="nav-logo nav-logo-back" aria-label="Go back" onClick={() => window.history.back()}>
            <Image src="/prodx-studio-logo.png" alt="ProdX Studio" width={700} height={344} priority />
          </button>
        ) : (
          <Link href={logoHref} className="nav-logo" aria-label="ProdX Studio home">
            <Image src="/prodx-studio-logo.png" alt="ProdX Studio" width={700} height={344} priority />
          </Link>
        )}

        <button
          type="button"
          className="ecosystem-trigger"
          aria-expanded={isEcosystemOpen}
          aria-controls="ecosystem-menu"
          onClick={() => setIsEcosystemOpen((open) => !open)}
        >
          Explore <ChevronDown size={14} />
        </button>

        <div className="nav-links">
          {pageNavItems.map((item) =>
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

        {isMarketingPage ? (
          <Link href="/start-building?ref=marketing_navbar" className="ui-btn ui-btn-primary nav-cta">Let&apos;s grow</Link>
        ) : isEcosystemPage ? (
          <Link href="/start-building?ref=ecosystem_navbar" className="ui-btn ui-btn-primary nav-cta">Let&apos;s talk</Link>
        ) : (
          <Link href="/start-building?ref=navbar" className="ui-btn ui-btn-primary nav-cta">Let&apos;s talk</Link>
        )}

        <Dialog.Root open={isMobileMenuOpen} onOpenChange={(open) => { setIsMobileMenuOpen(open); if (open) setIsEcosystemOpen(false); }}>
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
              <div className="mobile-ecosystem">
                <p className="mobile-menu-label">ProdX ecosystem</p>
                <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className={`mobile-ecosystem-link mobile-ecosystem-overview ${isEcosystemPage ? 'is-current' : ''}`}>
                  <span><small>Overview</small><strong>The ProdX Ecosystem</strong><em>Build · Grow · Operate</em></span><ArrowRight size={18} />
                </Link>
                <Link href="/product-incubator" onClick={() => setIsMobileMenuOpen(false)} className={`mobile-ecosystem-link ${isProductPage ? 'is-current' : ''}`}>
                  <span><small>Product</small><strong>Product Incubator</strong><em>Build and launch products</em></span><ArrowRight size={18} />
                </Link>
                <Link href="/marketing" onClick={() => setIsMobileMenuOpen(false)} className={`mobile-ecosystem-link ${pathname === '/marketing' ? 'is-current' : ''}`}>
                  <span><small>Growth</small><strong>Marketing</strong><em>Build repeatable growth</em></span><ArrowRight size={18} />
                </Link>
                <a href="https://www.ciruss.in/" target="_blank" rel="noopener noreferrer" onClick={() => setIsMobileMenuOpen(false)} className="mobile-ecosystem-link mobile-ecosystem-ciruss">
                  <span><small>Operations</small><strong>Ciruss OS</strong><em>Operate and manage D2C brands</em></span><ArrowUpRight size={18} />
                </a>
              </div>
              <div className="mobile-page-nav">
              <p className="mobile-menu-label">On this page</p>
              {pageNavItems.map((item) =>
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
              </div>
              {isMarketingPage ? (
                <Link href="/start-building?ref=marketing_navbar_mobile" onClick={() => setIsMobileMenuOpen(false)} className="ui-btn ui-btn-primary mobile-cta">Let&apos;s grow your brand</Link>
              ) : isEcosystemPage ? (
                <Link href="/start-building?ref=ecosystem_navbar_mobile" onClick={() => setIsMobileMenuOpen(false)} className="ui-btn ui-btn-primary mobile-cta">Find your starting point</Link>
              ) : (
                <Link href="/start-building?ref=navbar-mobile" onClick={() => setIsMobileMenuOpen(false)} className="ui-btn ui-btn-primary mobile-cta">Let&apos;s shape what&apos;s next</Link>
              )}
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </nav>

      <div id="ecosystem-menu" className={`ecosystem-menu ${isEcosystemOpen ? 'is-open' : ''}`} aria-hidden={!isEcosystemOpen}>
        <div className="ecosystem-menu-head">
          <div><p>The ProdX ecosystem</p><span>Build products, grow brands, and operate what comes next.</span></div>
          <button type="button" onClick={() => setIsEcosystemOpen(false)} aria-label="Close ecosystem menu"><X size={18} /></button>
        </div>
        <div className="ecosystem-grid">
          <Link href="/" className={`ecosystem-overview-card ${isEcosystemPage ? 'is-current' : ''}`}>
            <div><span>Ecosystem overview</span><h2>From idea to venture.</h2></div>
            <p>See how Product Incubator, Marketing, and Ciruss OS connect across one company-building journey.</p>
            <strong>Explore the ecosystem <ArrowRight size={16} /></strong>
          </Link>
          <Link href="/product-incubator" className={`ecosystem-card ecosystem-card-product ${isProductPage ? 'is-current' : ''}`}>
            <div className="ecosystem-card-top"><span>Product</span>{isProductPage && <em>You are here</em>}</div>
            <h2>Product Incubator</h2>
            <p>From an early idea to a focused, operating product—with strategy, design, engineering, and technical leadership together.</p>
            <small>Strategy · UX · Engineering · Launch</small>
            <strong>Explore Product Incubator <ArrowRight size={16} /></strong>
          </Link>
          <Link href="/marketing" className={`ecosystem-card ecosystem-card-marketing ${pathname === '/marketing' ? 'is-current' : ''}`}>
            <div className="ecosystem-card-top"><span>Growth</span>{pathname === '/marketing' && <em>You are here</em>}</div>
            <h2>Marketing</h2>
            <p>A connected marketing system across positioning, creative, acquisition, conversion, and retention.</p>
            <small>Strategy · Creative · Performance · Retention</small>
            <strong>Explore Marketing <ArrowRight size={16} /></strong>
          </Link>
          <a href="https://www.ciruss.in/" target="_blank" rel="noopener noreferrer" className="ecosystem-card ecosystem-card-ciruss">
            <div className="ecosystem-card-top"><span>Operations</span><em>Our product</em></div>
            <h2>Ciruss OS</h2>
            <p>The operating system for Indian D2C brands managing compliance, RTO, inventory, and WhatsApp commerce.</p>
            <small>Compliance · RTO · Inventory · WhatsApp</small>
            <strong>Visit Ciruss OS <ArrowUpRight size={16} /></strong>
          </a>
        </div>
        <p className="ecosystem-footnote">One team building products, growing brands, and creating the infrastructure behind them.</p>
      </div>
      </div>
    </header>
  );
};

export default Navbar;
