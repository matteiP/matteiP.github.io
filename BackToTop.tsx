import { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Parcours from './components/Parcours';
import Competences from './components/Competences';
import Stages from './components/Stages';
import Projets from './components/Projets';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

function App() {
  const [activeSection, setActiveSection] = useState('accueil');

  const handleScroll = useCallback(() => {
    const sections = ['accueil', 'parcours', 'competences', 'stages', 'projets', 'certifications', 'contact'];
    for (const section of sections.reverse()) {
      const el = document.getElementById(section);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 150) {
          setActiveSection(section);
          break;
        }
      }
    }
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-slate-200 font-sans antialiased">
      <Header activeSection={activeSection} />
      <main>
        <Hero />
        <Parcours />
        <Competences />
        <Stages />
        <Projets />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

export default App;
