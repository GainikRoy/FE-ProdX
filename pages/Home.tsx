import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Problem from '../components/Problem';
import Solution from '../components/Solution';
import Process from '../components/Process';
import Engagement from '../components/Engagement';
import WhyUs from '../components/WhyUs';
import Contact from '../components/Contact';

const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <About />
      <Solution />
      <Process />
      <Engagement />
      <Problem />
      <WhyUs />
      <Contact />
    </>
  );
};

export default Home;