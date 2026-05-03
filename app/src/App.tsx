import { useEffect, useState } from 'react';
import './index.css';
import useLenis from './hooks/useLenis';
import { siteConfig } from './config';
import Hero from './sections/Hero';
import About from './sections/About';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Achievements from './sections/Achievements';
import Hackathons from './sections/Hackathons';
import OpenSource from './sections/OpenSource';
import Testimonials from './sections/Testimonials';
import Blog from './sections/Blog';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

type ThemeMode = 'dark' | 'light';

const THEME_STORAGE_KEY = 'portfolio-theme';

function App() {
  useLenis();

  const [theme, setTheme] = useState<ThemeMode>('dark');

  useEffect(() => {
    if (siteConfig.title) {
      document.title = siteConfig.title;
    }

    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    const resolvedTheme: ThemeMode = savedTheme === 'light' ? 'light' : 'dark';
    setTheme(resolvedTheme);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-[var(--bg)] text-[var(--text-primary)]">
      <Hero theme={theme} onToggleTheme={toggleTheme} />
      <About />
      <Experience />
      <Projects />
      <Hackathons />
      <Skills />
      <OpenSource />
      <Achievements />
      <Testimonials />
      <Blog />
      <Contact />
      <Footer />
    </main>
  );
}

export default App;

