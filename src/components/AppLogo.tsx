import React from 'react';
import { ShowcaseApp } from '../types';

interface AppLogoProps {
  variant: ShowcaseApp['logoVariant'];
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeClasses: Record<NonNullable<AppLogoProps['size']>, string> = {
  sm: 'w-11 h-11 rounded-[12px]',
  md: 'w-14 h-14 rounded-[15px]',
  lg: 'w-16 h-16 rounded-[18px]',
};

export const AppLogo: React.FC<AppLogoProps> = ({ variant, size = 'md', className = '' }) => {
  const baseClass = `shrink-0 overflow-hidden shadow-sm ring-1 ring-black/5 ${sizeClasses[size]} ${className}`;

  switch (variant) {
    case 'sahara-rally':
      return (
        <div className={baseClass} aria-hidden="true">
          <svg viewBox="0 0 64 64" className="w-full h-full">
            <rect width="64" height="64" fill="#EA580C" />
            <path d="M0 44 C16 32, 32 48, 64 28 L64 64 L0 64 Z" fill="#9A3412" />
            <path d="M0 50 C20 38, 42 52, 64 38 L64 64 L0 64 Z" fill="#431407" />
            <circle cx="46" cy="18" r="7" fill="#FDE68A" />
            <path d="M16 42 L29 27 L38 35 L31 43 Z" fill="#FFF7ED" />
            <circle cx="22" cy="43" r="4" fill="#FED7AA" />
            <circle cx="34" cy="41" r="4" fill="#FED7AA" />
          </svg>
        </div>
      );

    case 'qafiya-quest':
      return (
        <div className={baseClass} aria-hidden="true">
          <svg viewBox="0 0 64 64" className="w-full h-full">
            <rect width="64" height="64" fill="#9A3412" />
            <rect x="13" y="13" width="38" height="38" rx="9" fill="#FFF7ED" />
            <path d="M23 39 L32 19 L41 39 M26 33 H38" stroke="#9A3412" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <circle cx="32" cy="44" r="2.6" fill="#EA580C" />
          </svg>
        </div>
      );

    case 'sofra-pos':
      return (
        <div className={baseClass} aria-hidden="true">
          <svg viewBox="0 0 64 64" className="w-full h-full">
            <rect width="64" height="64" fill="#78350F" />
            <path d="M16 39 C16 26, 48 26, 48 39 Z" fill="#FEF3C7" />
            <rect x="12" y="40" width="40" height="4.5" rx="2.25" fill="#F59E0B" />
            <circle cx="32" cy="24" r="3.2" fill="#FCD34D" />
            <path d="M24 19 Q26 14 24 11 M32 17 Q34 12 32 9 M40 19 Q42 14 40 11" stroke="#FDE68A" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.85" />
          </svg>
        </div>
      );

    case 'buna-cafe':
      return (
        <div className={baseClass} aria-hidden="true">
          <svg viewBox="0 0 64 64" className="w-full h-full">
            <rect width="64" height="64" fill="#451A03" />
            <ellipse cx="32" cy="33" rx="16" ry="20" transform="rotate(-18 32 33)" fill="#D97706" />
            <path d="M26 15 C36 27, 27 38, 38 50" stroke="#451A03" strokeWidth="4" strokeLinecap="round" fill="none" />
            <circle cx="48" cy="16" r="4" fill="#FEF3C7" opacity="0.9" />
          </svg>
        </div>
      );

    case 'mizan-erp':
      return (
        <div className={baseClass} aria-hidden="true">
          <svg viewBox="0 0 64 64" className="w-full h-full">
            <rect width="64" height="64" fill="#064E3B" />
            <rect x="14" y="34" width="8" height="16" rx="2.5" fill="#6EE7B7" />
            <rect x="28" y="24" width="8" height="26" rx="2.5" fill="#34D399" />
            <rect x="42" y="15" width="8" height="35" rx="2.5" fill="#ECFDF5" />
            <path d="M14 28 L28 19 L42 13" stroke="#A7F3D0" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.6" />
          </svg>
        </div>
      );

    case 'rawd-hr':
      return (
        <div className={baseClass} aria-hidden="true">
          <svg viewBox="0 0 64 64" className="w-full h-full">
            <rect width="64" height="64" fill="#047857" />
            <circle cx="24" cy="24" r="7" fill="#ECFDF5" />
            <circle cx="41" cy="26" r="5.5" fill="#A7F3D0" />
            <path d="M12 46 C12 37, 36 37, 36 46 Z" fill="#ECFDF5" />
            <path d="M33 46 C33 39, 52 39, 52 46 Z" fill="#A7F3D0" />
          </svg>
        </div>
      );

    case 'maher-home':
      return (
        <div className={baseClass} aria-hidden="true">
          <svg viewBox="0 0 64 64" className="w-full h-full">
            <rect width="64" height="64" fill="#0F766E" />
            <path d="M13 32 L32 16 L51 32" stroke="#F0FDFA" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M20 30 V47 H44 V30" fill="#CCFBF1" />
            <rect x="28" y="36" width="8" height="11" rx="2" fill="#0F766E" />
            <circle cx="32" cy="27" r="2.5" fill="#0F766E" />
          </svg>
        </div>
      );

    case 'wasel-pro':
      return (
        <div className={baseClass} aria-hidden="true">
          <svg viewBox="0 0 64 64" className="w-full h-full">
            <rect width="64" height="64" fill="#134E4A" />
            <path d="M15 44 C26 44, 24 20, 42 20" stroke="#5EEAD4" strokeWidth="4.5" strokeLinecap="round" fill="none" />
            <circle cx="15" cy="44" r="4.5" fill="#F0FDFA" />
            <path d="M42 12 C48 12, 51 17, 51 21 C51 27, 42 35, 42 35 C42 35, 33 27, 33 21 C33 17, 36 12, 42 12 Z" fill="#F0FDFA" />
            <circle cx="42" cy="21" r="3" fill="#0F766E" />
          </svg>
        </div>
      );

    case 'shifa-care':
      return (
        <div className={baseClass} aria-hidden="true">
          <svg viewBox="0 0 64 64" className="w-full h-full">
            <rect width="64" height="64" fill="#0369A1" />
            <path d="M32 49 C32 49, 14 37, 14 25 C14 19, 19 15, 24.5 15 C28 15, 30.8 17, 32 19.5 C33.2 17, 36 15, 39.5 15 C45 15, 50 19, 50 25 C50 37, 32 49, 32 49 Z" fill="#E0F2FE" />
            <path d="M18 31 H25 L28 24 L34 38 L37 31 H46" stroke="#0369A1" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </svg>
        </div>
      );

    case 'nabd-fit':
      return (
        <div className={baseClass} aria-hidden="true">
          <svg viewBox="0 0 64 64" className="w-full h-full">
            <rect width="64" height="64" fill="#0C4A6E" />
            <circle cx="32" cy="32" r="19" stroke="#38BDF8" strokeWidth="4.5" strokeOpacity="0.35" fill="none" />
            <path d="M32 13 A19 19 0 1 1 15 41" stroke="#38BDF8" strokeWidth="5" strokeLinecap="round" fill="none" />
            <circle cx="32" cy="32" r="10.5" stroke="#BAE6FD" strokeWidth="4.5" strokeOpacity="0.35" fill="none" />
            <path d="M32 21.5 A10.5 10.5 0 1 1 22 36" stroke="#E0F2FE" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          </svg>
        </div>
      );

    case 'madrasa-one':
      return (
        <div className={baseClass} aria-hidden="true">
          <svg viewBox="0 0 64 64" className="w-full h-full">
            <rect width="64" height="64" fill="#3730A3" />
            <path d="M32 16 L52 26 L32 36 L12 26 Z" fill="#EEF2FF" />
            <path d="M20 31 V42 C20 45, 44 45, 44 42 V31 L32 37 Z" fill="#A5B4FC" />
            <rect x="49" y="27" width="3" height="14" rx="1.5" fill="#C7D2FE" />
            <circle cx="50.5" cy="43" r="2.5" fill="#EEF2FF" />
          </svg>
        </div>
      );

    case 'taleb-study':
      return (
        <div className={baseClass} aria-hidden="true">
          <svg viewBox="0 0 64 64" className="w-full h-full">
            <rect width="64" height="64" fill="#4338CA" />
            <path d="M16 18 C22 18, 28 20, 32 23 C36 20, 42 18, 48 18 V44 C42 44, 36 46, 32 49 C28 46, 22 44, 16 44 Z" fill="#EEF2FF" />
            <line x1="32" y1="23" x2="32" y2="49" stroke="#4338CA" strokeWidth="2.5" />
            <line x1="21" y1="28" x2="28" y2="29" stroke="#818CF8" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="21" y1="35" x2="28" y2="36" stroke="#818CF8" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="36" y1="29" x2="43" y2="28" stroke="#818CF8" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="36" y1="36" x2="43" y2="35" stroke="#818CF8" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </div>
      );
  }
};
