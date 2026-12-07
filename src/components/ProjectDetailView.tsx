import { useState } from 'react';
import { APPS_DATA, type AppId, type Language, type PortfolioTranslation } from '../data/translations';

interface ProjectDetailViewProps {
  appId: AppId;
  lang: Language;
  t: PortfolioTranslation;
  onSwitchApp: (appId: AppId) => void;
  onRequestSimilar: (suggestedType: 'mobile' | 'website' | 'design' | 'system') => void;
}

export function ProjectDetailView({
  appId,
  lang,
  t,
  onSwitchApp,
  onRequestSimilar,
}: ProjectDetailViewProps) {
  const [previewTabIndex, setPreviewTabIndex] = useState(0);
  const app = APPS_DATA[appId] || APPS_DATA.student;
  const copy = app.copy[lang] || app.copy.en;
  const activePreview = copy.previewTabs[previewTabIndex] || copy.previewTabs[0];

  const switcherTabs: Array<{ id: AppId; label: string }> = [
    { id: 'student', label: t.appTabStudent },
    { id: 'fitness', label: t.appTabFitness },
    { id: 'business', label: t.appTabBusiness },
    { id: 'hospitality', label: t.appTabHospitality },
  ];

  const handleSelectApp = (nextAppId: AppId) => {
    setPreviewTabIndex(0);
    onSwitchApp(nextAppId);
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-14 py-10 md:py-14">
      {/* CASE STUDY APP SWITCHER */}
      <div
        role="tablist"
        aria-label="Switch application case study"
        className="flex flex-wrap items-center gap-2 p-2 rounded-full bg-light-surface-container/75 dark:bg-dark-surface-container/75 backdrop-blur-xl border border-light-outline-variant/50 dark:border-dark-outline-variant/50 self-start"
      >
        {switcherTabs.map((tab) => {
          const active = appId === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => handleSelectApp(tab.id)}
              className={
                active
                  ? 'px-4 py-2 rounded-full bg-gradient-to-r from-light-primary to-light-secondary text-light-on-primary font-label text-label-sm transition-colors cursor-pointer whitespace-nowrap'
                  : 'px-4 py-2 rounded-full text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface font-label text-label-sm transition-colors cursor-pointer whitespace-nowrap'
              }
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* 1. DETAIL HERO & KEY ATTRIBUTES */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 flex flex-col items-start gap-6">
          <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border ${app.badgeStyle}`}>
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              {app.icon}
            </span>
            <span className="font-label text-label-sm">{copy.badge}</span>
          </div>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance">
            {copy.title}
          </h1>

          <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
            {copy.summary}
          </p>

          {/* 4 Key Attributes */}
          <div className="w-full grid grid-cols-2 gap-3 pt-2">
            <div className="p-4 rounded-md bg-light-surface-container-low/75 dark:bg-dark-surface-container/65 backdrop-blur-xl border border-light-outline-variant/50 dark:border-dark-outline-variant/50">
              <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {t.attrPlatformLabel}
              </p>
              <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface mt-1">
                {app.platform}
              </p>
            </div>
            <div className="p-4 rounded-md bg-light-surface-container-low/75 dark:bg-dark-surface-container/65 backdrop-blur-xl border border-light-outline-variant/50 dark:border-dark-outline-variant/50">
              <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {t.attrCitiesLabel}
              </p>
              <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface mt-1">
                {app.cities}
              </p>
            </div>
            <div className="p-4 rounded-md bg-light-surface-container-low/75 dark:bg-dark-surface-container/65 backdrop-blur-xl border border-light-outline-variant/50 dark:border-dark-outline-variant/50">
              <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {t.attrTimelineLabel}
              </p>
              <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface mt-1">
                {copy.timeline}
              </p>
            </div>
            <div className="p-4 rounded-md bg-light-surface-container-low/75 dark:bg-dark-surface-container/65 backdrop-blur-xl border border-light-outline-variant/50 dark:border-dark-outline-variant/50">
              <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {t.attrStatusLabel}
              </p>
              <p className="font-title text-title-md text-light-tertiary dark:text-dark-tertiary mt-1">
                {copy.status}
              </p>
            </div>
          </div>

          {/* Key Actions Row */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => onRequestSimilar(app.suggestedFormType)}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-light-primary via-light-primary-container to-light-secondary animated-gradient text-light-on-primary font-label text-label-lg shadow-xl shadow-aurora-purple/30 hover:shadow-aurora-purple/50 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aurora-blue transition-transform transition-shadow duration-state-change ease-state-change cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                rocket_launch
              </span>
              <span>{t.ctaSimilar}</span>
            </button>

            <a
              href="https://wa.me/251939602794"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-light-surface-container/70 dark:bg-dark-surface-container/65 backdrop-blur-xl border border-light-outline-variant/60 dark:border-dark-outline-variant/60 text-light-on-surface dark:text-dark-on-surface font-label text-label-lg hover:border-aurora-teal/60 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aurora-blue transition-transform transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                chat
              </span>
              <span>{t.ctaWhatsapp}</span>
            </a>
          </div>
        </div>

        {/* Interactive Screen Preview Switcher */}
        <div className="lg:col-span-5 flex flex-col items-center gap-5">
          {/* Preview Tabs */}
          <div
            role="tablist"
            aria-label="App screen previews"
            className="inline-flex items-center gap-1.5 p-1.5 rounded-full bg-light-surface-container/75 dark:bg-dark-surface-container/75 backdrop-blur-xl border border-light-outline-variant/50 dark:border-dark-outline-variant/50"
          >
            {copy.previewTabs.map((tab, index) => {
              const active = previewTabIndex === index;
              return (
                <button
                  key={tab.label}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setPreviewTabIndex(index)}
                  className={
                    active
                      ? 'px-4 py-1.5 rounded-full bg-gradient-to-r from-light-primary to-light-secondary text-light-on-primary font-label text-label-sm cursor-pointer whitespace-nowrap'
                      : 'px-4 py-1.5 rounded-full text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-label-sm hover:text-light-on-surface dark:hover:text-dark-on-surface cursor-pointer whitespace-nowrap'
                  }
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Phone Frame */}
          <div className="w-80 sm:w-96 rounded-xl p-3 bg-light-surface-container-lowest/80 dark:bg-dark-surface-container-high/75 backdrop-blur-2xl border border-light-outline-variant/60 dark:border-dark-outline-variant/60 shadow-2xl shadow-aurora-blue/20">
            <div className="rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-lowest p-4 flex flex-col gap-4 border border-light-outline-variant/30 dark:border-dark-outline-variant/30">
              <div className="flex items-center justify-between">
                <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  09:41
                </span>
                <div className="w-20 h-4 rounded-full bg-dark-surface-container-lowest dark:bg-dark-background border border-dark-outline-variant/40" />
                <span
                  className="material-symbols-outlined text-[16px] text-light-tertiary dark:text-dark-tertiary"
                  aria-hidden="true"
                >
                  wifi
                </span>
              </div>

              {/* Active Tab Panel */}
              <div role="tabpanel" className="flex flex-col gap-3">
                <div
                  className={`p-3.5 rounded-md bg-gradient-to-r ${activePreview.heroGradient} text-light-on-primary flex items-center justify-between gap-2`}
                >
                  <div>
                    <p className="font-label text-label-sm opacity-90">{activePreview.heroEyebrow}</p>
                    <p className="font-headline text-title-lg tabular-nums">
                      {activePreview.heroTitle}
                    </p>
                  </div>
                </div>

                {activePreview.rows.map((row) => (
                  <div
                    key={row.title}
                    className="p-3 rounded-DEFAULT bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/40 dark:border-dark-outline-variant/40 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface truncate">
                        {row.title}
                      </p>
                      <p className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums truncate">
                        {row.subtitle}
                      </p>
                    </div>
                    {row.rightText ? (
                      <span
                        className={`font-mono text-label-lg ${row.iconColorClass} tabular-nums shrink-0`}
                      >
                        {row.rightText}
                      </span>
                    ) : (
                      <span
                        className={`material-symbols-outlined text-[18px] ${row.iconColorClass} shrink-0`}
                        aria-hidden="true"
                      >
                        {row.icon}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. KEY CAPABILITIES & TECH STACK */}
      <section className="flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface dark:text-dark-on-surface">
            {t.featuresHeading}
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose">
            {copy.featuresSub}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <article className="h-full p-6 rounded-lg bg-light-surface-container-low/75 dark:bg-dark-surface-container/65 backdrop-blur-xl border border-light-outline-variant/50 dark:border-dark-outline-variant/50 flex flex-col gap-3">
            <span
              className={`w-11 h-11 rounded-md ${app.feat1IconBg} flex items-center justify-center`}
            >
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                {app.feat1Icon}
              </span>
            </span>
            <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
              {copy.feat1Title}
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {copy.feat1Desc}
            </p>
          </article>

          <article className="h-full p-6 rounded-lg bg-light-surface-container-low/75 dark:bg-dark-surface-container/65 backdrop-blur-xl border border-light-outline-variant/50 dark:border-dark-outline-variant/50 flex flex-col gap-3">
            <span
              className={`w-11 h-11 rounded-md ${app.feat2IconBg} flex items-center justify-center`}
            >
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                {app.feat2Icon}
              </span>
            </span>
            <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
              {copy.feat2Title}
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              {copy.feat2Desc}
            </p>
          </article>
        </div>
      </section>

      {/* 3. IMPACT METRICS */}
      <section className="p-8 rounded-xl bg-light-surface-container-low/75 dark:bg-dark-surface-container/65 backdrop-blur-xl border border-light-outline-variant/50 dark:border-dark-outline-variant/50">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="flex flex-col items-center gap-1">
            <span className="font-display text-display-lg-mobile md:text-display-lg text-light-primary dark:text-dark-primary tabular-nums">
              {app.stat1Val}
            </span>
            <span className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {copy.stat1Label}
            </span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="font-display text-display-lg-mobile md:text-display-lg text-light-secondary dark:text-dark-secondary tabular-nums">
              {app.stat2Val}
            </span>
            <span className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {copy.stat2Label}
            </span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="font-display text-display-lg-mobile md:text-display-lg text-light-tertiary dark:text-dark-tertiary tabular-nums">
              {app.stat3Val}
            </span>
            <span className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {copy.stat3Label}
            </span>
          </div>
        </div>
      </section>
    </main>
  );
}
