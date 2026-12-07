import { useEffect, useRef, useState } from 'react';
import type { AppId, Language, PortfolioTranslation, ProjectCategory } from '../data/translations';

interface PortfolioViewProps {
  lang: Language;
  t: PortfolioTranslation;
  selectedFormType: 'mobile' | 'website' | 'design' | 'system';
  onChangeFormType: (value: 'mobile' | 'website' | 'design' | 'system') => void;
  onSelectApp: (appId: AppId) => void;
  onChangeLang: (lang: Language) => void;
  onNavigateSection: (sectionId: string) => void;
}

function AnimatedCounter({ target }: { target: number }) {
  const [value, setValue] = useState(target);
  const hasAnimatedRef = useRef(false);
  const elRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || hasAnimatedRef.current) return;
          hasAnimatedRef.current = true;
          let current = 0;
          const step = Math.max(1, Math.ceil(target / 24));
          const timer = window.setInterval(() => {
            current += step;
            if (current >= target) {
              setValue(target);
              window.clearInterval(timer);
            } else {
              setValue(current);
            }
          }, 30);
          observer.unobserve(el);
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={elRef}>{value}</span>;
}

export function PortfolioView({
  t,
  selectedFormType,
  onChangeFormType,
  onSelectApp,
  onChangeLang,
  onNavigateSection,
}: PortfolioViewProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formMessage, setFormMessage] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submittedLinks, setSubmittedLinks] = useState<{
    whatsappUrl: string;
    mailtoUrl: string;
  } | null>(null);

  const filterTabs: Array<{ key: ProjectCategory; label: string }> = [
    { key: 'all', label: t.filterAll },
    { key: 'student', label: t.filterStudent },
    { key: 'fitness', label: t.filterFitness },
    { key: 'business', label: t.filterBusiness },
    { key: 'hospitality', label: t.filterHospitality },
  ];

  const workCards: Array<{
    id: AppId;
    categoryLabel: string;
    icon: string;
    iconContainerClass: string;
    cardShadowClass: string;
    hoverTextClass: string;
    linkTextClass: string;
    title: string;
    description: string;
    features: string[];
    tags: string[];
  }> = [
    {
      id: 'student',
      categoryLabel: t.filterStudent,
      icon: 'school',
      iconContainerClass:
        'bg-aurora-blue/20 border border-aurora-blue/35 text-light-secondary dark:text-dark-secondary',
      cardShadowClass: 'shadow-aurora-blue/10 hover:border-aurora-blue/60',
      hoverTextClass: 'hover:text-light-secondary dark:hover:text-dark-secondary',
      linkTextClass: 'text-light-secondary dark:text-dark-secondary',
      title: t.workStudentTitle,
      description: t.workStudentDesc,
      features: [t.workStudentF1, t.workStudentF2, t.workStudentF3],
      tags: ['iOS & Android', 'Offline Ready'],
    },
    {
      id: 'fitness',
      categoryLabel: t.filterFitness,
      icon: 'fitness_center',
      iconContainerClass:
        'bg-aurora-purple/20 border border-aurora-purple/35 text-light-primary dark:text-dark-primary',
      cardShadowClass: 'shadow-aurora-purple/10 hover:border-aurora-purple/60',
      hoverTextClass: 'hover:text-light-primary dark:hover:text-dark-primary',
      linkTextClass: 'text-light-primary dark:text-dark-primary',
      title: t.workFitnessTitle,
      description: t.workFitnessDesc,
      features: [t.workFitnessF1, t.workFitnessF2, t.workFitnessF3],
      tags: ['Member Portal', 'Analytics'],
    },
    {
      id: 'business',
      categoryLabel: t.filterBusiness,
      icon: 'fact_check',
      iconContainerClass:
        'bg-aurora-teal/20 border border-aurora-teal/35 text-light-tertiary dark:text-dark-tertiary',
      cardShadowClass: 'shadow-aurora-teal/10 hover:border-aurora-teal/60',
      hoverTextClass: 'hover:text-light-tertiary dark:hover:text-dark-tertiary',
      linkTextClass: 'text-light-tertiary dark:text-dark-tertiary',
      title: t.workBusinessTitle,
      description: t.workBusinessDesc,
      features: [t.workBusinessF1, t.workBusinessF2, t.workBusinessF3],
      tags: ['HR & Schools', 'Real-time'],
    },
    {
      id: 'hospitality',
      categoryLabel: t.filterHospitality,
      icon: 'restaurant_menu',
      iconContainerClass: 'bg-aurora-pink/20 border border-aurora-pink/35 text-aurora-pink',
      cardShadowClass: 'shadow-aurora-pink/10 hover:border-aurora-pink/60',
      hoverTextClass: 'hover:text-aurora-pink',
      linkTextClass: 'text-aurora-pink',
      title: t.workHospitalityTitle,
      description: t.workHospitalityDesc,
      features: [t.workHospitalityF1, t.workHospitalityF2, t.workHospitalityF3],
      tags: ['QR Menu', 'Multilingual'],
    },
  ];

  const visibleWorkCards = workCards.filter(
    (card) => activeCategory === 'all' || card.id === activeCategory
  );

  const getTypeLabel = (type: 'mobile' | 'website' | 'design' | 'system') => {
    switch (type) {
      case 'mobile':
        return t.optMobile;
      case 'website':
        return t.optWeb;
      case 'design':
        return t.optDesign;
      case 'system':
        return t.optSystem;
    }
  };

  const buildContactLinks = (
    name: string,
    phone: string,
    email: string,
    projectType: string,
    message: string
  ) => {
    const bodyText = [
      `New Project Request — Vxcoders`,
      `Name: ${name || '-'}`,
      `Phone: ${phone || '-'}`,
      `Email: ${email || '-'}`,
      `Project Type: ${projectType}`,
      `Message: ${message || '-'}`,
    ].join('\n');

    const whatsappUrl = `https://wa.me/251939602794?text=${encodeURIComponent(bodyText)}`;
    const mailtoUrl = `mailto:museyusuf611@gmail.com?subject=${encodeURIComponent(
      `Vxcoders Project Request: ${projectType}`
    )}&body=${encodeURIComponent(bodyText)}`;

    return { whatsappUrl, mailtoUrl };
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const links = buildContactLinks(
      formName.trim(),
      formPhone.trim(),
      formEmail.trim(),
      getTypeLabel(selectedFormType),
      formMessage.trim()
    );
    setSubmittedLinks(links);
    setFormSubmitted(true);
    setFormName('');
    setFormPhone('');
    setFormEmail('');
    setFormMessage('');
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-20 md:gap-28 py-12 md:py-20">
      {/* 1. HERO SECTION */}
      <section id="hero" className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 pt-4 md:pt-8">
        <div className="lg:col-span-7 flex flex-col items-start gap-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-light-surface-container/70 dark:bg-dark-surface-container/70 backdrop-blur-xl border border-light-outline-variant/50 dark:border-dark-outline-variant/50">
            <span
              className="material-symbols-outlined text-[16px] text-light-tertiary dark:text-dark-tertiary"
              aria-hidden="true"
            >
              auto_awesome
            </span>
            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {t.heroBadge}
            </span>
          </div>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance">
            {t.heroTitle}
          </h1>

          <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
            {t.heroSubtitle}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#request"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('request');
              }}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-light-primary via-light-primary-container to-light-secondary animated-gradient text-light-on-primary font-label text-label-lg shadow-xl shadow-aurora-purple/30 hover:shadow-aurora-purple/50 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aurora-blue transition-transform transition-shadow duration-state-change ease-state-change"
            >
              <span>{t.heroPrimaryCta}</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </a>

            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('work');
              }}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-light-surface-container/70 dark:bg-dark-surface-container/65 backdrop-blur-xl border border-light-outline-variant/60 dark:border-dark-outline-variant/60 text-light-on-surface dark:text-dark-on-surface font-label text-label-lg hover:border-aurora-blue/60 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aurora-blue transition-transform transition-colors duration-state-change ease-state-change"
            >
              <span>{t.heroSecondaryCta}</span>
            </a>
          </div>
        </div>

        {/* Floating Phone Mockup with Glowing Aurora Gradient */}
        <div className="lg:col-span-5 flex justify-center relative">
          <div
            className="absolute inset-0 bg-gradient-to-tr from-aurora-purple/30 via-aurora-blue/25 to-aurora-pink/30 blur-3xl rounded-full scale-90 pointer-events-none"
            aria-hidden="true"
          />
          <div className="phone-float relative w-80 sm:w-96 rounded-xl p-3 bg-light-surface-container-lowest/80 dark:bg-dark-surface-container-high/75 backdrop-blur-2xl border border-light-outline-variant/60 dark:border-dark-outline-variant/60 shadow-2xl shadow-aurora-purple/25">
            {/* Phone Bezel Screen */}
            <div className="rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-lowest p-4 flex flex-col gap-4 border border-light-outline-variant/30 dark:border-dark-outline-variant/30">
              {/* Status / Dynamic Island */}
              <div className="flex items-center justify-between">
                <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  09:41
                </span>
                <div className="w-20 h-4 rounded-full bg-dark-surface-container-lowest dark:bg-dark-background border border-dark-outline-variant/40" />
                <span
                  className="material-symbols-outlined text-[16px] text-light-tertiary dark:text-dark-tertiary"
                  aria-hidden="true"
                >
                  signal_cellular_alt
                </span>
              </div>

              {/* App Preview Header */}
              <div className="p-4 rounded-md bg-gradient-to-br from-light-primary via-light-primary-container to-light-secondary text-light-on-primary flex flex-col gap-2 shadow-lg shadow-aurora-purple/20">
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-sm opacity-90">{t.mockupTag}</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    verified
                  </span>
                </div>
                <p className="font-headline text-title-lg">{t.mockupTitle}</p>
                <p className="font-body text-body-sm opacity-90">{t.mockupSub}</p>
              </div>

              {/* Mini App Cards Inside Phone */}
              <div className="flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => onSelectApp('student')}
                  className="w-full text-start p-3 rounded-DEFAULT bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/40 dark:border-dark-outline-variant/40 hover:border-aurora-blue/60 transition-colors flex items-center justify-between gap-3 cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-sm bg-aurora-blue/20 text-light-secondary dark:text-dark-secondary flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        school
                      </span>
                    </span>
                    <div>
                      <p className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
                        {t.workStudentTitle}
                      </p>
                      <p className="font-body text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        iOS · Android
                      </p>
                    </div>
                  </div>
                  <span
                    className="material-symbols-outlined text-[18px] text-light-tertiary dark:text-dark-tertiary"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onSelectApp('hospitality')}
                  className="w-full text-start p-3 rounded-DEFAULT bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/40 dark:border-dark-outline-variant/40 hover:border-aurora-teal/60 transition-colors flex items-center justify-between gap-3 cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-sm bg-aurora-teal/20 text-light-tertiary dark:text-dark-tertiary flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        restaurant_menu
                      </span>
                    </span>
                    <div>
                      <p className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
                        {t.workHospitalityTitle}
                      </p>
                      <p className="font-body text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        QR · Web App
                      </p>
                    </div>
                  </div>
                  <span
                    className="material-symbols-outlined text-[18px] text-light-tertiary dark:text-dark-tertiary"
                    aria-hidden="true"
                  >
                    qr_code_2
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OUR WORK SECTION */}
      <section id="work" className="flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface dark:text-dark-on-surface">
              {t.workHeading}
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose">
              {t.workSubheading}
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-full bg-light-surface-container/75 dark:bg-dark-surface-container/75 backdrop-blur-xl border border-light-outline-variant/50 dark:border-dark-outline-variant/50"
          >
            {filterTabs.map((tab) => {
              const selected = activeCategory === tab.key;
              return (
                <button
                  key={tab.key}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(tab.key)}
                  className={
                    selected
                      ? 'px-4 py-2 rounded-full bg-gradient-to-r from-light-primary to-light-secondary text-light-on-primary font-label text-label-lg shadow-md shadow-aurora-purple/20 transition-colors duration-state-change cursor-pointer whitespace-nowrap'
                      : 'px-4 py-2 rounded-full text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface font-label text-label-lg transition-colors duration-state-change cursor-pointer whitespace-nowrap'
                  }
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Portfolio Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {visibleWorkCards.map((card) => (
            <article
              key={card.id}
              className={`h-full p-6 rounded-lg bg-light-surface-container-low/75 dark:bg-dark-surface-container/65 backdrop-blur-xl border border-light-outline-variant/50 dark:border-dark-outline-variant/50 shadow-xl ${card.cardShadowClass} hover:-translate-y-1 transition-transform transition-colors duration-surface-enter ease-surface-enter flex flex-col justify-between gap-5`}
            >
              <div className="flex flex-col gap-4">
                <header className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-12 h-12 rounded-md ${card.iconContainerClass} flex items-center justify-center shrink-0`}
                    >
                      <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                        {card.icon}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                        {card.title}
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {card.categoryLabel}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectApp(card.id)}
                    aria-label={`View details for ${card.title}`}
                    className={`text-light-on-surface-variant dark:text-dark-on-surface-variant ${card.hoverTextClass} cursor-pointer`}
                  >
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      arrow_outward
                    </span>
                  </button>
                </header>

                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {card.description}
                </p>

                <ul className="flex flex-col gap-1.5 text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {card.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2">
                      <span
                        className="material-symbols-outlined text-[16px] text-light-tertiary dark:text-dark-tertiary"
                        aria-hidden="true"
                      >
                        check_circle
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <footer className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-light-outline-variant/30 dark:border-dark-outline-variant/30">
                <div className="flex flex-wrap items-center gap-2">
                  {card.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-label-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => onSelectApp(card.id)}
                  className={`font-label text-label-sm ${card.linkTextClass} hover:underline cursor-pointer`}
                >
                  {t.viewDetails}
                </button>
              </footer>
            </article>
          ))}

          {/* Extensible Slot for Upcoming Apps */}
          <a
            href="#request"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('request');
            }}
            className="md:col-span-2 p-6 rounded-lg bg-light-surface-container-low/50 dark:bg-dark-surface-container/45 backdrop-blur-xl border border-dashed border-light-outline-variant/70 dark:border-dark-outline-variant/70 hover:border-aurora-purple/60 hover:-translate-y-0.5 transition-transform transition-colors duration-surface-enter flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4">
              <span className="w-12 h-12 rounded-md bg-light-surface-container-high dark:bg-dark-surface-container-high flex items-center justify-center text-light-primary dark:text-dark-primary shrink-0">
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                  add_circle
                </span>
              </span>
              <div>
                <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                  {t.workNextTitle}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.workNextDesc}
                </p>
              </div>
            </div>
            <span className="shrink-0 font-label text-label-lg text-light-primary dark:text-dark-primary">
              {t.heroPrimaryCta} →
            </span>
          </a>
        </div>
      </section>

      {/* 3. SERVICES SECTION */}
      <section id="services" className="flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface dark:text-dark-on-surface">
            {t.servicesHeading}
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose">
            {t.servicesSubheading}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <article className="h-full p-6 rounded-lg bg-light-surface-container-low/75 dark:bg-dark-surface-container/65 backdrop-blur-xl border border-light-outline-variant/50 dark:border-dark-outline-variant/50 shadow-xl shadow-aurora-purple/10 hover:border-aurora-purple/50 hover:-translate-y-1 transition-transform transition-colors duration-surface-enter flex flex-col gap-4">
            <div className="w-12 h-12 rounded-md bg-aurora-purple/20 border border-aurora-purple/30 flex items-center justify-center text-light-primary dark:text-dark-primary">
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                smartphone
              </span>
            </div>
            <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
              {t.svcAppTitle}
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {t.svcAppDesc}
            </p>
          </article>

          <article className="h-full p-6 rounded-lg bg-light-surface-container-low/75 dark:bg-dark-surface-container/65 backdrop-blur-xl border border-light-outline-variant/50 dark:border-dark-outline-variant/50 shadow-xl shadow-aurora-blue/10 hover:border-aurora-blue/50 hover:-translate-y-1 transition-transform transition-colors duration-surface-enter flex flex-col gap-4">
            <div className="w-12 h-12 rounded-md bg-aurora-blue/20 border border-aurora-blue/30 flex items-center justify-center text-light-secondary dark:text-dark-secondary">
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                palette
              </span>
            </div>
            <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
              {t.svcDesignTitle}
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {t.svcDesignDesc}
            </p>
          </article>

          <article className="h-full p-6 rounded-lg bg-light-surface-container-low/75 dark:bg-dark-surface-container/65 backdrop-blur-xl border border-light-outline-variant/50 dark:border-dark-outline-variant/50 shadow-xl shadow-aurora-teal/10 hover:border-aurora-teal/50 hover:-translate-y-1 transition-transform transition-colors duration-surface-enter flex flex-col gap-4">
            <div className="w-12 h-12 rounded-md bg-aurora-teal/20 border border-aurora-teal/30 flex items-center justify-center text-light-tertiary dark:text-dark-tertiary">
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                language
              </span>
            </div>
            <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
              {t.svcWebTitle}
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {t.svcWebDesc}
            </p>
          </article>

          <article className="h-full p-6 rounded-lg bg-light-surface-container-low/75 dark:bg-dark-surface-container/65 backdrop-blur-xl border border-light-outline-variant/50 dark:border-dark-outline-variant/50 shadow-xl shadow-aurora-pink/10 hover:border-aurora-pink/50 hover:-translate-y-1 transition-transform transition-colors duration-surface-enter flex flex-col gap-4">
            <div className="w-12 h-12 rounded-md bg-aurora-pink/20 border border-aurora-pink/30 flex items-center justify-center text-aurora-pink">
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                hub
              </span>
            </div>
            <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
              {t.svcSystemTitle}
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {t.svcSystemDesc}
            </p>
          </article>
        </div>
      </section>

      {/* 3B. MULTILINGUAL SUPPORT SHOWCASE (SOMALI & AMHARIC) */}
      <section id="languages" className="flex flex-col gap-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface dark:text-dark-on-surface">
              {t.langShowcaseHeading}
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose">
              {t.langShowcaseSubheading}
            </p>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-light-surface-container/75 dark:bg-dark-surface-container/75 backdrop-blur-xl border border-light-outline-variant/50 dark:border-dark-outline-variant/50 self-start sm:self-auto shrink-0">
            <span
              className="material-symbols-outlined text-[18px] text-light-tertiary dark:text-dark-tertiary"
              aria-hidden="true"
            >
              translate
            </span>
            <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
              {t.langShowcaseBadge}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {/* Somali Showcase Card */}
          <article className="h-full p-6 rounded-lg bg-light-surface-container-low/75 dark:bg-dark-surface-container/65 backdrop-blur-xl border border-light-outline-variant/50 dark:border-dark-outline-variant/50 shadow-xl shadow-aurora-blue/10 hover:border-aurora-blue/60 transition-colors flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="w-11 h-11 rounded-md bg-aurora-blue/20 border border-aurora-blue/35 flex items-center justify-center font-label text-label-lg text-light-secondary dark:text-dark-secondary">
                    SO
                  </span>
                  <div>
                    <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                      {t.langSoTitle}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {t.langSoSub}
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-aurora-teal/15 text-light-tertiary dark:text-dark-tertiary font-label text-label-sm">
                  LTR · Native
                </span>
              </div>

              {/* Live Somali UI Snippet */}
              <div className="p-4 rounded-md bg-light-surface-container/80 dark:bg-dark-surface-container-high/70 border border-light-outline-variant/40 dark:border-dark-outline-variant/40 flex flex-col gap-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-label-sm text-light-secondary dark:text-dark-secondary">
                    Caawiyaha Ardayga
                  </span>
                  <span className="font-mono text-label-sm text-light-tertiary dark:text-dark-tertiary tabular-nums">
                    GPA 3.85
                  </span>
                </div>
                <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                  Jadwalka xiisadaha, xaadirinta shaqaalaha, iyo liiska QR oo af-Soomaali nadiif ah.
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <span className="px-2.5 py-1 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-label-sm">
                    Xaadirinta: 98%
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-label-sm">
                    Liiska QR: Diyaar
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-light-outline-variant/30 dark:border-dark-outline-variant/30">
              <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Menus, labels &amp; alerts
              </span>
              <button
                type="button"
                onClick={() => onChangeLang('so')}
                className="font-label text-label-sm text-light-secondary dark:text-dark-secondary hover:underline cursor-pointer"
              >
                {t.langTrySo}
              </button>
            </div>
          </article>

          {/* Amharic Showcase Card */}
          <article className="h-full p-6 rounded-lg bg-light-surface-container-low/75 dark:bg-dark-surface-container/65 backdrop-blur-xl border border-light-outline-variant/50 dark:border-dark-outline-variant/50 shadow-xl shadow-aurora-purple/10 hover:border-aurora-purple/60 transition-colors flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="w-11 h-11 rounded-md bg-aurora-purple/20 border border-aurora-purple/35 flex items-center justify-center font-label text-label-lg text-light-primary dark:text-dark-primary">
                    AM
                  </span>
                  <div>
                    <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                      {t.langAmTitle}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {t.langAmSub}
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-aurora-purple/15 text-light-primary dark:text-dark-primary font-label text-label-sm">
                  Ethiopic Script
                </span>
              </div>

              {/* Live Amharic UI Snippet */}
              <div
                className="p-4 rounded-md bg-light-surface-container/80 dark:bg-dark-surface-container-high/70 border border-light-outline-variant/40 dark:border-dark-outline-variant/40 flex flex-col gap-2.5"
                style={{ fontFamily: "'Noto Sans Ethiopic', 'Instrument Sans', sans-serif" }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-label-sm text-light-primary dark:text-dark-primary">
                    የተማሪ ረዳት
                  </span>
                  <span className="font-mono text-label-sm text-light-tertiary dark:text-dark-tertiary tabular-nums">
                    GPA 3.85
                  </span>
                </div>
                <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                  የትምህርት ሰዓት፣ የሰራተኞች መገኘት እና ዲጂታል ሜኑ በአማርኛ ፊደል በግልጽ ይታያል።
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <span className="px-2.5 py-1 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-label-sm">
                    መገኘት: 98%
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-label-sm">
                    ዲጂታል ሜኑ: ዝግጁ
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-light-outline-variant/30 dark:border-dark-outline-variant/30">
              <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Crisp Noto Sans Ethiopic
              </span>
              <button
                type="button"
                onClick={() => onChangeLang('am')}
                className="font-label text-label-sm text-light-primary dark:text-dark-primary hover:underline cursor-pointer"
              >
                {t.langTryAm}
              </button>
            </div>
          </article>
        </div>
      </section>

      {/* 4. HOW WE WORK SECTION */}
      <section id="process" className="flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface dark:text-dark-on-surface">
            {t.processHeading}
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose">
            {t.processSubheading}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          <div className="h-full p-6 rounded-lg bg-light-surface-container-low/75 dark:bg-dark-surface-container/65 backdrop-blur-xl border border-light-outline-variant/50 dark:border-dark-outline-variant/50 flex flex-col gap-3">
            <span className="w-11 h-11 rounded-full bg-aurora-purple/20 text-light-primary dark:text-dark-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                lightbulb
              </span>
            </span>
            <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
              {t.step1Title}
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {t.step1Desc}
            </p>
          </div>

          <div className="h-full p-6 rounded-lg bg-light-surface-container-low/75 dark:bg-dark-surface-container/65 backdrop-blur-xl border border-light-outline-variant/50 dark:border-dark-outline-variant/50 flex flex-col gap-3">
            <span className="w-11 h-11 rounded-full bg-aurora-blue/20 text-light-secondary dark:text-dark-secondary flex items-center justify-center">
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                draw
              </span>
            </span>
            <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
              {t.step2Title}
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {t.step2Desc}
            </p>
          </div>

          <div className="h-full p-6 rounded-lg bg-light-surface-container-low/75 dark:bg-dark-surface-container/65 backdrop-blur-xl border border-light-outline-variant/50 dark:border-dark-outline-variant/50 flex flex-col gap-3">
            <span className="w-11 h-11 rounded-full bg-aurora-teal/20 text-light-tertiary dark:text-dark-tertiary flex items-center justify-center">
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                code
              </span>
            </span>
            <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
              {t.step3Title}
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {t.step3Desc}
            </p>
          </div>

          <div className="h-full p-6 rounded-lg bg-light-surface-container-low/75 dark:bg-dark-surface-container/65 backdrop-blur-xl border border-light-outline-variant/50 dark:border-dark-outline-variant/50 flex flex-col gap-3">
            <span className="w-11 h-11 rounded-full bg-aurora-pink/20 text-aurora-pink flex items-center justify-center">
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                rocket_launch
              </span>
            </span>
            <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
              {t.step4Title}
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {t.step4Desc}
            </p>
          </div>
        </div>
      </section>

      {/* 5. ABOUT US + WHERE WE WORKED */}
      <section id="about" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 p-8 rounded-lg bg-light-surface-container-low/75 dark:bg-dark-surface-container/65 backdrop-blur-xl border border-light-outline-variant/50 dark:border-dark-outline-variant/50 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-4">
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface dark:text-dark-on-surface">
              {t.aboutHeading}
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {t.aboutStory1}
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {t.aboutStory2}
            </p>
          </div>
          <div className="flex items-center gap-3 pt-4 border-t border-light-outline-variant/30 dark:border-dark-outline-variant/30">
            <span
              className="material-symbols-outlined text-[20px] text-light-tertiary dark:text-dark-tertiary"
              aria-hidden="true"
            >
              public
            </span>
            <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
              {t.aboutTagline}
            </span>
          </div>
        </div>

        {/* Where We Worked: Stylish Cities Showcase */}
        <div className="lg:col-span-6 p-8 rounded-lg bg-light-surface-container-low/75 dark:bg-dark-surface-container/65 backdrop-blur-xl border border-light-outline-variant/50 dark:border-dark-outline-variant/50 flex flex-col gap-6">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-headline text-headline-lg-mobile md:text-headline-md text-light-on-surface dark:text-dark-on-surface">
              {t.citiesHeading}
            </h3>
            <span
              className="material-symbols-outlined text-[24px] text-light-secondary dark:text-dark-secondary"
              aria-hidden="true"
            >
              location_on
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-md bg-light-surface-container/80 dark:bg-dark-surface-container-high/70 border border-light-outline-variant/40 dark:border-dark-outline-variant/40 flex items-start gap-3">
              <span
                className="material-symbols-outlined text-[20px] text-light-primary dark:text-dark-primary mt-0.5"
                aria-hidden="true"
              >
                pin_drop
              </span>
              <div>
                <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  {t.cityHargeisa}
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.countrySomaliland}
                </p>
              </div>
            </div>

            <div className="p-4 rounded-md bg-light-surface-container/80 dark:bg-dark-surface-container-high/70 border border-light-outline-variant/40 dark:border-dark-outline-variant/40 flex items-start gap-3">
              <span
                className="material-symbols-outlined text-[20px] text-light-secondary dark:text-dark-secondary mt-0.5"
                aria-hidden="true"
              >
                pin_drop
              </span>
              <div>
                <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  {t.cityMogadishu}
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.countrySomalia}
                </p>
              </div>
            </div>

            <div className="p-4 rounded-md bg-light-surface-container/80 dark:bg-dark-surface-container-high/70 border border-light-outline-variant/40 dark:border-dark-outline-variant/40 flex items-start gap-3">
              <span
                className="material-symbols-outlined text-[20px] text-light-tertiary dark:text-dark-tertiary mt-0.5"
                aria-hidden="true"
              >
                pin_drop
              </span>
              <div>
                <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  {t.cityJigjiga}
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.countryEthiopia}
                </p>
              </div>
            </div>

            <div className="p-4 rounded-md bg-light-surface-container/80 dark:bg-dark-surface-container-high/70 border border-light-outline-variant/40 dark:border-dark-outline-variant/40 flex items-start gap-3">
              <span
                className="material-symbols-outlined text-[20px] text-aurora-pink mt-0.5"
                aria-hidden="true"
              >
                explore
              </span>
              <div>
                <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  {t.cityMore}
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.cityMoreSub}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. NUMBERS / METRICS SHOWCASE SECTION */}
      <section
        id="numbers"
        className="p-8 md:p-10 rounded-xl bg-light-surface-container-low/75 dark:bg-dark-surface-container/65 backdrop-blur-xl border border-light-outline-variant/50 dark:border-dark-outline-variant/50 shadow-xl shadow-aurora-purple/10 flex flex-col gap-8"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-light-outline-variant/30 dark:border-dark-outline-variant/30">
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-md text-light-on-surface dark:text-dark-on-surface">
              {t.metricsHeading}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {t.metricsSubheading}
            </p>
          </div>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-aurora-teal/15 text-light-tertiary dark:text-dark-tertiary font-label text-label-sm self-start sm:self-auto shrink-0 whitespace-nowrap">
            {t.metricsBadge}
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          <div className="flex flex-col items-center gap-1">
            <span className="font-display text-display-lg-mobile md:text-display-lg text-light-primary dark:text-dark-primary tabular-nums">
              <AnimatedCounter target={45} />+
            </span>
            <span className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {t.statApps}
            </span>
          </div>

          <div className="flex flex-col items-center gap-1">
            <span className="font-display text-display-lg-mobile md:text-display-lg text-light-secondary dark:text-dark-secondary tabular-nums">
              <AnimatedCounter target={120} />+
            </span>
            <span className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {t.statClients}
            </span>
          </div>

          <div className="flex flex-col items-center gap-1">
            <span className="font-display text-display-lg-mobile md:text-display-lg text-aurora-pink tabular-nums">
              <AnimatedCounter target={12} />+
            </span>
            <span className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {t.statCities}
            </span>
          </div>

          <div className="flex flex-col items-center gap-1">
            <span className="font-display text-display-lg-mobile md:text-display-lg text-light-tertiary dark:text-dark-tertiary tabular-nums">
              <AnimatedCounter target={50} />k+
            </span>
            <span className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {t.statUsers}
            </span>
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS SECTION */}
      <section id="testimonials" className="flex flex-col gap-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface dark:text-dark-on-surface">
              {t.testimonialsHeading}
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose">
              {t.testimonialsSubheading}
            </p>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-light-surface-container/75 dark:bg-dark-surface-container/75 backdrop-blur-xl border border-light-outline-variant/50 dark:border-dark-outline-variant/50 self-start sm:self-auto shrink-0">
            <span
              className="material-symbols-outlined text-[18px] text-light-tertiary dark:text-dark-tertiary"
              aria-hidden="true"
            >
              forum
            </span>
            <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
              {t.storiesCountBadge}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <article className="h-full p-6 rounded-lg bg-light-surface-container-low/75 dark:bg-dark-surface-container/65 backdrop-blur-xl border border-light-outline-variant/50 dark:border-dark-outline-variant/50 flex flex-col justify-between gap-6">
            <p className="font-body text-body-lg text-light-on-surface dark:text-dark-on-surface text-pretty">
              {t.test1Quote}
            </p>
            <footer className="flex items-center gap-3 pt-4 border-t border-light-outline-variant/30 dark:border-dark-outline-variant/30">
              <div className="w-10 h-10 rounded-full bg-aurora-purple/20 text-light-primary dark:text-dark-primary flex items-center justify-center font-title text-title-md shrink-0">
                HM
              </div>
              <div>
                <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  Hodan Muse
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.test1Role}
                </p>
              </div>
            </footer>
          </article>

          <article className="h-full p-6 rounded-lg bg-light-surface-container-low/75 dark:bg-dark-surface-container/65 backdrop-blur-xl border border-light-outline-variant/50 dark:border-dark-outline-variant/50 flex flex-col justify-between gap-6">
            <p className="font-body text-body-lg text-light-on-surface dark:text-dark-on-surface text-pretty">
              {t.test2Quote}
            </p>
            <footer className="flex items-center gap-3 pt-4 border-t border-light-outline-variant/30 dark:border-dark-outline-variant/30">
              <div className="w-10 h-10 rounded-full bg-aurora-blue/20 text-light-secondary dark:text-dark-secondary flex items-center justify-center font-title text-title-md shrink-0">
                MA
              </div>
              <div>
                <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  Mohamed Abdi
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.test2Role}
                </p>
              </div>
            </footer>
          </article>
        </div>
      </section>

      {/* 8. FAQ SECTION */}
      <section id="faq" className="flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface dark:text-dark-on-surface">
            {t.faqHeading}
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose">
            {t.faqSubheading}
          </p>
        </div>

        <div className="flex flex-col gap-3 max-w-4xl">
          {[
            { q: t.faq1Q, a: t.faq1A, defaultOpen: true },
            { q: t.faq2Q, a: t.faq2A, defaultOpen: false },
            { q: t.faq3Q, a: t.faq3A, defaultOpen: false },
            { q: t.faq4Q, a: t.faq4A, defaultOpen: false },
          ].map((faq, idx) => (
            <details
              key={idx}
              name="faq-group"
              open={faq.defaultOpen}
              className="group rounded-md bg-light-surface-container-low/75 dark:bg-dark-surface-container/65 backdrop-blur-xl border border-light-outline-variant/50 dark:border-dark-outline-variant/50 open:border-aurora-purple/50 transition-colors duration-state-change"
            >
              <summary className="flex items-center justify-between gap-4 p-5 cursor-pointer list-none select-none">
                <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  {faq.q}
                </span>
                <span
                  className="material-symbols-outlined text-light-on-surface-variant dark:text-dark-on-surface-variant transition-transform duration-state-change group-open:rotate-180 shrink-0"
                  aria-hidden="true"
                >
                  expand_more
                </span>
              </summary>
              <div className="px-5 pb-5 pt-0">
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {faq.a}
                </p>
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* 9. REQUEST YOUR APP SECTION */}
      <section id="request" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Glass Contact Form */}
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-xl bg-light-surface-container-low/75 dark:bg-dark-surface-container/65 backdrop-blur-xl border border-light-outline-variant/50 dark:border-dark-outline-variant/50 shadow-xl shadow-aurora-purple/10 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface dark:text-dark-on-surface">
              {t.requestHeading}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {t.requestSubheading}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                  {t.formName}
                </span>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => {
                    setFormName(e.target.value);
                    if (formSubmitted) setFormSubmitted(false);
                  }}
                  placeholder="Abdirahman Farah"
                  className="w-full px-4 py-3 rounded-DEFAULT bg-light-surface-container-low/70 dark:bg-dark-surface-container-low/70 border border-light-outline-variant/60 dark:border-dark-outline-variant/60 text-light-on-surface dark:text-dark-on-surface font-body text-body-md focus:outline-none focus:border-aurora-blue focus:ring-2 focus:ring-aurora-blue/30"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                  {t.formPhone}
                </span>
                <input
                  type="tel"
                  required
                  inputMode="tel"
                  value={formPhone}
                  onChange={(e) => {
                    setFormPhone(e.target.value);
                    if (formSubmitted) setFormSubmitted(false);
                  }}
                  placeholder="0939602794"
                  className="w-full px-4 py-3 rounded-DEFAULT bg-light-surface-container-low/70 dark:bg-dark-surface-container-low/70 border border-light-outline-variant/60 dark:border-dark-outline-variant/60 text-light-on-surface dark:text-dark-on-surface font-body text-body-md focus:outline-none focus:border-aurora-blue focus:ring-2 focus:ring-aurora-blue/30"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                  {t.formEmail}
                </span>
                <input
                  type="email"
                  required
                  inputMode="email"
                  value={formEmail}
                  onChange={(e) => {
                    setFormEmail(e.target.value);
                    if (formSubmitted) setFormSubmitted(false);
                  }}
                  placeholder="you@company.com"
                  className="w-full px-4 py-3 rounded-DEFAULT bg-light-surface-container-low/70 dark:bg-dark-surface-container-low/70 border border-light-outline-variant/60 dark:border-dark-outline-variant/60 text-light-on-surface dark:text-dark-on-surface font-body text-body-md focus:outline-none focus:border-aurora-blue focus:ring-2 focus:ring-aurora-blue/30"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                  {t.formType}
                </span>
                <select
                  value={selectedFormType}
                  onChange={(e) =>
                    onChangeFormType(e.target.value as 'mobile' | 'website' | 'design' | 'system')
                  }
                  className="w-full px-4 py-3 rounded-DEFAULT bg-light-surface-container-low/70 dark:bg-dark-surface-container-low/70 border border-light-outline-variant/60 dark:border-dark-outline-variant/60 text-light-on-surface dark:text-dark-on-surface font-body text-body-md focus:outline-none focus:border-aurora-blue focus:ring-2 focus:ring-aurora-blue/30"
                >
                  <option value="mobile">{t.optMobile}</option>
                  <option value="website">{t.optWeb}</option>
                  <option value="design">{t.optDesign}</option>
                  <option value="system">{t.optSystem}</option>
                </select>
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                {t.formMessage}
              </span>
              <textarea
                rows={4}
                required
                value={formMessage}
                onChange={(e) => {
                  setFormMessage(e.target.value);
                  if (formSubmitted) setFormSubmitted(false);
                }}
                placeholder="Tell us about your idea, timeline, and city..."
                className="w-full px-4 py-3 rounded-DEFAULT bg-light-surface-container-low/70 dark:bg-dark-surface-container-low/70 border border-light-outline-variant/60 dark:border-dark-outline-variant/60 text-light-on-surface dark:text-dark-on-surface font-body text-body-md focus:outline-none focus:border-aurora-blue focus:ring-2 focus:ring-aurora-blue/30"
              />
            </label>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-light-primary via-light-secondary to-light-tertiary animated-gradient text-light-on-primary font-label text-label-lg shadow-lg shadow-aurora-blue/25 hover:shadow-aurora-blue/45 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aurora-blue transition-transform transition-shadow duration-state-change ease-state-change cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  send
                </span>
                <span>{t.formSubmit}</span>
              </button>

              <a
                href={
                  buildContactLinks(
                    formName.trim(),
                    formPhone.trim(),
                    formEmail.trim(),
                    getTypeLabel(selectedFormType),
                    formMessage.trim()
                  ).whatsappUrl
                }
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-light-surface-container/70 dark:bg-dark-surface-container/65 border border-light-outline-variant/60 dark:border-dark-outline-variant/60 text-light-on-surface dark:text-dark-on-surface font-label text-label-lg hover:border-aurora-teal/60 transition-colors"
              >
                <span className="material-symbols-outlined text-[18px] text-light-tertiary dark:text-dark-tertiary" aria-hidden="true">
                  chat
                </span>
                <span>WhatsApp</span>
              </a>
            </div>

            {formSubmitted && submittedLinks && (
              <div
                role="status"
                className="p-4 rounded-DEFAULT bg-aurora-teal/15 border border-aurora-teal/40 text-light-tertiary dark:text-dark-tertiary flex flex-col gap-3"
              >
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    check_circle
                  </span>
                  <span className="font-body text-body-md">{t.formSuccess}</span>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={submittedLinks.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-light-tertiary dark:bg-dark-tertiary text-light-on-tertiary dark:text-dark-on-tertiary font-label text-label-sm hover:opacity-90 transition-opacity"
                  >
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      chat
                    </span>
                    <span>{t.ctaWhatsapp}</span>
                  </a>
                  <a
                    href={submittedLinks.mailtoUrl}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant/50 dark:border-dark-outline-variant/50 font-label text-label-sm hover:border-aurora-blue/60 transition-colors"
                  >
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      mail
                    </span>
                    <span>{t.formEmail}</span>
                  </a>
                </div>
              </div>
            )}
          </form>
        </div>

        {/* Direct Channels: WhatsApp, Email & Social Links */}
        <aside className="lg:col-span-5 flex flex-col gap-4">
          <div className="p-6 sm:p-8 rounded-xl bg-light-surface-container-low/75 dark:bg-dark-surface-container/65 backdrop-blur-xl border border-light-outline-variant/50 dark:border-dark-outline-variant/50 flex flex-col gap-5">
            <h3 className="font-headline text-headline-lg-mobile md:text-headline-md text-light-on-surface dark:text-dark-on-surface">
              {t.directHeading}
            </h3>

            <a
              href="https://wa.me/251939602794"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-md bg-light-surface-container/80 dark:bg-dark-surface-container-high/70 border border-light-outline-variant/40 dark:border-dark-outline-variant/40 hover:border-aurora-teal/60 transition-colors flex items-center gap-4"
            >
              <span className="w-11 h-11 rounded-full bg-aurora-teal/20 text-light-tertiary dark:text-dark-tertiary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                  chat
                </span>
              </span>
              <div>
                <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  WhatsApp
                </p>
                <p className="font-mono text-mono-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  0939602794
                </p>
              </div>
            </a>

            <a
              href="mailto:museyusuf611@gmail.com"
              className="p-4 rounded-md bg-light-surface-container/80 dark:bg-dark-surface-container-high/70 border border-light-outline-variant/40 dark:border-dark-outline-variant/40 hover:border-aurora-blue/60 transition-colors flex items-center gap-4"
            >
              <span className="w-11 h-11 rounded-full bg-aurora-blue/20 text-light-secondary dark:text-dark-secondary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                  mail
                </span>
              </span>
              <div>
                <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  {t.formEmail}
                </p>
                <p className="font-mono text-mono-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  museyusuf611@gmail.com
                </p>
              </div>
            </a>

            <div className="pt-2 flex flex-col gap-3">
              <p className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {t.socialHeading}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#request"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateSection('request');
                  }}
                  className="px-4 py-2 rounded-full bg-light-surface-container-high/80 dark:bg-dark-surface-container-high/80 border border-light-outline-variant/40 dark:border-dark-outline-variant/40 hover:border-aurora-purple/60 font-label text-label-sm text-light-on-surface dark:text-dark-on-surface transition-colors"
                >
                  Instagram
                </a>
                <a
                  href="#request"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateSection('request');
                  }}
                  className="px-4 py-2 rounded-full bg-light-surface-container-high/80 dark:bg-dark-surface-container-high/80 border border-light-outline-variant/40 dark:border-dark-outline-variant/40 hover:border-aurora-blue/60 font-label text-label-sm text-light-on-surface dark:text-dark-on-surface transition-colors"
                >
                  LinkedIn
                </a>
                <a
                  href="#request"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateSection('request');
                  }}
                  className="px-4 py-2 rounded-full bg-light-surface-container-high/80 dark:bg-dark-surface-container-high/80 border border-light-outline-variant/40 dark:border-dark-outline-variant/40 hover:border-aurora-teal/60 font-label text-label-sm text-light-on-surface dark:text-dark-on-surface transition-colors"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}
