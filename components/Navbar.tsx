import React, { useState, useEffect } from 'react';
import { NAV_ITEMS } from '../constants';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    let frame = 0;

    // Passive: tells the browser we will never preventDefault, so it can keep
    // scrolling without waiting on this handler. Without it every scroll event
    // blocks the compositor, which is the main cause of scroll jank.
    // rAF-throttled so we read scrollY at most once per frame.
    const handleScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        setIsScrolled(window.scrollY > 20);
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  // Handle hash scrolling when on home page
  const handleNavClick = (e: React.MouseEvent<HTMLElement>, href: string, isExternal?: boolean) => {
    setIsMobileMenuOpen(false);
    
    if (isExternal && href.includes('#')) {
      // Logic handled by ScrollToTop component or native behavior if on same page
      const targetId = href.split('#')[1];
      const element = document.getElementById(targetId);
      if (element) {
         e.preventDefault();
         element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  return (
    <>
      <nav className={`navbar ${isScrolled || location.pathname !== '/' ? 'scrolled' : ''}`}>
        <div className="container nav-container">
          <Link to="/" className="nav-logo">
            ProdXStudio
          </Link>

          <div className="nav-links">
            {NAV_ITEMS.map((item) => {
               if (item.isExternal) {
                 return (
                    <a
                      key={item.label}
                      href={item.href}
                      className="nav-item"
                      onClick={(e) => handleNavClick(e, item.href, true)}
                    >
                      {item.label}
                    </a>
                 );
               }
               return (
                 <Link
                   key={item.label}
                   to={item.href}
                   className="nav-item"
                 >
                   {item.label}
                 </Link>
               );
            })}
          </div>

          <button className="mobile-toggle" onClick={toggleMenu}>
             <Menu size={28} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mobile-menu"
          >
            <button className="mobile-close" onClick={toggleMenu}>
              <X size={32} />
            </button>
            {NAV_ITEMS.map((item) => {
               if (item.isExternal) {
                 return (
                   <a
                     key={item.label}
                     href={item.href}
                     onClick={(e) => handleNavClick(e, item.href, true)}
                     className="mobile-link"
                   >
                     {item.label}
                   </a>
                 );
               }
               return (
                 <Link
                   key={item.label}
                   to={item.href}
                   onClick={() => setIsMobileMenuOpen(false)}
                   className="mobile-link"
                 >
                   {item.label}
                 </Link>
               );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;