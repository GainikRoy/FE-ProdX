import React from 'react';
import { CONTACT_INFO } from '../constants';
import { Mail } from 'lucide-react';
import Button from './ui/Button';
import Pill from './ui/Pill';
import './Contact.css';

/**
 * lucide-react dropped brand/logo icons (LinkedIn, Twitter/X) in its v1
 * major — inlined here instead of pinning to an old icon-library version.
 */
const LinkedinIcon: React.FC<{ size?: number }> = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm6.5 0h3.83v1.64h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.6c0-1.34-.02-3.06-1.87-3.06-1.87 0-2.16 1.46-2.16 2.96V21h-4V9Z" />
  </svg>
);

const XIcon: React.FC<{ size?: number }> = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.9 2H22l-7.6 8.68L23.4 22h-7.1l-5.6-6.85L4.3 22H1.2l8.1-9.27L1 2h7.3l5.06 6.27L18.9 2Zm-1.25 18h1.75L7.5 3.9H5.6L17.65 20Z" />
  </svg>
);

const Contact: React.FC = () => {
  return (
    <div className="contact-shell">
      <footer id="contact" className="contact-section">
        <div className="container contact-inner">
          <Pill className="contact-eyebrow">Contact</Pill>
          <h2 className="contact-headline">Let's Build The Future.</h2>
          <p className="contact-sub">{CONTACT_INFO.subtitle}</p>

          <div className="contact-actions">
            <Button href={`mailto:${CONTACT_INFO.email}`} className="contact-email-btn">
              <Mail size={18} />
              {CONTACT_INFO.email}
            </Button>

            <div className="social-links">
              <a href="#" className="social-btn" aria-label="LinkedIn">
                <LinkedinIcon size={18} />
              </a>
              <a href="#" className="social-btn" aria-label="Twitter">
                <XIcon size={18} />
              </a>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} ProdXStudio. All rights reserved.</p>
            <div className="footer-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Contact;
