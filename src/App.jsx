import { useState } from 'react';
import StartGate from './components/StartGate';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import CredentialSection from './components/Credentials';
import { GraduationCap, Award } from 'lucide-react';
import {
  DEGREE_KEY,
  CERT_KEY,
  degreeSeed,
  certificateSeed,
} from './data/credentials';
import ScrollProgress from './components/ScrollProgress';
import DeskStory from './components/DeskStory';
import SectionFx from './components/SectionFx';
import Cv from './components/Cv';
import Footer from './components/Footer';
import OwnerLock from './components/OwnerLock';
function App() {
  const [entered, setEntered] = useState(false);
  if (!entered) return <StartGate onStart={() => setEntered(true)} />;
  return (
    <div className="min-h-screen bg-night-950 text-slate-200 overflow-x-hidden">
      <ScrollProgress />
      <SectionFx />
      <Navbar />
      <main>
        <Hero />
        <DeskStory />
        <About />
        <Skills />
        <Projects />
        <Education />
        <CredentialSection
          id="degree"
          eyebrow="Degree"
          title="My academic degree"
          storageKey={DEGREE_KEY}
          seed={degreeSeed}
          noun="Degree"
          Icon={GraduationCap}
          emptyText="No degree added yet."
        />
        <CredentialSection
          id="certificates"
          eyebrow="Certificates"
          title="Certificates & achievements"
          storageKey={CERT_KEY}
          seed={certificateSeed}
          noun="Certificate"
          Icon={Award}
          withUrl
          emptyText="No certificates yet. Use Add Certificate to add your first one."
        />
        <Cv />
        <Contact />
      </main>
      <Footer />
      <OwnerLock />
    </div>
  );
}
export default App;
