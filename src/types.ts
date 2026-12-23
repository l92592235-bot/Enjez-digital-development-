export type Language = 'ar' | 'en' | 'fr';

export type LocalizedString = Record<Language, string>;
export type LocalizedStringArray = Record<Language, string[]>;

export type AppCategoryId =
  | 'games'
  | 'restaurants'
  | 'accounting'
  | 'services'
  | 'health'
  | 'education';

export interface AppCategory {
  id: AppCategoryId;
  name: LocalizedString;
  shortName: LocalizedString;
  subtitle: LocalizedString;
  accentHex: string;
  surfaceTint: string;
}

export interface AppScreenSlide {
  id: string;
  label: LocalizedString;
  caption: LocalizedString;
  kind: 'photo' | 'ui_screen';
  imageUrl?: string;
  variant?: 'home' | 'secondary' | 'detail';
}

export interface ShowcaseApp {
  id: string;
  slug: string;
  name: LocalizedString;
  secondaryName: string;
  category: AppCategoryId;
  tagline: LocalizedString;
  description: LocalizedString;
  features: LocalizedStringArray;
  platforms: ('iOS' | 'Android' | 'Web' | 'iPadOS')[];
  targetAudience: LocalizedString;
  releaseYear: string;
  accentHex: string;
  surfaceClass: string;
  logoVariant:
    | 'sahara-rally'
    | 'qafiya-quest'
    | 'sofra-pos'
    | 'buna-cafe'
    | 'mizan-erp'
    | 'rawd-hr'
    | 'maher-home'
    | 'wasel-pro'
    | 'shifa-care'
    | 'nabd-fit'
    | 'madrasa-one'
    | 'taleb-study';
  primaryImage?: string;
  primaryImageAlt: LocalizedString;
  screens: AppScreenSlide[];
}
