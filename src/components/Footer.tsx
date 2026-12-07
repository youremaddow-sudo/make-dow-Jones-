import type { PortfolioTranslation } from '../data/translations';

interface FooterProps {
  mode: 'portfolio' | 'detail';
  t: PortfolioTranslation;
  onNavigateHome: (sectionId?: string) => void;
}

export function Footer({ mode, t, onNavigateHome }: FooterProps) {
  return (
    <footer className="border-t border-light-outline-variant/40 dark:border-dark-outline-variant/40 bg-light-surface-container-low/60 dark:bg-dark-surface-container-lowest/60 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            onNavigateHome('hero');
          }}
          className="flex items-center gap-2.5"
        >
          <span className="w-8 h-8 rounded-sm bg-gradient-to-br from-light-primary via-aurora-blue to-aurora-pink animated-gradient flex items-center justify-center text-light-on-primary">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              code_blocks
            </span>
          </span>
          <span className="font-headline text-title-lg bg-gradient-to-r from-light-primary via-aurora-blue to-aurora-pink dark:from-dark-primary dark:via-aurora-blue dark:to-aurora-pink animated-gradient bg-clip-text text-transparent font-bold">
            Vxcoders
          </span>
        </a>

        {mode === 'portfolio' && (
          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center justify-center gap-6">
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome('work');
              }}
              className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
            >
              {t.navWork}
            </a>
            <a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome('services');
              }}
              className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
            >
              {t.navServices}
            </a>
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome('about');
              }}
              className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
            >
              {t.navAbout}
            </a>
            <a
              href="#faq"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome('faq');
              }}
              className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
            >
              {t.navFaq}
            </a>
            <a
              href="#request"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome('request');
              }}
              className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
            >
              {t.navContact}
            </a>
          </nav>
        )}

        <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {t.footerCopy}
        </p>
      </div>
    </footer>
  );
}
