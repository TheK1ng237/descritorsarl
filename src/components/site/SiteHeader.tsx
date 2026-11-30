'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from 'next-themes';
import { Link, usePathname } from '@/i18n/navigation';

export function SiteHeader() {
  const t = useTranslations('nav');
  const cta = useTranslations('cta');
  const a11y = useTranslations('accessibility');
  const locale = useLocale();
  const pathname = usePathname();
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const isLightTheme = !mounted || resolvedTheme !== 'dark';
  const nextLocale = locale === 'fr' ? 'en' : 'fr';
  const localeLabel = locale === 'fr' ? 'EN' : 'FR';

  useEffect(() => {
    setMounted(true);
  }, []);

  const links = [
    { href: '/', label: t('home') },
    { href: '/about', label: t('about') },
    { href: '/services', label: t('services') },
    { href: '/projects', label: t('projects') },
    { href: '/blog', label: t('blog') },
    { href: '/contact', label: t('contact') },
  ] as const;

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas">
      <div className="shell flex min-h-20 items-center justify-between gap-5">
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <Image
            src="/images/logo-descriptor.png"
            alt={a11y('logoAlt')}
            width={2053}
            height={766}
            priority
            sizes="(max-width: 640px) 140px, 180px"
            className="h-10 w-auto object-contain sm:h-12"
          />
        </Link>

        <nav
          className="hidden items-center gap-6 md:flex"
          aria-label={a11y('mainNavigation')}
        >
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? 'page' : undefined}
              className={`nav-link ${pathname === href ? 'nav-link-active' : ''}`}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            href={pathname}
            locale={nextLocale}
            hrefLang={nextLocale}
            className="rounded-field px-2.5 py-2 font-mono text-xs font-semibold tracking-[0.12em] text-ink transition-colors hover:bg-surface"
            aria-label={a11y('switchLanguage')}
            title={a11y('switchLanguage')}
            onClick={() => setMenuOpen(false)}
          >
            {localeLabel}
          </Link>
          <button
            type="button"
            onClick={() => setTheme(isLightTheme ? 'dark' : 'light')}
            className="rounded-field p-2 text-ink-muted transition-colors hover:bg-surface hover:text-ink"
            aria-label={isLightTheme ? a11y('switchToDark') : a11y('switchToLight')}
            title={isLightTheme ? a11y('switchToDark') : a11y('switchToLight')}
          >
            {isLightTheme ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <Link href="/contact" className="btn btn-primary hidden sm:inline-flex">
            {cta('primary')}
          </Link>
          <button
            type="button"
            className="rounded-field p-2 text-ink md:hidden"
            aria-controls="navigation-mobile"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? a11y('closeMenu') : a11y('openMenu')}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="navigation-mobile"
          className="border-t border-line bg-canvas md:hidden"
          aria-label={a11y('mobileNavigation')}
        >
          <div className="shell flex flex-col gap-1 py-4">
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                aria-current={pathname === href ? 'page' : undefined}
                className="rounded-field px-3 py-2.5 text-sm text-ink hover:bg-surface"
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="btn btn-primary mt-2"
              onClick={() => setMenuOpen(false)}
            >
              {cta('primary')}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
