'use client';

import { useCallback, useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
import { apiRequestPage, getApiMessage } from '@/features/api/client';
import type { AuditLog } from '@/features/api/types';

const resourceNames = {
  fr: { auth: 'Authentification', service: 'Service', reference: 'Référence', news: 'Actualité', contact: 'Message' },
  en: { auth: 'Authentication', service: 'Service', reference: 'Reference', news: 'News', contact: 'Contact message' },
};

const actionNames = {
  fr: { login: 'Connexion', login_failed: 'Échec de connexion', logout: 'Déconnexion', read: 'Consultation', create: 'Création', update: 'Modification', delete: 'Suppression' },
  en: { login: 'Sign in', login_failed: 'Failed sign-in', logout: 'Sign out', read: 'Viewed', create: 'Created', update: 'Updated', delete: 'Deleted' },
};

export function AuditLogViewer() {
  const locale = useLocale() === 'en' ? 'en' : 'fr';
  const fr = locale === 'fr';
  const [events, setEvents] = useState<AuditLog[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const result = await apiRequestPage<AuditLog[]>(`audit-logs?page=${page}&limit=8`);
      setEvents(result.data);
      setTotalPages(Math.max(1, result.meta?.totalPages ?? 1));
    } catch (requestError) {
      setError(getApiMessage(requestError, fr ? 'Impossible de charger le journal.' : 'Unable to load the activity log.'));
    } finally {
      setLoading(false);
    }
  }, [fr, page]);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <section>
      <div className="mb-8">
        <p className="eyebrow">{fr ? 'Administration' : 'Administration'}</p>
        <h1 className="h1 mt-2">{fr ? 'Journal d’activité' : 'Activity log'}</h1>
        <p className="mt-3 text-sm text-ink-muted">
          {fr
            ? 'Connexions et modifications récentes. Aucun contenu de message ni mot de passe n’est enregistré.'
            : 'Recent sign-ins and changes. Message contents and passwords are never recorded.'}
        </p>
      </div>

      {error && (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-field bg-red-600/10 p-4 text-sm text-red-700">
          <p role="alert">{error}</p>
          <button type="button" className="btn btn-outline" onClick={() => void load()}>
            {fr ? 'Réessayer' : 'Retry'}
          </button>
        </div>
      )}

      {loading ? (
        <p className="py-8 text-sm text-ink-muted">{fr ? 'Chargement…' : 'Loading…'}</p>
      ) : events.length === 0 ? (
        <p className="card p-6 text-sm text-ink-muted">{fr ? 'Aucune activité enregistrée.' : 'No activity recorded yet.'}</p>
      ) : (
        <>
        <div className="overflow-x-auto rounded-card border border-line bg-canvas">
          <table className="w-full min-w-[42rem] text-left text-sm">
            <thead className="border-b border-line bg-surface text-ink-muted">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">{fr ? 'Date' : 'Date'}</th>
                <th scope="col" className="px-4 py-3 font-medium">{fr ? 'Utilisateur' : 'User'}</th>
                <th scope="col" className="px-4 py-3 font-medium">{fr ? 'Action' : 'Action'}</th>
                <th scope="col" className="px-4 py-3 font-medium">{fr ? 'Élément' : 'Resource'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {events.map((event) => (
                <tr key={event.id}>
                  <td className="whitespace-nowrap px-4 py-3">
                    {new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(event.createdAt))}
                  </td>
                  <td className="px-4 py-3">
                    <span className="block">
                      {event.actorName || (
                        event.resource === 'auth'
                          ? (fr ? 'Tentative inconnue' : 'Unknown visitor')
                          : (fr ? 'Visiteur public' : 'Public visitor')
                      )}
                    </span>
                    {event.actorEmail && <span className="text-xs text-ink-muted">{event.actorEmail}</span>}
                  </td>
                  <td className="px-4 py-3">{actionNames[locale][event.action as keyof typeof actionNames.fr] || event.action}</td>
                  <td className="px-4 py-3">
                    {resourceNames[locale][event.resource as keyof typeof resourceNames.fr] || event.resource}
                    {event.resourceId && <span className="ml-2 text-xs text-ink-muted">{event.resourceId}</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {totalPages > 1 && (
          <nav className="mt-5 flex flex-wrap items-center justify-between gap-3" aria-label={fr ? 'Pages du journal' : 'Activity log pages'}>
            <p className="text-sm text-ink-muted">
              {fr ? `Page ${page} sur ${totalPages}` : `Page ${page} of ${totalPages}`}
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                className="btn btn-outline"
                disabled={page === 1 || loading}
                onClick={() => setPage((current) => Math.max(1, current - 1))}
              >
                {fr ? 'Précédent' : 'Previous'}
              </button>
              <button
                type="button"
                className="btn btn-outline"
                disabled={page >= totalPages || loading}
                onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
              >
                {fr ? 'Suivant' : 'Next'}
              </button>
            </div>
          </nav>
        )}
        </>
      )}
    </section>
  );
}
