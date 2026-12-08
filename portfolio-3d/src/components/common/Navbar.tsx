import React, { useState, useEffect } from 'react';
import { Menu, X, FileDown, ShieldCheck } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/content';

interface NavbarProps {
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="relative z-40">
      {/* Top Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-[3px] z-50 bg-transparent pointer-events-none" aria-hidden="true">
        <div
          className="h-full transition-all duration-150 ease-out"
          style={{
            width: `${scrollProgress}%`,
            backgroundColor: 'var(--color-primary)',
            boxShadow: '0 0 10px var(--color-primary)',
          }}
        />
      </div>

      {/* Main Sticky Navbar */}
      <nav
        aria-label="Primary navigation"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'py-3 bg-slate-950/95 border-b border-white/10 shadow-xl'
            : 'py-4 bg-slate-950/80 lg:bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          {/* Brand Logo */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('hero');
            }}
            className="flex items-center gap-2 group text-left shrink-0"
          >
            <div className="w-8 h-8 rounded-lg bg-theme-primary/15 border border-theme-primary/40 flex items-center justify-center text-theme-primary transition-transform group-hover:scale-110">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <span className="font-display font-extrabold text-base tracking-tight text-white group-hover:text-theme-primary transition-colors">
                esakkiraj
              </span>
              <span className="font-mono text-xs text-theme-primary font-bold ml-1">
                .qa()
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-0.5 p-1 rounded-full bg-slate-900/75 border border-white/10 backdrop-blur-md">
            {PORTFOLIO_DATA.navLinks.map((link) => {
              const active = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.id);
                  }}
                  aria-current={active ? 'location' : undefined}
                  className={`px-2.5 py-1.5 rounded-full text-xs font-mono transition-all whitespace-nowrap ${
                    active
                      ? 'bg-theme-primary text-slate-950 font-bold shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          {/* Desktop Right CTA */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <div className="hidden xl:flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
              <span>{PORTFOLIO_DATA.personal.status}</span>
            </div>

            <a
              href={PORTFOLIO_DATA.personal.resumePath}
              download={PORTFOLIO_DATA.personal.resumeFileName}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-theme-primary hover:bg-theme-primaryHover text-slate-950 font-mono text-xs font-bold transition-all shadow-lg shadow-theme-primaryDim hover:scale-105 active:scale-95"
            >
              <FileDown className="w-4 h-4" aria-hidden="true" />
              <span>Resume</span>
            </a>
          </div>

          {/* Mobile Menu Hamburger Button */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href={PORTFOLIO_DATA.personal.resumePath}
              download={PORTFOLIO_DATA.personal.resumeFileName}
              className="md:hidden p-2 rounded-lg bg-slate-900/80 border border-white/15 text-theme-primary hover:text-white"
              aria-label="Download Resume PDF"
              title="Download Resume"
            >
              <FileDown className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-900/80 border border-white/15 text-slate-200 hover:text-white"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 px-4 pt-2 pb-6 bg-slate-950/95 border-b border-white/10 backdrop-blur-2xl">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2">
              {PORTFOLIO_DATA.navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.id);
                  }}
                  className={`p-2.5 rounded-xl text-left text-xs font-mono transition-colors ${
                    activeSection === link.id
                      ? 'bg-theme-primary text-slate-950 font-bold'
                      : 'bg-white/5 text-slate-200 hover:bg-white/10'
                  }`}
                >
                  // {link.label}
                </a>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-mono text-emerald-300 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
                {PORTFOLIO_DATA.personal.status}
              </span>
              <a
                href={PORTFOLIO_DATA.personal.resumePath}
                download={PORTFOLIO_DATA.personal.resumeFileName}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-theme-primary text-slate-950 font-mono text-xs font-bold"
              >
                <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
