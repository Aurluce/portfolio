import { Hero } from '../components/sections/Hero';
import { Technologies } from '../components/sections/Technologies';
import { About } from '../components/sections/About';
import { Philosophy } from '../components/sections/Philosophy';
import { Experience } from '../components/sections/Experience';
import { Timeline } from '../components/sections/Timeline';
import { Skills } from '../components/sections/Skills';
import { Projects } from '../components/sections/Projects';
import { OpenSource } from '../components/sections/OpenSource';
import { Testimonials } from '../components/sections/Testimonials';
import { Contact } from '../components/sections/Contact';

export default function Home() {
  return (
    <>
      <Hero />
      <Technologies />
      <About />
      <Philosophy />
      <Experience />
      <Timeline />
      <Skills />
      <Projects />
      <OpenSource />
      <Testimonials />
      <Contact />
    </>
  );
}
