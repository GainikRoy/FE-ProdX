'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { HERO_CONTENT } from '../constants';
import GradientBlur from './ui/GradientBlur';
import AnimatedGridPattern from './ui/AnimatedGridPattern';
import Pill from './ui/Pill';
import Button from './ui/Button';
import './Hero.css';

const Hero: React.FC = () => {
  const reduce = useReducedMotion();
  const initial = reduce ? undefined : { opacity: 0, y: 16 };
  const animate = reduce ? undefined : { opacity: 1, y: 0 };

  return (
    <section className="hero-section">
      <GradientBlur />
      <AnimatedGridPattern />

      <motion.div initial={initial} animate={animate} transition={{ duration: 0.6 }}>
        <Pill className="hero-eyebrow">ProdXStudio for founders</Pill>
      </motion.div>

      <motion.h1
        initial={initial}
        animate={animate}
        transition={{ duration: 0.7, delay: 0.08 }}
        className="hero-title"
      >
        {HERO_CONTENT.title}
      </motion.h1>

      <motion.p
        initial={initial}
        animate={animate}
        transition={{ duration: 0.7, delay: 0.16 }}
        className="hero-subtitle"
      >
        {HERO_CONTENT.subtitle}
      </motion.p>

      <motion.div initial={initial} animate={animate} transition={{ duration: 0.7, delay: 0.24 }}>
        <Button href="/start-building?ref=hero" className="hero-cta">
          {HERO_CONTENT.cta}
        </Button>
      </motion.div>

      <motion.div
        initial={initial}
        animate={animate}
        transition={{ duration: 0.7, delay: 0.32 }}
        className="hero-path"
        aria-label="Product journey: Strategy, Design, Engineering"
      >
        <span>Strategy</span>
        <i>→</i>
        <span>Design</span>
        <i>→</i>
        <span>Engineering</span>
      </motion.div>
    </section>
  );
};

export default Hero;
