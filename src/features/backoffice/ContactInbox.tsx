'use client';

import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
import { apiRequest, extractList, getApiMessage } from '@/features/api/client';
import type { ApiPage, ContactMessage } from '@/features/api/types';

export function ContactInbox() {
  const locale = useLocale();
  const fr = locale === 'fr';
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [stats, setStats] = useState<{ total: number; byLocale?: Record<string, number> } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [list, count] = await Promise.all([
        apiRequest<ContactMessage[] | ApiPage<ContactMessage>>('contact?page=1&limit=100'),
        apiRequest<{ total: number; byLocale?: Record<string, number> }>('contact/stats'),
      ]);
      setMessages(extractList(list));
      setStats(count);
    } catch (requestError) {
      setError(getApiMessage(requestError, fr ? 'Impossible de charger les messages.' : 'Unable to load messages.'));
    } finally {
      setLoading(false);
    }
  }, [fr]);

  useEffect(() => {
    void load();
  }, [load]);

  const remove = async (message: ContactMessage) => {
    if (!window.confirm(fr ? 'Supprimer ce message ?' : 'Delete this message?')) return;
    setError('');
    setSuccess('');
    try {
      await apiRequest(`contact/${encodeURIComponent(message.id)}`, { method: 'DELETE' });
      await load();
      setSuccess(fr ? 'Message supprimé.' : 'Message deleted.');
    } catch (requestError) {
      setError(getApiMessage(requestError, fr ? 'Suppression impossible.' : 'Unable to delete message.'));
    }
  };

  return (
    <section>
      <div className="mb-8">
        <p className="eyebrow">{fr ? 'Boîte de réception' : 'Inbox'}</p>
        <h1 className="h1 mt-2">{fr ? 'Messages de contact' : 'Contact messages'}</h1>
        {stats && (
          <p className="mt-3 text-sm text-ink-muted">
            {fr ? 'Messages reçus' : 'Messages received'}: {stats.total}
          </p>
        )}
      </div>
      {error && (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-field bg-red-600/10 p-4 text-sm text-red-700">
          <p role="alert">{error}</p>
          <button type="button" className="btn btn-outline" onClick={() => void load()}>
            {fr ? 'Réessayer' : 'Retry'}
          </button>
        </div>
      )}
      {success && <p role="status" className="mb-5 rounded-field bg-primary/10 p-4 text-sm text-primary">{success}</p>}
      {loading ? (
        <p className="py-8 text-sm text-ink-muted">{fr ? 'Chargement…' : 'Loading…'}</p>
      ) : messages.length === 0 ? (
        <p className="card p-6 text-sm text-ink-muted">{fr ? 'Aucun message reçu.' : 'No messages received.'}</p>
      ) : (
        <div className="space-y-3">
          {messages.map((message) => (
            <article key={message.id} className="card flex flex-wrap items-center justify-between gap-4 p-5">
              <Link href={`/${locale}/backoffice/contacts/${encodeURIComponent(message.id)}`} className="min-w-0 flex-1">
                <h2 className="truncate font-semibold">{message.subject}</h2>
                <p className="mt-1 text-sm text-ink-muted">{message.name} · {message.email}</p>
                <p className="mt-1 text-xs text-ink-muted">
                  {new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(message.createdAt))}
                </p>
              </Link>
              <button type="button" className="btn btn-outline" onClick={() => void remove(message)}>
                {fr ? 'Supprimer' : 'Delete'}
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export function ContactDetail({ id }: { id: string }) {
  const locale = useLocale();
  const fr = locale === 'fr';
  const [message, setMessage] = useState<ContactMessage | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setMessage(await apiRequest<ContactMessage>(`contact/${encodeURIComponent(id)}`));
    } catch (requestError) {
      setError(getApiMessage(requestError, fr ? 'Impossible de charger le message.' : 'Unable to load message.'));
    } finally {
      setLoading(false);
    }
  }, [fr, id]);

  useEffect(() => {
    void load();
  }, [load]);

  const remove = async () => {
    if (!message || !window.confirm(fr ? 'Supprimer ce message ?' : 'Delete this message?')) return;
    try {
      await apiRequest(`contact/${encodeURIComponent(message.id)}`, { method: 'DELETE' });
      window.location.assign(`/${locale}/backoffice/contacts`);
    } catch (requestError) {
      setError(getApiMessage(requestError, fr ? 'Suppression impossible.' : 'Unable to delete message.'));
    }
  };

  if (loading) return <p className="py-8 text-sm text-ink-muted">{fr ? 'Chargement…' : 'Loading…'}</p>;
  if (error || !message) {
    return (
      <div>
        <p role="alert" className="mb-4 text-sm text-red-700">{error || (fr ? 'Message introuvable.' : 'Message not found.')}</p>
        <Link href={`/${locale}/backoffice/contacts`} className="link-underline">
          {fr ? 'Retour aux messages' : 'Back to messages'}
        </Link>
      </div>
    );
  }

  return (
    <article className="card max-w-3xl p-6 md:p-8">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="eyebrow">{fr ? 'Message reçu' : 'Received message'}</p>
          <h1 className="h1 mt-2">{message.subject}</h1>
        </div>
        <button type="button" className="btn btn-outline" onClick={() => void remove()}>
          {fr ? 'Supprimer' : 'Delete'}
        </button>
      </div>
      <dl className="mb-8 grid gap-3 border-b border-line pb-6 text-sm sm:grid-cols-2">
        <div><dt className="field-label">{fr ? 'Nom' : 'Name'}</dt><dd>{message.name}</dd></div>
        <div><dt className="field-label">Email</dt><dd><a className="link-underline" href={`mailto:${message.email}`}>{message.email}</a></dd></div>
        {message.company && <div><dt className="field-label">{fr ? 'Entreprise' : 'Company'}</dt><dd>{message.company}</dd></div>}
        <div><dt className="field-label">Date</dt><dd>{new Intl.DateTimeFormat(locale, { dateStyle: 'full', timeStyle: 'short' }).format(new Date(message.createdAt))}</dd></div>
      </dl>
      <p className="whitespace-pre-line leading-relaxed">{message.message}</p>
      <Link href={`/${locale}/backoffice/contacts`} className="link-underline mt-8">
        {fr ? 'Retour aux messages' : 'Back to messages'}
      </Link>
    </article>
  );
}
