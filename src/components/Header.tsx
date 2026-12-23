import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Language } from '../types';
import { UI_TRANSLATIONS } from '../data/i18n';
import { LanguageSwitcher } from './LanguageSwitcher';
import enjezBrandIcon from '../assets/images/enjez_brand_icon_1798002385493.jpg';

interface HeaderProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  onOpenInquiry: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  language,
  onChangeLanguage,
  onOpenInquiry,
  onNavigateSection,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = UI_TRANSLATIONS[language];

  const navLinks = [
    { id: 'hero', label: t.nav.home },
    { id: 'categories', label: t.nav.categories },
    { id: 'catalog', label: t.nav.apps },
    { id: 'about', label: t.nav.about },
  ];

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigateSection(id);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-8">
        {/* Zone 1: Brand icon + single-line wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('hero')}
          className="inline-flex items-center gap-1.5 sm:gap-2.5 font-latin text-[12px] sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:text-emerald-700 transition-colors cursor-pointer"
        >
          <span className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg bg-white border border-slate-200/80 p-0.5 flex items-center justify-center shrink-0 shadow-[0_1px_2px_rgba(15,23,42,0.06)]">
            <img
              src={enjezBrandIcon}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain rounded-[6px]"
            />
          </span>
          <span>Enjez digital development</span>
        </button>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          aria-label={t.nav.mainNavLabel}
          className="hidden lg:flex items-center gap-6 xl:gap-7 text-sm font-medium text-slate-600"
        >
          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleLinkClick(link.id)}
              className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-emerald-600 hover:text-slate-900 transition-colors cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Language switcher + 1 primary action */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <LanguageSwitcher
            language={language}
            onChange={onChangeLanguage}
            ariaLabel={t.nav.languageLabel}
          />

          <button
            type="button"
            onClick={onOpenInquiry}
            className="hidden sm:inline-flex items-center justify-center px-4 sm:px-5 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
          >
            {t.nav.contact}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleLinkClick(link.id)}
              className="w-full text-start px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer"
            >
              {link.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenInquiry();
            }}
            className="w-full mt-2 px-4 py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            {t.nav.contact}
          </button>
        </div>
      )}
    </header>
  );
};
