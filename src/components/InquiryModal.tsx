import React, { useEffect, useMemo, useState } from 'react';
import { Check, CheckCircle2, Copy, Mail, Send, X } from 'lucide-react';
import { APP_CATEGORIES } from '../data/appsCatalog';
import { UI_TRANSLATIONS } from '../data/i18n';
import { Language } from '../types';

interface InquiryModalProps {
  language: Language;
  initialSubject?: string;
  onClose: () => void;
}

interface SavedInquiry {
  ref: string;
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
  createdAt: string;
}

const CONTACT_EMAIL = 'enjezlg81@gmail.com';
const INQUIRIES_STORAGE_KEY = 'enjez_inquiries';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const InquiryModal: React.FC<InquiryModalProps> = ({
  language,
  initialSubject = '',
  onClose,
}) => {
  const t = UI_TRANSLATIONS[language].inquiry;
  const isRtl = language === 'ar';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState(initialSubject || APP_CATEGORIES[0].name[language]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedInquiry, setSubmittedInquiry] = useState<SavedInquiry | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [onClose]);

  const formattedMessageText = useMemo(() => {
    if (!submittedInquiry) return '';
    return [
      `${t.referenceLabel}: ${submittedInquiry.ref}`,
      `${t.nameLabel}: ${submittedInquiry.name}`,
      `${t.emailLabel}: ${submittedInquiry.email}`,
      submittedInquiry.phone ? `${t.phoneLabel}: ${submittedInquiry.phone}` : '',
      `${t.topicLabel}: ${submittedInquiry.topic}`,
      '',
      submittedInquiry.message,
    ]
      .filter(Boolean)
      .join('\n');
  }, [submittedInquiry, t]);

  const mailtoHref = useMemo(() => {
    if (!submittedInquiry) return `mailto:${CONTACT_EMAIL}`;
    const subject = encodeURIComponent(
      `${submittedInquiry.topic} (${submittedInquiry.ref})`
    );
    const body = encodeURIComponent(formattedMessageText);
    return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  }, [formattedMessageText, submittedInquiry]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanPhone = phone.trim();
    const cleanTopic = topic.trim() || APP_CATEGORIES[0].name[language];
    const cleanMessage = message.trim();

    if (!cleanName || !cleanEmail || !cleanMessage) {
      setError(t.errorRequired);
      return;
    }

    if (!EMAIL_REGEX.test(cleanEmail)) {
      setError(t.errorEmail);
      return;
    }

    setError('');
    const record: SavedInquiry = {
      ref: `ENJ-${Date.now().toString(36).toUpperCase().slice(-6)}`,
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      topic: cleanTopic,
      message: cleanMessage,
      createdAt: new Date().toISOString(),
    };

    try {
      const raw = localStorage.getItem(INQUIRIES_STORAGE_KEY);
      const existing: SavedInquiry[] = raw ? JSON.parse(raw) : [];
      localStorage.setItem(
        INQUIRIES_STORAGE_KEY,
        JSON.stringify([record, ...existing].slice(0, 20))
      );
    } catch {
      // Proceed even if storage is unavailable
    }

    setSubmittedInquiry(record);
  };

  const handleCopy = async () => {
    if (!formattedMessageText) return;
    try {
      await navigator.clipboard.writeText(formattedMessageText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for restricted clipboards
      const area = document.createElement('textarea');
      area.value = formattedMessageText;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      area.style.pointerEvents = 'none';
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleReset = () => {
    setSubmittedInquiry(null);
    setMessage('');
    setError('');
    setCopied(false);
  };

  const ltrInputAlignClass = isRtl ? 'text-right' : 'text-left';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/60 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[88dvh] bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col text-start"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Fixed Header */}
        <div className="shrink-0 px-5 sm:px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4 bg-white">
          <div className="min-w-0">
            <h2 id="inquiry-title" className="text-base sm:text-lg font-bold text-slate-900">
              {t.title}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5 leading-snug">{t.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-lg inline-flex items-center justify-center text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer shrink-0"
            aria-label={t.closeLabel}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submittedInquiry ? (
          <>
            {/* Scrollable Confirmation Body */}
            <div className="flex-1 overflow-y-auto overscroll-contain p-5 sm:p-7 space-y-5">
              <div className="text-center space-y-2.5">
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-700 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">{t.successTitle}</h3>
                <p className="text-sm text-slate-600 leading-relaxed max-w-sm mx-auto">
                  {t.successBody(submittedInquiry.name, submittedInquiry.topic)}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2 text-xs text-slate-700">
                <div className="flex items-center justify-between gap-3 pb-2 border-b border-slate-200">
                  <span className="text-slate-500">{t.referenceLabel}</span>
                  <span className="font-mono font-bold text-slate-900 tabular-nums">
                    {submittedInquiry.ref}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-slate-500 shrink-0">{t.nameLabel}</span>
                  <span className="font-semibold text-slate-900 truncate">
                    {submittedInquiry.name}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-slate-500 shrink-0">{t.emailLabel}</span>
                  <span className="font-latin text-slate-800 truncate" dir="ltr">
                    {submittedInquiry.email}
                  </span>
                </div>
                {submittedInquiry.phone && (
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-slate-500 shrink-0">{t.phoneLabel}</span>
                    <span className="font-latin text-slate-800 tabular-nums" dir="ltr">
                      {submittedInquiry.phone}
                    </span>
                  </div>
                )}
                <div className="pt-2 border-t border-slate-200">
                  <div className="text-slate-500 mb-1">{t.topicLabel}</div>
                  <div className="font-semibold text-slate-900">{submittedInquiry.topic}</div>
                </div>
                <div className="pt-1">
                  <div className="text-slate-500 mb-1">{t.messageLabel}</div>
                  <p className="text-slate-700 whitespace-pre-line leading-relaxed">
                    {submittedInquiry.message}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={mailtoHref}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  <span>{t.openEmailClient}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-emerald-700 shrink-0" />
                  ) : (
                    <Copy className="w-4 h-4 text-slate-500 shrink-0" />
                  )}
                  <span>{copied ? t.copiedMessage : t.copyMessage}</span>
                </button>
              </div>
            </div>

            {/* Fixed Footer */}
            <div className="shrink-0 px-5 sm:px-6 py-3.5 border-t border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleReset}
                className="text-xs sm:text-sm font-semibold text-slate-600 hover:text-slate-900 cursor-pointer whitespace-nowrap"
              >
                {t.sendAnother}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                {t.backToSite}
              </button>
            </div>
          </>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col flex-1 min-h-0" noValidate>
            {/* Scrollable Fields */}
            <div className="flex-1 overflow-y-auto overscroll-contain p-5 sm:p-6 space-y-4">
              {error && (
                <div
                  role="alert"
                  className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium"
                >
                  {error}
                </div>
              )}

              <div className="space-y-1.5">
                <label htmlFor="inq-name" className="block text-xs font-semibold text-slate-700">
                  {t.nameLabel}
                </label>
                <input
                  id="inq-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.namePlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="inq-email" className="block text-xs font-semibold text-slate-700">
                    {t.emailLabel}
                  </label>
                  <input
                    id="inq-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    dir="ltr"
                    className={`w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-600 ${ltrInputAlignClass}`}
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="inq-phone" className="block text-xs font-semibold text-slate-700">
                    {t.phoneLabel}
                  </label>
                  <input
                    id="inq-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+966 5X XXX XXXX"
                    dir="ltr"
                    className={`w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-600 ${ltrInputAlignClass}`}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="inq-topic" className="block text-xs font-semibold text-slate-700">
                  {t.topicLabel}
                </label>
                <input
                  id="inq-topic"
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="inq-message" className="block text-xs font-semibold text-slate-700">
                  {t.messageLabel}
                </label>
                <textarea
                  id="inq-message"
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.messagePlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-600 resize-none"
                />
              </div>

              <div className="pt-1 text-xs text-slate-500 flex flex-wrap items-center gap-1.5">
                <span>{t.directEmailLabel}</span>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-latin font-semibold text-emerald-700 hover:underline"
                  dir="ltr"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
            </div>

            {/* Fixed Footer with Always-Visible Submit & Cancel */}
            <div className="shrink-0 px-5 sm:px-6 py-3.5 border-t border-slate-200 bg-slate-50 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-200/60 transition-colors cursor-pointer whitespace-nowrap"
              >
                {t.cancel}
              </button>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <Send className="w-4 h-4 shrink-0" />
                <span>{t.submit}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
