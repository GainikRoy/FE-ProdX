import React from 'react';
import { CONTACT_INFO } from '../constants';
import { Mail, Linkedin, Twitter } from 'lucide-react';
import './Contact.css';

const Contact: React.FC = () => {
  return (
    <footer id="contact" className="contact-section">
      <div className="container">
        <div className="contact-grid">
          <div>
            <h2 className="contact-headline">
              Let's Build<br />The Future.
            </h2>
            <p className="contact-sub">
              {CONTACT_INFO.subtitle}
            </p>
          </div>
          
          <div className="contact-actions">
            <a href={`mailto:${CONTACT_INFO.email}`} className="email-link">
              <Mail size={32} />
              {CONTACT_INFO.email}
            </a>
            
            <div className="social-links">
               <a href="#" className="social-btn"><Linkedin size={20} /></a>
               <a href="#" className="social-btn"><Twitter size={20} /></a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} ProdXStudio. All rights reserved.</p>
          <div style={{display: 'flex', gap: '1.5rem'}}>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Contact;