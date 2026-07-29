import React from 'react';
import { motion } from 'framer-motion';
import { HERO_CONTENT } from '../constants';
import { ChevronDown } from 'lucide-react';
import GridPattern from './fx/GridPattern';
import './Hero.css';

const Hero: React.FC = () => {
  return (
    <section className="hero-section">
      <GridPattern size={72} opacity={0.04} />
      <div className="hero-bg-anim"></div>

      <motion.h1
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="hero-title"
      >
        {HERO_CONTENT.title}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="hero-subtitle"
      >
        {HERO_CONTENT.subtitle}
      </motion.p>

      <motion.div
         initial={{ opacity: 0 }}
         animate={{ opacity: 1 }}
         transition={{ delay: 1 }}
         className="hero-scroll"
      >
        <ChevronDown size={32} color="#e4e2dd" />
      </motion.div>
    </section>
  );
};

export default Hero;