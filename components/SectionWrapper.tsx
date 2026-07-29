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
        {/*
          Opacity and transform only — both are composited on the GPU.
          Animating `filter: blur()` across a full section forces the whole
          area to re-rasterise every frame, which is felt directly as scroll
          jank. Blur is reserved for the small elements in fx/BlurFade.
        */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="wrapper-content"
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
};

export default SectionWrapper;