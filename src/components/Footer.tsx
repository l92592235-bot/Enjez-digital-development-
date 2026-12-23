import React from 'react';
import { APP_CATEGORIES } from '../data/appsCatalog';
import { LANGUAGE_OPTIONS, UI_TRANSLATIONS } from '../data/i18n';
import { AppCategoryId, Language } from '../types';
import enjezBrandIcon from '../assets/images/enjez_brand_icon_1798002385493.jpg';

interface FooterProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  onSelectCategory: (categoryId: AppCategoryId) => void;
  onOpenInquiry: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  language,
  onChangeLanguage,
  onSelectCategory,
  onOpenInquiry,
}) => {
  const t = UI_TRANSLATIONS[language].footer;

  return (
    <footer className="mt-24 border-t border-slate-200 bg-white text-slate-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 text-start">
          {/* Brand Summary */}
          <div className="md:col-span-4 space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-white border border-slate-200 p-0.5 flex items-center justify-center shrink-0 shadow-xs">
                <img
                  src={enjezBrandIcon}
                  alt="Enjez digital development"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain rounded-[9px]"
                />
              </span>
              <div className="font-latin text-lg font-bold tracking-tight text-slate-900">
                Enjez digital development
              </div>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed max-w-md">{t.summary}</p>
          </div>

          {/* Categories Quick Links */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-sm font-bold text-slate-900">{t.categoriesHeading}</h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {APP_CATEGORIES.map((category) => (
                <li key={category.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(category.id)}
                    className="text-slate-600 hover:text-emerald-700 transition-colors cursor-pointer text-start"
                  >
                    {category.shortName[language]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Language Switcher */}
          <div className="md:col-span-4 grid grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-900">{t.contactHeading}</h3>
              <div className="space-y-2 text-sm">
                <a
                  href="mailto:enjezlg81@gmail.com"
                  className="block font-latin text-slate-700 hover:text-emerald-700 transition-colors"
                  dir="ltr"
                >
                  enjezlg81@gmail.com
                </a>
                <button
                  type="button"
                  onClick={onOpenInquiry}
                  className="text-emerald-700 hover:text-emerald-800 font-semibold transition-colors cursor-pointer text-start"
                >
                  {t.sendInquiry}
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-900">{t.languageHeading}</h3>
              <ul className="space-y-2 text-sm">
                {LANGUAGE_OPTIONS.map((opt) => (
                  <li key={opt.code}>
                    <button
                      type="button"
                      onClick={() => onChangeLanguage(opt.code)}
                      className={`transition-colors cursor-pointer ${
                        opt.code === language
                          ? 'text-emerald-700 font-bold'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {opt.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div>{t.rights(new Date().getFullYear())}</div>
          <div>{t.tagline}</div>
        </div>
      </div>
    </footer>
  );
};
