import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X, Check, MessageSquare } from 'lucide-react';
import { AppCategory, Language, ShowcaseApp } from '../types';
import { UI_TRANSLATIONS } from '../data/i18n';
import { AppLogo } from './AppLogo';
import { AppScreenMockup } from './AppScreenMockup';

interface AppDetailModalProps {
  app: ShowcaseApp;
  category: AppCategory;
  language: Language;
  onClose: () => void;
  onInquire: (appName: string) => void;
}

export const AppDetailModal: React.FC<AppDetailModalProps> = ({
  app,
  category,
  language,
  onClose,
  onInquire,
}) => {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const t = UI_TRANSLATIONS[language].modal;
  const isRtl = language === 'ar';

  useEffect(() => {
    setActiveSlideIndex(0);
  }, [app.id]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        setActiveSlideIndex((prev) =>
          isRtl
            ? (prev + 1) % app.screens.length
            : (prev - 1 + app.screens.length) % app.screens.length
        );
      } else if (event.key === 'ArrowRight') {
        setActiveSlideIndex((prev) =>
          isRtl
            ? (prev - 1 + app.screens.length) % app.screens.length
            : (prev + 1) % app.screens.length
        );
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [app.screens.length, isRtl, onClose]);

  const currentSlide = app.screens[activeSlideIndex];

  const handleNext = () => {
    setActiveSlideIndex((prev) => (prev + 1) % app.screens.length);
  };

  const handlePrev = () => {
    setActiveSlideIndex((prev) => (prev - 1 + app.screens.length) % app.screens.length);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="app-detail-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[88dvh] bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="shrink-0 px-5 sm:px-7 py-4 border-b border-slate-200 flex items-center justify-between gap-4 bg-white">
          <div className="flex items-center gap-3.5 min-w-0">
            <AppLogo variant={app.logoVariant} size="sm" />
            <div className="min-w-0 text-start">
              <h2
                id="app-detail-title"
                className="text-lg sm:text-xl font-bold text-slate-900 truncate"
              >
                {app.name[language]}
              </h2>
              <div className="flex items-center gap-2 text-xs text-slate-500 truncate">
                <span style={{ color: category.accentHex }} className="font-semibold">
                  {category.name[language]}
                </span>
                {app.name[language] !== app.secondaryName && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-latin">{app.secondaryName}</span>
                  </>
                )}
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{app.releaseYear}</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-lg inline-flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
            aria-label={t.closeLabel}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-8 space-y-8">
          {/* Interactive Gallery Viewer */}
          <div className="space-y-4">
            <div className="relative rounded-xl overflow-hidden border border-slate-200 bg-slate-50 aspect-[16/10] sm:aspect-[16/9]">
              {currentSlide.kind === 'photo' &&
              currentSlide.imageUrl &&
              !failedImages[currentSlide.id] ? (
                <img
                  src={currentSlide.imageUrl}
                  alt={app.primaryImageAlt[language]}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [currentSlide.id]: true }))
                  }
                  className="w-full h-full object-cover"
                />
              ) : (
                <AppScreenMockup
                  app={app}
                  language={language}
                  variant={currentSlide.variant || 'home'}
                />
              )}

              {app.screens.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="absolute start-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 hover:bg-white text-slate-800 border border-slate-200 shadow-sm inline-flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
                    aria-label={t.prevSlide}
                  >
                    {isRtl ? (
                      <ChevronRight className="w-5 h-5" />
                    ) : (
                      <ChevronLeft className="w-5 h-5" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="absolute end-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 hover:bg-white text-slate-800 border border-slate-200 shadow-sm inline-flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
                    aria-label={t.nextSlide}
                  >
                    {isRtl ? (
                      <ChevronLeft className="w-5 h-5" />
                    ) : (
                      <ChevronRight className="w-5 h-5" />
                    )}
                  </button>
                </>
              )}
            </div>

            {/* Caption + Slide Counter */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-600">
              <div className="text-start">
                <span className="font-bold text-slate-900">{currentSlide.label[language]}</span>
                <span className="mx-2 text-slate-300" aria-hidden="true">·</span>
                <span>{currentSlide.caption[language]}</span>
              </div>
              <span className="tabular-nums text-slate-500 whitespace-nowrap shrink-0">
                {activeSlideIndex + 1} / {app.screens.length}
              </span>
            </div>

            {/* Screen Selector Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
              {app.screens.map((slide, idx) => {
                const isActive = idx === activeSlideIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveSlideIndex(idx)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
                      isActive
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:text-slate-900 hover:border-slate-300'
                    }`}
                  >
                    {slide.label[language]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* App Description & Key Features Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 border-t border-slate-200 text-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2.5">
                <h3 className="text-base font-bold text-slate-900">{t.overviewTitle}</h3>
                <p className="text-sm sm:text-[15px] text-slate-600 leading-[1.85] max-w-prose">
                  {app.description[language]}
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-base font-bold text-slate-900">{t.featuresTitle}</h3>
                <ul className="space-y-2.5">
                  {app.features[language].map((feature, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                    >
                      <Check
                        className="w-4 h-4 mt-1 shrink-0"
                        style={{ color: app.accentHex }}
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Clean Metadata Summary Column (Zero Prices / Zero Payments) */}
            <div className="lg:col-span-5 space-y-5 lg:border-s lg:border-slate-200 lg:ps-8">
              <div className="space-y-4">
                <div className="pb-4 border-b border-slate-100">
                  <div className="text-xs text-slate-500 mb-1">{t.categoryLabel}</div>
                  <div className="text-sm font-semibold text-slate-900">
                    {category.name[language]}
                  </div>
                </div>

                <div className="pb-4 border-b border-slate-100">
                  <div className="text-xs text-slate-500 mb-1">{t.audienceLabel}</div>
                  <div className="text-sm font-medium text-slate-800">
                    {app.targetAudience[language]}
                  </div>
                </div>

                <div className="pb-4 border-b border-slate-100">
                  <div className="text-xs text-slate-500 mb-1">{t.platformsLabel}</div>
                  <div className="font-latin text-sm font-semibold text-slate-800">
                    {app.platforms.join(' · ')}
                  </div>
                </div>

                <div className="pb-4 border-b border-slate-100">
                  <div className="text-xs text-slate-500 mb-1">{t.languagesLabel}</div>
                  <div className="text-sm font-semibold text-slate-800">
                    {t.languagesValue}
                  </div>
                </div>

                <div className="pb-4 border-b border-slate-100">
                  <div className="text-xs text-slate-500 mb-1">{t.identityLabel}</div>
                  <div className="flex items-center gap-3 mt-2">
                    <AppLogo variant={app.logoVariant} size="sm" />
                    <div>
                      <div className="text-sm font-bold text-slate-900">
                        {app.name[language]}
                      </div>
                      {app.name[language] !== app.secondaryName && (
                        <div className="text-xs text-slate-500 font-latin">
                          {app.secondaryName}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onInquire(app.name[language])}
                className="w-full py-3 px-5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{t.inquireBtn}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
