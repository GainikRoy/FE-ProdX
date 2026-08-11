'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, MessageCircle, X } from 'lucide-react';
import './WhatsAppContact.css';

const CONTACTS = [
  { display: '+91 72176 45873', value: '917217645873' },
  { display: '+91 98971 32897', value: '919897132897' },
];

const MESSAGE = encodeURIComponent("Hi ProdX Studio, I'd like to discuss working together.");

const WhatsAppContact: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const contactRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (contactRef.current && !contactRef.current.contains(event.target as Node)) setIsOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div className="whatsapp-contact" ref={contactRef}>
      <div id="whatsapp-contact-menu" className={`whatsapp-contact-menu ${isOpen ? 'is-open' : ''}`} aria-hidden={!isOpen}>
        <div className="whatsapp-contact-head">
          <div><span>WhatsApp</span><strong>Start a conversation</strong></div>
          <button type="button" aria-label="Close WhatsApp contacts" onClick={() => setIsOpen(false)}><X size={16} /></button>
        </div>
        <p>Choose a number and continue in WhatsApp.</p>
        <div className="whatsapp-contact-links">
          {CONTACTS.map((contact) => (
            <a key={contact.value} href={`https://wa.me/${contact.value}?text=${MESSAGE}`} target="_blank" rel="noopener noreferrer" onClick={() => setIsOpen(false)}>
              <span><small>Available on WhatsApp</small><strong>{contact.display}</strong></span>
              <ArrowUpRight size={17} />
            </a>
          ))}
        </div>
      </div>
      <button
        type="button"
        className="whatsapp-contact-trigger"
        aria-label="Contact ProdX Studio on WhatsApp"
        aria-expanded={isOpen}
        aria-controls="whatsapp-contact-menu"
        onClick={() => setIsOpen((open) => !open)}
      >
        <span className="whatsapp-contact-icon"><MessageCircle size={19} /><i aria-hidden="true" /></span>
        <span className="whatsapp-contact-text">WhatsApp us</span>
      </button>
    </div>
  );
};

export default WhatsAppContact;
