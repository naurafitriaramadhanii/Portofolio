import { useEffect, useState } from 'react';
import { TRANSLATIONS } from './data/portfolioData';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import SectionNavRail from './components/SectionNavRail';
import useActiveSection from './hooks/useActiveSection';

export default function App() {
  const activeSection = useActiveSection();

  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('nfr_lang') || 'en';
    } catch {
      return 'en';
    }
  });

  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem('nfr_theme') === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('nfr_theme', darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage error
    }
  }, [darkMode]);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('nfr_lang', lang);
    } catch {
      // Ignore storage error
    }
  }, [lang]);

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  return (
    <div className="bg-blueprint min-h-screen text-slate-900 transition-colors duration-300 dark:text-slate-100">
      <Navbar
        lang={lang}
        setLang={setLang}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        activeSection={activeSection}
        t={t}
      />
      <SectionNavRail activeSection={activeSection} t={t} />
      <main>
        <HeroSection t={t} />
        <AboutSection lang={lang} t={t} />
        <ExperienceSection lang={lang} t={t} />
        <ProjectsSection lang={lang} t={t} />
        <ContactSection t={t} />
      </main>
      <Footer t={t} />
    </div>
  );
}
