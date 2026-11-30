'use client';

import Link from 'next/link';
import { useLocale } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { useState, type ReactNode } from 'react';
import { apiRequest } from '@/features/api/client';
import { AuthGate } from './AuthGate';

const translations = {
  fr: {
    title: 'Espace administration',
    dashboard: 'Tableau de bord',
    services: 'Services',
    references: 'Références',
    news: 'Blog',
    contacts: 'Messages',
    activity: 'Journal d’activité',
    logout: 'Déconnexion',
    switchLanguage: 'EN',
    logoutError: 'Impossible de se déconnecter. Réessayez.',
  },
  en: {
    title: 'Backoffice',
    dashboard: 'Dashboard',
    services: 'Services',
    references: 'References',
    news: 'Blog',
    contacts: 'Messages',
    activity: 'Activity log',
    logout: 'Log out',
    switchLanguage: 'FR',
    logoutError: 'Unable to log out. Please try again.',
  },
};

export function BackofficeLayout({ children }: { children: ReactNode }) {
  const locale = useLocale() as 'fr' | 'en';
  const pathname = usePathname();
  const router = useRouter();
  const [logoutError, setLogoutError] = useState('');
  const copy = translations[locale] || translations.fr;
  const isLoginPage = pathname?.endsWith('/backoffice/login');

  if (isLoginPage) return <>{children}</>;

  const base = `/${locale}/backoffice`;
  const links = [
    { href: base, label: copy.dashboard },
    { href: `${base}/services`, label: copy.services },
    { href: `${base}/references`, label: copy.references },
    { href: `${base}/news`, label: copy.news },
    { href: `${base}/contacts`, label: copy.contacts },
    { href: `${base}/audit-logs`, label: copy.activity },
  ];

  const logout = async () => {
    setLogoutError('');
    try {
      await apiRequest('auth/logout', { method: 'POST' });
      router.replace(`${base}/login`);
      router.refresh();
    } catch {
      setLogoutError(copy.logoutError);
    }
  };

  return (
    <AuthGate>
      <div className="min-h-screen bg-surface">
        <header className="border-b border-line bg-canvas">
          <div className="shell flex min-h-16 flex-wrap items-center justify-between gap-4 py-3">
            <Link href={base} className="font-display text-xl">{copy.title}</Link>
            <div className="flex items-center gap-3">
              <Link
                href={pathname?.replace(`/${locale}/`, `/${locale === 'fr' ? 'en' : 'fr'}/`) || base}
                className="font-mono text-xs font-semibold"
              >
                {copy.switchLanguage}
              </Link>
              <button type="button" onClick={() => void logout()} className="btn btn-outline">
                {copy.logout}
              </button>
            </div>
          </div>
          <nav className="shell flex flex-wrap gap-2 pb-3" aria-label={copy.title}>
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                aria-current={pathname === href ? 'page' : undefined}
                className={`rounded-field px-3 py-2 text-sm ${
                  pathname === href ? 'bg-primary text-white' : 'text-ink-muted hover:bg-surface'
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>
          {logoutError && <p role="alert" className="shell pb-3 text-sm text-red-600">{logoutError}</p>}
        </header>
        <main className="shell py-10">{children}</main>
      </div>
    </AuthGate>
  );
}
