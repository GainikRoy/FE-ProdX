import React from 'react';
import { motion } from 'framer-motion';
import './SectionWrapper.css';

interface SectionWrapperProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  variant?: 'dark' | 'light';
}

const SectionWrapper: React.FC<SectionWrapperProps> = ({ id, children, className = "", variant = 'dark' }) => {
  return (
    <section id={id} className={`section-wrapper ${variant} ${className}`}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="wrapper-content"
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
};

export default SectionWrapper;