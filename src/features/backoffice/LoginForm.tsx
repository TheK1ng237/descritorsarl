'use client';

import { useState, type FormEvent } from 'react';
import { useLocale } from 'next-intl';
import { apiRequest, getApiMessage } from '@/features/api/client';

export function LoginForm() {
  const locale = useLocale();
  const isFrench = locale === 'fr';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    try {
      await apiRequest('auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      const returnTo = new URLSearchParams(window.location.search).get('next');
      const safeReturnTo =
        returnTo && returnTo.startsWith(`/${locale}/backoffice`)
          ? returnTo
          : `/${locale}/backoffice`;
      window.location.replace(safeReturnTo);
    } catch (loginError) {
      setError(getApiMessage(loginError, isFrench ? 'Connexion impossible.' : 'Unable to log in.'));
      setLoading(false);
    }
  };

  return (
    <main className="shell flex min-h-screen items-center justify-center py-12">
      <form onSubmit={submit} className="card w-full max-w-md space-y-6 p-8">
        <div>
          <p className="eyebrow">{isFrench ? 'Administration' : 'Administration'}</p>
          <h1 className="h1 mt-2">{isFrench ? 'Connexion' : 'Sign in'}</h1>
          <p className="mt-3 text-sm text-ink-muted">
            {isFrench ? 'Connectez-vous pour gérer le contenu et les messages.' : 'Sign in to manage content and messages.'}
          </p>
        </div>
        {error && <p role="alert" className="rounded-field bg-red-600/10 p-3 text-sm text-red-700">{error}</p>}
        <label className="block space-y-2">
          <span className="field-label">Email</span>
          <input
            type="email"
            autoComplete="username"
            required
            className="field"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </label>
        <label className="block space-y-2">
          <span className="field-label">{isFrench ? 'Mot de passe' : 'Password'}</span>
          <input
            type="password"
            autoComplete="current-password"
            required
            className="field"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </label>
        <button type="submit" className="btn btn-primary w-full" disabled={loading}>
          {loading ? (isFrench ? 'Connexion…' : 'Signing in…') : (isFrench ? 'Se connecter' : 'Sign in')}
        </button>
      </form>
    </main>
  );
}
