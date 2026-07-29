import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Symptoms from '../components/Symptoms';
import Solution from '../components/Solution';
import Process from '../components/Process';
import Work from '../components/Work';
import Contraindications from '../components/Contraindications';
import Engagement from '../components/Engagement';
import WhyUs from '../components/WhyUs';
import Contact from '../components/Contact';

/**
 * Clinical arc:
 *   symptoms -> what treatment is -> how it runs -> evidence
 *   -> contraindications -> dosage -> close
 *
 * Section variants alternate dark/light down the page. Changing this order
 * means re-checking that rhythm.
 */
const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <About />
      <Symptoms />
      <Solution />
      <Process />
      <Work />
      <Contraindications />
      <Engagement />
      <WhyUs />
      <Contact />
    </>
  );
};

export default Home;
