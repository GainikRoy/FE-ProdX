import React from 'react';
import { CONTACT_INFO } from '../constants';
import { ArrowRight, Mail } from 'lucide-react';
import Button from './ui/Button';
import Pill from './ui/Pill';
import './Contact.css';

const Contact: React.FC = () => {
  return (
    <div className="contact-shell">
      <footer id="contact" className="contact-section">
        <div className="container contact-inner">
          <Pill className="contact-eyebrow">Start a conversation</Pill>
          <h2 className="contact-headline">A thoughtful next step starts here.</h2>
          <p className="contact-sub">{CONTACT_INFO.subtitle}</p>

          <div className="contact-actions">
            <Button href="/start-building?ref=contact" className="contact-primary-btn">
              Tell us what you&apos;re building
              <ArrowRight size={18} />
            </Button>
            <Button href={`mailto:${CONTACT_INFO.email}`} variant="outline" className="contact-email-btn">
              <Mail size={17} />
              Email us instead
            </Button>
          </div>

          <p className="contact-reassurance">Bring an idea, a rough brief, or a deck. We’ll help you find a clear place to begin.</p>

          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} Ciruss Technologies. All rights reserved.</p>
            <p className="footer-note">Strategy · Design · Engineering</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Contact;
