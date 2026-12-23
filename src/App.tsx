/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Search, X } from 'lucide-react';
import { APP_CATEGORIES, SHOWCASE_APPS } from './data/appsCatalog';
import { LANGUAGE_OPTIONS, UI_TRANSLATIONS } from './data/i18n';
import { AppCategoryId, Language, ShowcaseApp } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { AppLogo } from './components/AppLogo';
import { AppScreenMockup } from './components/AppScreenMockup';
import { AppDetailModal } from './components/AppDetailModal';
import { InquiryModal } from './components/InquiryModal';

const STORAGE_KEY = 'enjez_language';

const getInitialLanguage = (): Language => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'ar' || saved === 'en' || saved === 'fr') {
      return saved;
    }
  } catch {
    // Ignore storage errors in restricted contexts
  }
  return 'ar';
};

export default function App() {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [selectedCategory, setSelectedCategory] = useState<'all' | AppCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeApp, setActiveApp] = useState<ShowcaseApp | null>(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquirySubject, setInquirySubject] = useState('');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const t = UI_TRANSLATIONS[language];
  const isRtl = language === 'ar';
  const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;

  useEffect(() => {
    const langMeta = LANGUAGE_OPTIONS.find((opt) => opt.code === language) || LANGUAGE_OPTIONS[0];
    document.documentElement.lang = langMeta.code;
    document.documentElement.dir = langMeta.dir;
    document.title = t.pageTitle;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', t.pageDescription);
    }
    const ogTitleTag = document.querySelector('meta[property="og:title"]');
    if (ogTitleTag) {
      ogTitleTag.setAttribute('content', t.pageTitle);
    }
    const ogDescTag = document.querySelector('meta[property="og:description"]');
    if (ogDescTag) {
      ogDescTag.setAttribute('content', t.pageDescription);
    }
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignore storage errors
    }
  }, [language, t.pageDescription, t.pageTitle]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredApps = useMemo(() => {
    return SHOWCASE_APPS.filter((app) => {
      const matchesCategory = selectedCategory === 'all' || app.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;
      const categoryObj = APP_CATEGORIES.find((c) => c.id === app.category);
      const searchableText = [
        app.name.ar,
        app.name.en,
        app.name.fr,
        app.secondaryName,
        app.tagline[language],
        app.description[language],
        categoryObj?.name.ar ?? '',
        categoryObj?.name.en ?? '',
        categoryObj?.name.fr ?? '',
      ]
        .join(' ')
        .toLowerCase();
      return searchableText.includes(normalizedQuery);
    });
  }, [selectedCategory, normalizedQuery, language]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectCategoryAndScroll = (categoryId: AppCategoryId) => {
    setSelectedCategory(categoryId);
    setSearchQuery('');
    setTimeout(() => scrollToSection('catalog'), 50);
  };

  const handleOpenInquiry = (subject = '') => {
    setActiveApp(null);
    setInquirySubject(subject);
    setInquiryOpen(true);
  };

  const heroVisualApp =
    SHOWCASE_APPS.find((a) => a.id === 'mizan-erp') || SHOWCASE_APPS[0];

  const renderAppCard = (app: ShowcaseApp) => {
    const category = APP_CATEGORIES.find((c) => c.id === app.category)!;
    const hasPhoto = Boolean(app.primaryImage && !failedImages[app.id]);

    return (
      <article
        key={app.id}
        onClick={() => setActiveApp(app)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setActiveApp(app);
          }
        }}
        role="button"
        tabIndex={0}
        className="group bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col h-full text-start transition-all duration-200 hover:border-slate-300 hover:shadow-[0_14px_32px_-18px_rgba(15,23,42,0.22)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
      >
        {/* App Visual / Screenshot Preview */}
        <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-slate-100 bg-slate-50">
          {hasPhoto ? (
            <img
              src={app.primaryImage}
              alt={app.primaryImageAlt[language]}
              referrerPolicy="no-referrer"
              onError={() => setFailedImages((prev) => ({ ...prev, [app.id]: true }))}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="w-full h-full transition-transform duration-300 group-hover:scale-[1.02]">
              <AppScreenMockup app={app} language={language} variant="home" compact />
            </div>
          )}
        </div>

        {/* App Identity, Logo & Description */}
        <div className="p-6 flex flex-col flex-1 justify-between gap-5">
          <div className="space-y-4">
            <div className="flex items-start gap-3.5">
              <AppLogo variant={app.logoVariant} size="md" />
              <div className="min-w-0 flex-1 pt-0.5">
                <div className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
                  <span style={{ color: category.accentHex }} className="font-semibold">
                    {category.shortName[language]}
                  </span>
                  {app.name[language] !== app.secondaryName && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-latin truncate">{app.secondaryName}</span>
                    </>
                  )}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mt-0.5 group-hover:text-emerald-700 transition-colors">
                  {app.name[language]}
                </h3>
              </div>
            </div>

            <div className="space-y-1.5">
              <p className="text-sm font-semibold text-slate-800 leading-snug">
                {app.tagline[language]}
              </p>
              <p className="text-sm text-slate-600 leading-[1.7] line-clamp-2">
                {app.description[language]}
              </p>
            </div>
          </div>

          {/* Bottom Clean Metadata + Action (Zero Prices) */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3 text-xs">
            <span className="text-slate-500 font-latin truncate">
              {app.platforms.join(' · ')}
            </span>
            <span className="inline-flex items-center gap-1 font-bold text-emerald-700 whitespace-nowrap shrink-0 group-hover:gap-1.5 transition-all">
              <span>{t.catalog.cardAction}</span>
              <DirectionalArrow className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </article>
    );
  };

  const activeCategoryObj = activeApp
    ? APP_CATEGORIES.find((c) => c.id === activeApp.category)!
    : null;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col overflow-x-clip">
      <Header
        language={language}
        onChangeLanguage={setLanguage}
        onOpenInquiry={() => handleOpenInquiry('')}
        onNavigateSection={scrollToSection}
      />

      <main className="flex-1">
        {/* Split-Screen Editorial Hero */}
        <section id="hero" className="bg-white border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Primary Typography & CTA */}
              <div className="lg:col-span-6 flex flex-col justify-center space-y-6 text-start">
                <p className="text-sm font-semibold text-emerald-700">{t.hero.kicker}</p>
                <h1 className="text-[26px] sm:text-5xl font-extrabold text-slate-900 leading-[1.3] tracking-tight">
                  {language === 'ar' ? (
                    <>
                      <span className="whitespace-nowrap">تطبيقات متعددة اللغات</span>{' '}
                      <span>مصممة بعناية لكل قطاع واحتياج</span>
                    </>
                  ) : (
                    t.hero.title
                  )}
                </h1>
                <p className="text-base text-slate-600 leading-[1.9] max-w-xl">
                  {t.hero.leadPrefix}{' '}
                  <bdi dir="ltr" className="font-latin font-semibold text-slate-900">
                    Enjez digital development
                  </bdi>{' '}
                  {t.hero.leadSuffix}
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => scrollToSection('catalog')}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span>{t.hero.primaryCta}</span>
                    <DirectionalArrow className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOpenInquiry('')}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-slate-700 hover:text-slate-900 hover:bg-slate-100 text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span>{t.hero.secondaryCta}</span>
                  </button>
                </div>
              </div>

              {/* Matching-height Editorial Showcase Visual */}
              <div className="lg:col-span-6">
                <div className="h-full min-h-[280px] sm:min-h-[360px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 relative">
                  {heroVisualApp.primaryImage && !failedImages['hero'] ? (
                    <img
                      src={heroVisualApp.primaryImage}
                      alt={heroVisualApp.primaryImageAlt[language]}
                      referrerPolicy="no-referrer"
                      onError={() => setFailedImages((prev) => ({ ...prev, hero: true }))}
                      className="w-full h-full object-cover lg:h-full"
                    />
                  ) : (
                    <AppScreenMockup app={heroVisualApp} language={language} variant="home" />
                  )}
                </div>
              </div>
            </div>

            {/* Full-width 4-column overview strip below hero split */}
            <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6 text-start">
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tabular-nums">
                  {t.stats.categoriesCount(APP_CATEGORIES.length)}
                </div>
                <div className="text-xs sm:text-sm text-slate-500 mt-1">
                  {t.stats.categoriesDesc}
                </div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tabular-nums">
                  {t.stats.appsCount(SHOWCASE_APPS.length)}
                </div>
                <div className="text-xs sm:text-sm text-slate-500 mt-1">
                  {t.stats.appsDesc}
                </div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-latin">
                  {t.stats.platformsTitle}
                </div>
                <div className="text-xs sm:text-sm text-slate-500 mt-1">
                  {t.stats.platformsDesc}
                </div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  {t.stats.multilangTitle}
                </div>
                <div className="text-xs sm:text-sm text-slate-500 mt-1">
                  {t.stats.multilangDesc}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Categories Overview Directory */}
        <section id="categories" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 text-start">
            <div className="space-y-1.5">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                {t.categoriesSection.title}
              </h2>
              <p className="text-sm sm:text-[15px] text-slate-600">
                {t.categoriesSection.subtitle}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {APP_CATEGORIES.map((category, index) => {
              const count = SHOWCASE_APPS.filter((a) => a.category === category.id).length;
              const isSelected = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => handleSelectCategoryAndScroll(category.id)}
                  className={`text-start p-6 rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col justify-between gap-3 ${
                    isSelected
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-900 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span
                      className={`font-semibold tabular-nums ${
                        isSelected ? 'text-emerald-300' : ''
                      }`}
                      style={isSelected ? undefined : { color: category.accentHex }}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={`tabular-nums ${
                        isSelected ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {t.categoriesSection.appsCountLabel(count)}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-base font-bold">{category.name[language]}</h3>
                    <p
                      className={`text-xs sm:text-sm leading-relaxed ${
                        isSelected ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {category.subtitle[language]}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Main App Catalog with Interactive Filter Bar & Search */}
        <section id="catalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 space-y-10">
          {/* Interactive Filter & Search Controls */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div
              className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5"
              role="tablist"
              aria-label={t.catalog.filterAriaLabel}
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === 'all'}
                onClick={() => setSelectedCategory('all')}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  selectedCategory === 'all'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {t.catalog.allTab(SHOWCASE_APPS.length)}
              </button>
              {APP_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-emerald-700 text-white'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    {category.shortName[language]}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search className="w-4 h-4 text-slate-400 absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.catalog.searchPlaceholder}
                aria-label={t.catalog.searchAriaLabel}
                className="w-full ps-10 pe-9 py-2.5 rounded-lg border border-slate-200 bg-slate-50 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-emerald-600 transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="w-7 h-7 rounded-md inline-flex items-center justify-center text-slate-400 hover:text-slate-700 absolute end-2 top-1/2 -translate-y-1/2 cursor-pointer"
                  aria-label={t.catalog.clearSearch}
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Grouped by Category when showing All and no Search */}
          {selectedCategory === 'all' && !normalizedQuery ? (
            <div className="space-y-16">
              {APP_CATEGORIES.map((category) => {
                const appsInCategory = SHOWCASE_APPS.filter((a) => a.category === category.id);
                return (
                  <div key={category.id} className="space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-slate-200 text-start">
                      <div className="space-y-1">
                        <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                          {category.name[language]}
                        </h3>
                        <p className="text-sm text-slate-600">{category.subtitle[language]}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedCategory(category.id)}
                        className="text-xs sm:text-sm font-semibold text-emerald-700 hover:text-emerald-800 whitespace-nowrap shrink-0 self-start sm:self-end cursor-pointer"
                      >
                        {t.catalog.viewCategoryOnly}
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                      {appsInCategory.map(renderAppCard)}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : filteredApps.length > 0 ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-4 pb-3 border-b border-slate-200">
                <h3 className="text-xl font-bold text-slate-900">
                  {selectedCategory === 'all'
                    ? t.catalog.searchResultsTitle(filteredApps.length)
                    : APP_CATEGORIES.find((c) => c.id === selectedCategory)?.name[language]}
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('all');
                    setSearchQuery('');
                  }}
                  className="text-xs sm:text-sm font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  {t.catalog.showAllCategories}
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                {filteredApps.map(renderAppCard)}
              </div>
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center space-y-3">
              <h3 className="text-lg font-bold text-slate-900">{t.catalog.emptyTitle}</h3>
              <p className="text-sm text-slate-600">{t.catalog.emptySubtitle}</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
                className="mt-2 px-5 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                {t.catalog.emptyAction}
              </button>
            </div>
          )}
        </section>

        {/* Quiet About & Contact Section */}
        <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8">
          <div className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 text-start">
            <div className="space-y-3 max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                {t.about.title}
              </h2>
              <p className="text-sm sm:text-[15px] text-slate-600 leading-[1.85]">
                {t.about.bodyPrefix}{' '}
                <bdi dir="ltr" className="font-latin font-semibold text-slate-900">
                  Enjez digital development
                </bdi>{' '}
                {t.about.bodySuffix}
              </p>
            </div>
            <div className="shrink-0">
              <button
                type="button"
                onClick={() => handleOpenInquiry(t.inquiry.customAppTopic)}
                className="px-7 py-3.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
              >
                {t.about.cta}
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer
        language={language}
        onChangeLanguage={setLanguage}
        onSelectCategory={handleSelectCategoryAndScroll}
        onOpenInquiry={() => handleOpenInquiry('')}
      />

      {/* App Detail & Screenshots Modal */}
      {activeApp && activeCategoryObj && (
        <AppDetailModal
          app={activeApp}
          category={activeCategoryObj}
          language={language}
          onClose={() => setActiveApp(null)}
          onInquire={(name) => handleOpenInquiry(`${t.modal.inquireSubjectPrefix} ${name}`)}
        />
      )}

      {/* Contact / Inquiry Modal */}
      {inquiryOpen && (
        <InquiryModal
          language={language}
          initialSubject={inquirySubject}
          onClose={() => setInquiryOpen(false)}
        />
      )}
    </div>
  );
}
