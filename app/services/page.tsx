'use client';

import Link from 'next/link';
import { useI18n } from '@/lib/i18n';
import { SERVICE_PAGES, getServicePagePath } from '@/lib/service-pages';

const CARD_SLUGS: Record<string, string | undefined> = {
  repairs: 'tolvuvidgerdir',
  custom: 'sersmidid-bordtolva',
  consulting: 'taekniaadstod-fyrirtaeki',
  installations: 'gagnaflutningur',
  battery: undefined, // no phone-battery page yet; the laptop page didn't match (review #14)
  video: 'vhs-minidv',
};

const CARD_KEYS = ['video', 'repairs', 'custom', 'consulting', 'installations', 'battery'] as const;

export default function ServicesPage() {
  const { t, language } = useI18n();

  return (
    <div className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-warm-50 mb-5">
            {t.services.title}
          </h1>
          <p className="text-xl text-warm-200 max-w-3xl mx-auto">
            {t.services.subtitle}
          </p>
        </div>

        {/* 18.12.2026: remote help first, so a customer on the phone finds it at once */}
        <Link
          href="/hjalp"
          className="mb-12 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-xl border border-primary-500/40 bg-primary-500/10 px-6 py-5 hover:border-primary-400 transition-colors"
        >
          <span className="text-center sm:text-left">
            <span className="block text-xl font-semibold text-warm-50">
              {language === 'en' ? 'Remote help' : 'Fjarhjálp'}
            </span>
            <span className="block text-warm-200">
              {language === 'en'
                ? 'On the phone with me? Click here, download the program and read me two numbers.'
                : 'Ertu í símanum við mig? Smelltu hér, sæktu forritið og lestu fyrir mig tvær tölur.'}
            </span>
          </span>
          <span className="shrink-0 rounded-lg bg-primary-600 px-5 py-3 font-semibold text-white">
            {language === 'en' ? 'Open remote help →' : 'Opna fjarhjálp →'}
          </span>
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {CARD_KEYS.map((key) => {
            const card = t.services.cards[key];
            const slug = CARD_SLUGS[key];
            return (
              <ServiceCard
                key={key}
                title={card.title}
                bullets={[card.bullet1, card.bullet2, card.bullet3]}
                slug={slug}
                readMore={t.services.readMore}
                icon={CARD_ICONS[key]}
              />
            );
          })}
        </div>

        <div className="mb-12">
          <h2 className="text-2xl font-bold text-warm-50 mb-6 text-center">
            {t.services.detailPagesHeading}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SERVICE_PAGES.map((page) => (
              <Link
                key={page.slug}
                href={getServicePagePath(page.slug)}
                className="rounded-lg border border-warm-700/50 bg-warm-800/30 px-5 py-4 text-warm-200 hover:border-primary-500/50 hover:text-primary-400 transition-colors"
              >
                {page.overviewCardTitle}
              </Link>
            ))}
          </div>
        </div>

        <div className="text-center mt-8">
          <p className="text-base text-warm-200 max-w-3xl mx-auto">
            {t.services.footer}
          </p>
        </div>
      </div>
    </div>
  );
}

function ServiceCard({
  title,
  bullets,
  slug,
  readMore,
  icon,
  className,
}: {
  title: string;
  bullets: string[];
  slug?: string;
  readMore: string;
  icon: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`bg-warm-800/50 backdrop-blur-sm rounded-xl border border-warm-700/50 p-8 hover:border-primary-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary-500/10 group ${className ?? ''}`}
    >
      <div className="w-12 h-12 bg-primary-500/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary-500/20 transition-colors">
        {icon}
      </div>
      <h2 className="text-xl sm:text-2xl font-bold text-warm-50 mb-6">{title}</h2>
      <ul className="space-y-3 text-warm-200">
        {bullets.map((bullet) => (
          <li key={bullet} className="flex items-start">
            <span className="text-primary-400 mr-3">•</span>
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
      {slug && (
        <Link
          href={getServicePagePath(slug)}
          className="inline-block mt-6 text-sm font-medium text-primary-400 hover:text-primary-300 transition-colors"
        >
          {readMore} →
        </Link>
      )}
    </div>
  );
}

const CARD_ICONS: Record<(typeof CARD_KEYS)[number], React.ReactNode> = {
  repairs: (
    <svg className="w-6 h-6 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  custom: (
    <svg className="w-6 h-6 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
    </svg>
  ),
  consulting: (
    <svg className="w-6 h-6 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
  ),
  installations: (
    <svg className="w-6 h-6 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
    </svg>
  ),
  battery: (
    <svg className="w-6 h-6 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
    </svg>
  ),
  video: (
    <svg className="w-6 h-6 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4v16a1 1 0 001 1h8a1 1 0 001-1V4m0 0L7 4m8 0l4 4m0 0v12a1 1 0 01-1 1H8a1 1 0 01-1-1V8m0 0l4-4" />
    </svg>
  ),
};
