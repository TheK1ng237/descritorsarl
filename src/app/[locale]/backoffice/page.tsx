'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useLocale } from 'next-intl';
import { apiRequest, apiRequestPage, getApiMessage } from '@/features/api/client';

export default function BackofficeDashboard() {
  const locale = useLocale();
  const fr = locale === 'fr';
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    Promise.all([
      apiRequestPage<unknown[]>('services?page=1&limit=1'),
      apiRequestPage<unknown[]>('references?page=1&limit=1'),
      apiRequestPage<unknown[]>('news?page=1&limit=1'),
      apiRequest<{ total: number }>('contact/stats'),
    ])
      .then(([services, references, news, contacts]) => {
        if (active) {
          setCounts({
            services: services.meta?.total ?? 0,
            references: references.meta?.total ?? 0,
            news: news.meta?.total ?? 0,
            contacts: contacts.total,
          });
        }
      })
      .catch((requestError) => {
        if (active) setError(getApiMessage(requestError, fr ? 'Impossible de charger le tableau de bord.' : 'Unable to load dashboard.'));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, [fr]);

  const cards = [
    { key: 'services', label: fr ? 'Services' : 'Services', href: 'services' },
    { key: 'references', label: fr ? 'Références' : 'References', href: 'references' },
    { key: 'news', label: fr ? 'Articles du blog' : 'Blog articles', href: 'news' },
    { key: 'contacts', label: fr ? 'Messages reçus' : 'Contact messages', href: 'contacts' },
  ];

  return (
    <section>
      <p className="eyebrow">{fr ? 'Vue d’ensemble' : 'Overview'}</p>
      <h1 className="h1 mt-2">{fr ? 'Tableau de bord' : 'Dashboard'}</h1>
      <p className="mt-4 max-w-prose text-sm text-ink-muted">
        {fr ? 'Gérez les contenus publiés et les messages envoyés depuis le site.' : 'Manage published content and messages sent from the website.'}
      </p>
      {error && <p role="alert" className="mt-6 rounded-field bg-red-600/10 p-4 text-sm text-red-700">{error}</p>}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Link key={card.key} href={`/${locale}/backoffice/${card.href}`} className="card card-interactive p-6">
            <p className="text-sm text-ink-muted">{card.label}</p>
            <p className="mt-3 font-display text-4xl">{loading ? '—' : counts[card.key] ?? '—'}</p>
          </Link>
        ))}
      </div>
      <Link
        href={`/${locale}/backoffice/audit-logs`}
        className="card card-interactive mt-6 flex items-center justify-between gap-4 p-6"
      >
        <div>
          <p className="font-semibold">{fr ? 'Journal d’activité' : 'Activity log'}</p>
          <p className="mt-1 text-sm text-ink-muted">
            {fr ? 'Consulter les connexions et les actions récentes.' : 'Review recent sign-ins and administrative actions.'}
          </p>
        </div>
        <span aria-hidden="true" className="text-xl">→</span>
      </Link>
    </section>
  );
}
