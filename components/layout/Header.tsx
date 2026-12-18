'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import LanguageSwitcher from '@/components/ui/LanguageSwitcher';

export default function Header() {
  const { t, language } = useI18n();
  const vhsLabel = language === 'en' ? 'VHS to USB' : 'VHS á USB';
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="border-b border-warm-800 bg-warm-900/95 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo/Brand */}
          <Link href="/" className="flex items-center space-x-2">
            {/* 18.11.2026 new logo (vector, outlined text) */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-dark.svg" alt="Tölvuhvíslarinn" width={186} height={44} className="h-11 w-auto" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-7">
            <Link
              href="/services/vhs-minidv"
              className="text-primary-400 hover:text-primary-300 transition-colors font-medium"
            >
              {vhsLabel}
            </Link>
            <Link
              href="/services"
              className="text-warm-200 hover:text-primary-400 transition-colors font-medium"
            >
              {t.nav.services}
            </Link>
            <Link
              href="/pricing"
              className="text-warm-200 hover:text-primary-400 transition-colors font-medium"
            >
              {t.nav.pricing}
            </Link>
            <Link
              href="/about"
              className="text-warm-200 hover:text-primary-400 transition-colors font-medium"
            >
              {t.nav.about}
            </Link>
            <Link
              href="/projects"
              className="text-warm-200 hover:text-primary-400 transition-colors font-medium"
            >
              {t.nav.projects}
            </Link>
            <Link
              href="/news"
              className="text-warm-200 hover:text-primary-400 transition-colors font-medium"
            >
              {t.nav.news}
            </Link>
            <Link
              href="/contact"
              className="text-warm-200 hover:text-primary-400 transition-colors font-medium"
            >
              {t.nav.contact}
            </Link>
          </nav>

          {/* Right side - Language Switcher & Mobile Menu Button */}
          <div className="flex items-center space-x-4">
            {/* 18.12.2026: always visible (also on phones) so a customer on the phone with Daði finds it without typing a URL */}
            <Link
              href="/hjalp"
              className="inline-flex items-center gap-2 rounded-lg bg-primary-600 hover:bg-primary-500 text-white font-semibold px-3 sm:px-4 py-2 transition-colors"
            >
              <svg aria-hidden="true" className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              {language === 'en' ? 'Remote help' : 'Fjarhjálp'}
            </Link>
            <LanguageSwitcher />
            
            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-warm-200 hover:text-primary-400 hover:bg-warm-800 transition-colors"
              aria-label={language === 'en' ? 'Open menu' : 'Opna valmynd'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="lg:hidden py-4 border-t border-warm-800" aria-label={language === 'en' ? 'Main menu' : 'Aðalvalmynd'}>
            <div className="flex flex-col space-y-3">
              <Link
                href="/services/vhs-minidv"
                onClick={() => setMobileMenuOpen(false)}
                className="text-primary-400 hover:text-primary-300 transition-colors font-medium py-2 px-4 rounded-lg hover:bg-warm-800"
              >
                {vhsLabel}
              </Link>
              <Link
                href="/services"
                onClick={() => setMobileMenuOpen(false)}
                className="text-warm-200 hover:text-primary-400 transition-colors font-medium py-2 px-4 rounded-lg hover:bg-warm-800"
              >
                {t.nav.services}
              </Link>
              <Link
                href="/pricing"
                onClick={() => setMobileMenuOpen(false)}
                className="text-warm-200 hover:text-primary-400 transition-colors font-medium py-2 px-4 rounded-lg hover:bg-warm-800"
              >
                {t.nav.pricing}
              </Link>
              <Link
                href="/about"
                onClick={() => setMobileMenuOpen(false)}
                className="text-warm-200 hover:text-primary-400 transition-colors font-medium py-2 px-4 rounded-lg hover:bg-warm-800"
              >
                {t.nav.about}
              </Link>
              <Link
                href="/projects"
                onClick={() => setMobileMenuOpen(false)}
                className="text-warm-200 hover:text-primary-400 transition-colors font-medium py-2 px-4 rounded-lg hover:bg-warm-800"
              >
                {t.nav.projects}
              </Link>
              <Link
                href="/news"
                onClick={() => setMobileMenuOpen(false)}
                className="text-warm-200 hover:text-primary-400 transition-colors font-medium py-2 px-4 rounded-lg hover:bg-warm-800"
              >
                {t.nav.news}
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="text-warm-200 hover:text-primary-400 transition-colors font-medium py-2 px-4 rounded-lg hover:bg-warm-800"
              >
                {t.nav.contact}
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
