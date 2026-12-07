import { useEffect, useState } from 'react';
import { AuroraBackground } from './components/AuroraBackground';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { PortfolioView } from './components/PortfolioView';
import { ProjectDetailView } from './components/ProjectDetailView';
import { APPS_DATA, TRANSLATIONS, type AppId, type Language } from './data/translations';

function isValidAppId(value: string | null): value is AppId {
  return value === 'student' || value === 'fitness' || value === 'business' || value === 'hospitality';
}

function isValidLang(value: string | null): value is Language {
  return value === 'en' || value === 'ar' || value === 'so' || value === 'am';
}

function getAppIdFromLocation(): AppId | null {
  try {
    const hash = window.location.hash || '';
    const match = hash.match(/^#\/project\/([a-z]+)$/i);
    if (match && isValidAppId(match[1])) {
      return match[1];
    }
    const params = new URLSearchParams(window.location.search);
    const appParam = params.get('app');
    return isValidAppId(appParam) ? appParam : null;
  } catch {
    return null;
  }
}

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      return localStorage.getItem('vxcoders-theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('vxcoders-lang');
      return isValidLang(saved) ? saved : 'en';
    } catch {
      return 'en';
    }
  });

  const [selectedApp, setSelectedApp] = useState<AppId | null>(() => getAppIdFromLocation());

  const [selectedFormType, setSelectedFormType] = useState<'mobile' | 'website' | 'design' | 'system'>('mobile');

  // Sync theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('vxcoders-theme', theme);
    } catch {
      // ignore storage failure
    }
  }, [theme]);

  // Sync lang & dir on <html>
  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem('vxcoders-lang', lang);
    } catch {
      // ignore storage failure
    }
  }, [lang]);

  // Update document title based on active view
  useEffect(() => {
    if (selectedApp) {
      const appCopy = APPS_DATA[selectedApp].copy[lang] || APPS_DATA[selectedApp].copy.en;
      document.title = `${appCopy.title} — Vxcoders Case Study`;
    } else {
      document.title = 'Vxcoders — Mobile Apps, Websites & Digital Design Studio';
    }
  }, [selectedApp, lang]);

  // Listen to browser back/forward and hash changes (GitHub Pages safe)
  useEffect(() => {
    const syncFromLocation = () => {
      setSelectedApp(getAppIdFromLocation());
    };
    window.addEventListener('hashchange', syncFromLocation);
    window.addEventListener('popstate', syncFromLocation);
    return () => {
      window.removeEventListener('hashchange', syncFromLocation);
      window.removeEventListener('popstate', syncFromLocation);
    };
  }, []);

  const t = TRANSLATIONS[lang];

  const scrollToSection = (sectionId: string) => {
    try {
      if (window.location.hash !== `#${sectionId}`) {
        window.history.replaceState(null, '', `#${sectionId}`);
      }
    } catch {
      // ignore history errors
    }
    window.requestAnimationFrame(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    });
  };

  const handleOpenAppDetail = (appId: AppId) => {
    setSelectedApp(appId);
    try {
      window.location.hash = `#/project/${appId}`;
    } catch {
      // ignore hash errors
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToPortfolio = (sectionId = 'work') => {
    setSelectedApp(null);
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete('app');
      url.hash = sectionId ? `#${sectionId}` : '';
      window.history.pushState(null, '', url.toString());
    } catch {
      window.location.hash = sectionId ? `#${sectionId}` : '';
    }
    if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      scrollToSection(sectionId);
    }
  };

  const handleRequestSimilar = (suggestedType: 'mobile' | 'website' | 'design' | 'system') => {
    setSelectedFormType(suggestedType);
    handleBackToPortfolio('request');
  };

  const activeDetailTitle = selectedApp
    ? (APPS_DATA[selectedApp].copy[lang] || APPS_DATA[selectedApp].copy.en).title
    : undefined;

  return (
    <div className="min-h-screen flex flex-col justify-between">
      <AuroraBackground />

      <Navbar
        mode={selectedApp ? 'detail' : 'portfolio'}
        lang={lang}
        theme={theme}
        t={t}
        detailTitle={activeDetailTitle}
        onChangeLang={setLang}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onBackToWork={() => handleBackToPortfolio('work')}
        onRequestSimilar={() =>
          handleRequestSimilar(selectedApp ? APPS_DATA[selectedApp].suggestedFormType : 'mobile')
        }
        onNavigateSection={(sectionId) => {
          if (selectedApp) {
            handleBackToPortfolio(sectionId);
          } else {
            scrollToSection(sectionId);
          }
        }}
      />

      {selectedApp ? (
        <ProjectDetailView
          appId={selectedApp}
          lang={lang}
          t={t}
          onSwitchApp={handleOpenAppDetail}
          onRequestSimilar={handleRequestSimilar}
        />
      ) : (
        <PortfolioView
          lang={lang}
          t={t}
          selectedFormType={selectedFormType}
          onChangeFormType={setSelectedFormType}
          onSelectApp={handleOpenAppDetail}
          onChangeLang={setLang}
          onNavigateSection={scrollToSection}
        />
      )}

      <Footer
        mode={selectedApp ? 'detail' : 'portfolio'}
        t={t}
        onNavigateHome={(sectionId) => {
          if (selectedApp) {
            handleBackToPortfolio(sectionId || 'hero');
          } else if (sectionId === 'hero' || !sectionId) {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          } else {
            scrollToSection(sectionId);
          }
        }}
      />
    </div>
  );
}
