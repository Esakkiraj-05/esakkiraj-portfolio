import React, { useState, useEffect } from 'react';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { ThemeSwitcher } from './components/common/ThemeSwitcher';
import { Hero } from './components/sections/Hero';
import { AboutMe } from './components/sections/AboutMe';
import { Skills } from './components/sections/Skills';
import { QALab } from './components/sections/QALab';
import { Experience } from './components/sections/Experience';
import { Projects } from './components/sections/Projects';
import { TestingProcess } from './components/sections/TestingProcess';
import { CertificationsEducation } from './components/sections/CertificationsEducation';
import { Contact } from './components/sections/Contact';
import { PORTFOLIO_DATA } from './data/content';

export const App: React.FC = () => {
  const [currentThemeId, setCurrentThemeId] = useState<string>(() => {
    return localStorage.getItem('user_portfolio_theme') || 'midnight-orange';
  });

  const [activeSection, setActiveSection] = useState<string>('hero');

  const activeTheme =
    PORTFOLIO_DATA.themes.find((t) => t.id === currentThemeId) || PORTFOLIO_DATA.themes[0];

  const handleSelectTheme = (themeId: string) => {
    setCurrentThemeId(themeId);
    localStorage.setItem('user_portfolio_theme', themeId);
    document.documentElement.setAttribute('data-theme', themeId);
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', currentThemeId);
  }, [currentThemeId]);

  useEffect(() => {
    const sectionIds = PORTFOLIO_DATA.navLinks.map((l) => l.id);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.2, rootMargin: '-80px 0px -45% 0px' }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-theme-bg text-theme-text font-sans antialiased relative bg-grid-pattern selection:bg-theme-primary selection:text-slate-950 overflow-x-hidden">
      {/* Skip to content accessibility link */}
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      {/* Sticky Navigation Bar */}
      <Navbar activeSection={activeSection} />

      {/* Floating 6-Palette Theme Switcher */}
      <ThemeSwitcher
        currentTheme={currentThemeId}
        onSelectTheme={handleSelectTheme}
      />

      {/* Main Content Sections */}
      <main id="main-content" className="relative z-10" tabIndex={-1}>
        {/* 1. HERO SECTION */}
        <Hero
          themeColor={activeTheme.color}
          themeBg={activeTheme.bg}
        />

        {/* 2. ABOUT SECTION */}
        <section id="about" aria-labelledby="about-heading" className="py-20 sm:py-24 border-t border-theme-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12">
              <span className="font-mono text-xs text-theme-primary font-bold uppercase tracking-widest block mb-1">
                // 01 — ABOUT
              </span>
              <h2 id="about-heading" className="text-3xl sm:text-4xl font-extrabold font-display text-theme-text">
                About Me
              </h2>
            </div>
            <AboutMe />
          </div>
        </section>

        {/* 3. SKILLS SECTION */}
        <section id="skills" aria-labelledby="skills-heading" className="py-20 sm:py-24 border-t border-theme-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12">
              <span className="font-mono text-xs text-theme-primary font-bold uppercase tracking-widest block mb-1">
                // 02 — SKILLS
              </span>
              <h2 id="skills-heading" className="text-3xl sm:text-4xl font-extrabold font-display text-theme-text">
                QA &amp; Testing Toolkit
              </h2>
            </div>
            <Skills />
          </div>
        </section>

        {/* 4. QA LAB SECTION */}
        <section id="qa-lab" aria-labelledby="qa-lab-heading" className="py-20 sm:py-24 border-t border-theme-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12">
              <span className="font-mono text-xs text-theme-primary font-bold uppercase tracking-widest block mb-1">
                // 03 — QA LAB
              </span>
              <h2 id="qa-lab-heading" className="text-3xl sm:text-4xl font-extrabold font-display text-theme-text">
                Portfolio Automated QA Lab
              </h2>
              <p className="text-sm text-theme-muted mt-2 max-w-2xl">
                A live Playwright + TypeScript test suite using Page Object Model and fixtures to verify this portfolio across Chromium, Firefox, and WebKit.
              </p>
            </div>
            <QALab />
          </div>
        </section>

        {/* 5. EXPERIENCE SECTION */}
        <section id="experience" aria-labelledby="experience-heading" className="py-20 sm:py-24 border-t border-theme-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12 text-center max-w-2xl mx-auto">
              <span className="font-mono text-xs text-theme-primary font-bold uppercase tracking-widest block mb-1">
                // 04 — EXPERIENCE
              </span>
              <h2 id="experience-heading" className="text-3xl sm:text-4xl font-extrabold font-display text-theme-text">
                Internship Experience
              </h2>
            </div>
            <Experience />
          </div>
        </section>

        {/* 6. PROJECTS SECTION */}
        <section id="projects" aria-labelledby="projects-heading" className="py-20 sm:py-24 border-t border-theme-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12">
              <span className="font-mono text-xs text-theme-primary font-bold uppercase tracking-widest block mb-1">
                // 05 — PROJECTS
              </span>
              <h2 id="projects-heading" className="text-3xl sm:text-4xl font-extrabold font-display text-theme-text">
                Academic Projects
              </h2>
            </div>
            <Projects />
          </div>
        </section>

        {/* 7. MY QA APPROACH SECTION */}
        <section id="approach" aria-labelledby="approach-heading" className="py-20 sm:py-24 border-t border-theme-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12">
              <span className="font-mono text-xs text-theme-primary font-bold uppercase tracking-widest block mb-1">
                // 06 — PROCESS
              </span>
              <h2 id="approach-heading" className="text-3xl sm:text-4xl font-extrabold font-display text-theme-text">
                My QA Approach
              </h2>
            </div>
            <TestingProcess />
          </div>
        </section>

        {/* 8. EDUCATION & CERTIFICATIONS SECTION */}
        <section id="education" aria-labelledby="education-heading" className="py-20 sm:py-24 border-t border-theme-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12">
              <span className="font-mono text-xs text-theme-primary font-bold uppercase tracking-widest block mb-1">
                // 07 — CREDENTIALS
              </span>
              <h2 id="education-heading" className="text-3xl sm:text-4xl font-extrabold font-display text-theme-text">
                Education &amp; Certifications
              </h2>
            </div>
            <CertificationsEducation />
          </div>
        </section>

        {/* 9. CONTACT SECTION */}
        <section id="contact" aria-labelledby="contact-heading" className="py-20 sm:py-24 border-t border-theme-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12 text-center max-w-2xl mx-auto">
              <span className="font-mono text-xs text-theme-primary font-bold uppercase tracking-widest block mb-1">
                // 08 — CONTACT
              </span>
              <h2 id="contact-heading" className="text-3xl sm:text-4xl font-extrabold font-display text-theme-text">
                Get In Touch
              </h2>
            </div>
            <Contact />
          </div>
        </section>
      </main>

      {/* 10. FOOTER */}
      <Footer />
    </div>
  );
};

export default App;
