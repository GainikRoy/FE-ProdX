import Hero from '../components/Hero';
import About from '../components/About';
import TrustedBy from '../components/TrustedBy';
import Symptoms from '../components/Symptoms';
import Solution from '../components/Solution';
import Process from '../components/Process';
import Work from '../components/Work';
import Contraindications from '../components/Contraindications';
import Engagement from '../components/Engagement';
import WhyUs from '../components/WhyUs';
import Contact from '../components/Contact';


export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <TrustedBy />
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
}
