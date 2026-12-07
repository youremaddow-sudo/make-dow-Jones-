import { useState } from 'react';
import type { Language, PortfolioTranslation } from '../data/translations';

interface NavbarProps {
  mode: 'portfolio' | 'detail';
  lang: Language;
  theme: 'dark' | 'light';
  t: PortfolioTranslation;
  detailTitle?: string;
  onChangeLang: (lang: Language) => void;
  onToggleTheme: () => void;
  onBackToWork: () => void;
  onRequestSimilar: () => void;
  onNavigateSection: (sectionId: string) => void;
}

const LANGUAGES: Language[] = ['en', 'ar', 'so', 'am'];

export function Navbar({
  mode,
  lang,
  theme,
  t,
  detailTitle,
  onChangeLang,
  onToggleTheme,
  onBackToWork,
  onRequestSimilar,
  onNavigateSection,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'work', label: t.navWork },
    { id: 'services', label: t.navServices },
    { id: 'process', label: t.navProcess },
    { id: 'about', label: t.navAbout },
    { id: 'faq', label: t.navFaq },
    { id: 'request', label: t.navContact },
  ];

  return (
    <header className="sticky top-0 z-50 w-full px-4 sm:px-6 pt-4">
      <nav
        aria-label={mode === 'portfolio' ? 'Primary Navigation' : 'Detail Navigation'}
        className="max-w-7xl mx-auto px-4 sm:px-6 py-3 rounded-full bg-light-surface-container-lowest/75 dark:bg-dark-surface-container/70 backdrop-blur-xl border border-light-outline-variant/50 dark:border-dark-outline-variant/50 shadow-lg shadow-aurora-purple/10 flex items-center justify-between gap-4"
      >
        {mode === 'portfolio' ? (
          <>
            {/* Brand Wordmark */}
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('hero');
              }}
              className="flex items-center gap-2.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aurora-blue rounded-full"
            >
              <span className="w-8 h-8 rounded-sm bg-gradient-to-br from-light-primary via-aurora-blue to-aurora-pink animated-gradient flex items-center justify-center text-light-on-primary shadow-md shadow-aurora-purple/30">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  code_blocks
                </span>
              </span>
              <span className="font-headline text-title-lg bg-gradient-to-r from-light-primary via-aurora-blue to-aurora-pink dark:from-dark-primary dark:via-aurora-blue dark:to-aurora-pink animated-gradient bg-clip-text text-transparent font-bold tracking-tight whitespace-nowrap">
                Vxcoders
              </span>
            </a>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center gap-6">
              {navLinks.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateSection(item.id);
                  }}
                  className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change whitespace-nowrap shrink-0"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </>
        ) : (
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBackToWork}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-light-surface-container-high/80 dark:bg-dark-surface-container-high/80 border border-light-outline-variant/40 dark:border-dark-outline-variant/40 text-light-on-surface dark:text-dark-on-surface hover:border-aurora-blue/60 font-label text-label-sm transition-colors shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                arrow_back
              </span>
              <span className="whitespace-nowrap">{t.backToWork}</span>
            </button>
            <span className="hidden sm:inline font-title text-title-md text-light-on-surface dark:text-dark-on-surface truncate">
              {detailTitle}
            </span>
          </div>
        )}

        {/* Controls: Language Switcher + Theme Toggle + CTA / Mobile Menu */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Language Switcher */}
          <div
            role="group"
            aria-label="Language switcher"
            className="flex items-center p-1 rounded-full bg-light-surface-container-high/80 dark:bg-dark-surface-container-high/80 border border-light-outline-variant/40 dark:border-dark-outline-variant/40"
          >
            {LANGUAGES.map((code) => {
              const active = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => onChangeLang(code)}
                  aria-pressed={active}
                  className={
                    active
                      ? 'px-2.5 py-1 rounded-full font-label text-label-sm bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary transition-colors duration-state-change cursor-pointer whitespace-nowrap'
                      : 'px-2.5 py-1 rounded-full font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change cursor-pointer whitespace-nowrap'
                  }
                >
                  {code.toUpperCase()}
                </button>
              );
            })}
          </div>

          {/* Theme Toggle Button */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle dark and light mode"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container/70 dark:bg-dark-surface-container/70 backdrop-blur-xl border border-light-outline-variant/50 dark:border-dark-outline-variant/50 text-light-on-surface dark:text-dark-on-surface hover:border-aurora-purple/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aurora-blue transition-colors duration-state-change ease-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              {theme === 'dark' ? 'light_mode' : 'dark_mode'}
            </span>
          </button>

          {mode === 'portfolio' ? (
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container/70 dark:bg-dark-surface-container/70 border border-light-outline-variant/50 dark:border-dark-outline-variant/50 text-light-on-surface dark:text-dark-on-surface cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onRequestSimilar}
              className="hidden md:inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-light-primary via-light-primary-container to-light-secondary animated-gradient text-light-on-primary font-label text-label-lg shadow-lg shadow-aurora-purple/25 hover:shadow-aurora-purple/45 transition-shadow cursor-pointer whitespace-nowrap"
            >
              <span>{t.ctaSimilar}</span>
            </button>
          )}
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mode === 'portfolio' && mobileMenuOpen && (
        <div className="lg:hidden max-w-7xl mx-auto mt-2 p-4 rounded-lg bg-light-surface-container-lowest/95 dark:bg-dark-surface-container/95 backdrop-blur-xl border border-light-outline-variant/50 dark:border-dark-outline-variant/50 shadow-xl flex flex-col gap-2">
          {navLinks.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                onNavigateSection(item.id);
              }}
              className="px-4 py-2.5 rounded-DEFAULT font-label text-label-lg text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
