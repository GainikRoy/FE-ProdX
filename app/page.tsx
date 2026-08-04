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

/**
 * Same clinical arc as before: symptoms -> what treatment is -> how it runs
 * -> evidence -> contraindications -> dosage -> close. Most of these sections
 * have no client-only hooks and render as Server Components; only Hero,
 * Symptoms and Work pull in client-side motion (via BlurFade/TextReveal),
 * so this page ships noticeably less client JS than the old SPA did.
 */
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
