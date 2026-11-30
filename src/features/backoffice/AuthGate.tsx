'use client';

import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { useLocale } from 'next-intl';
import { usePathname } from 'next/navigation';
import { ApiError, apiRequest } from '@/features/api/client';
import type { User } from '@/features/api/types';

export function AuthGate({ children }: { children: ReactNode }) {
  const locale = useLocale();
  const isFrench = locale === 'fr';
  const pathname = usePathname();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const verify = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      await apiRequest<{ user: User } | User>('auth/me');
      setLoading(false);
    } catch (requestError) {
      if (requestError instanceof ApiError && requestError.status === 401) {
        const next = encodeURIComponent(pathname || `/${locale}/backoffice`);
        window.location.replace(`/${locale}/backoffice/login?next=${next}`);
        return;
      }
      setError(
        isFrench
          ? 'Impossible de vérifier la session. Vérifiez la connexion à l’API et réessayez.'
          : 'Could not verify your session. Check the API connection and try again.',
      );
      setLoading(false);
    }
  }, [isFrench, locale, pathname]);

  useEffect(() => {
    void verify();
  }, [verify]);

  if (loading) {
    return <p className="p-8 text-sm text-ink-muted">{isFrench ? 'Vérification de la session…' : 'Checking your session…'}</p>;
  }

  if (error) {
    return (
      <div className="p-8">
        <p role="alert" className="mb-4 text-sm text-red-600">{error}</p>
        <button type="button" className="btn btn-outline" onClick={() => void verify()}>
          {isFrench ? 'Réessayer' : 'Retry'}
        </button>
      </div>
    );
  }

  return children;
}
