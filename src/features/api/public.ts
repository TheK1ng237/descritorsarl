import type { ApiEnvelope, NewsItem, Reference, Service } from './types';

const apiBase =
  process.env.BACKEND_API_URL?.replace(/\/+$/, '') || 'http://localhost:3001/api/v1';

export type PublicResourceResult<T> = {
  records: T[];
  error?: string;
};

async function getPublished<T>(
  resource: string,
  locale?: string,
): Promise<PublicResourceResult<T>> {
  const query = locale ? `?locale=${encodeURIComponent(locale)}` : '';
  try {
    const response = await fetch(`${apiBase}/${resource}/published${query}`, {
      cache: 'no-store',
      credentials: 'include',
    });
    if (!response.ok) return { records: [], error: `Request failed (${response.status}).` };
    const result = (await response.json()) as ApiEnvelope<T[] | { data?: T[] }>;
    if (result.success === false) {
      return { records: [], error: result.error || result.message || 'The request failed.' };
    }
    const records = result.data;
    if (Array.isArray(records)) return { records };
    if (records && Array.isArray(records.data)) return { records: records.data };
    return { records: [] };
  } catch {
    return { records: [], error: 'Unable to connect to the API.' };
  }
}

export const getPublicServices = () => getPublished<Service>('services');
export const getPublicReferences = () => getPublished<Reference>('references');
export const getPublicNews = (locale: string) => getPublished<NewsItem>('news', locale);
