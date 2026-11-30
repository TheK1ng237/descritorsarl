import type { ApiEnvelope } from './types';

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export type ApiRequestPage<T> = {
  data: T;
  meta?: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
};

export async function apiRequestPage<T>(
  path: string,
  options: RequestInit = {},
): Promise<ApiRequestPage<T>> {
  const headers = new Headers(options.headers);
  if (typeof options.body === 'string' && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  let response: Response;
  try {
    response = await fetch(`/api/backend/${path.replace(/^\/+/, '')}`, {
      ...options,
      headers,
      credentials: 'include',
      cache: 'no-store',
    });
  } catch {
    throw new ApiError('Unable to connect to the API.', 0);
  }

  const payload = (await response.json().catch(() => null)) as
    | (ApiEnvelope<T> & ApiRequestPage<T> & { success?: boolean })
    | { error?: string; message?: string }
    | null;
  if (!response.ok || (payload && 'success' in payload && payload.success === false)) {
    throw new ApiError(
      payload?.error || payload?.message || `Request failed (${response.status}).`,
      response.status,
    );
  }
  if (!payload || !('data' in payload)) {
    throw new ApiError('The API returned an invalid response.', response.status);
  }
  return { data: payload.data, meta: payload.meta };
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const headers = new Headers(options.headers);
  if (typeof options.body === 'string' && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  let response: Response;
  try {
    response = await fetch(`/api/backend/${path.replace(/^\/+/, '')}`, {
      ...options,
      headers,
      credentials: 'include',
      cache: 'no-store',
    });
  } catch {
    throw new ApiError('Unable to connect to the API.', 0);
  }

  const payload = (await response.json().catch(() => null)) as
    | ApiEnvelope<T>
    | { error?: string; message?: string }
    | null;
  if (!response.ok) {
    throw new ApiError(
      payload?.error || payload?.message || `Request failed (${response.status}).`,
      response.status,
    );
  }

  if (payload && 'success' in payload && payload.success === false) {
    throw new ApiError(payload.error || payload.message || 'The request failed.', response.status);
  }

  return payload && 'data' in payload ? (payload.data as T) : (payload as T);
}

export function getApiMessage(error: unknown, fallback: string): string {
  return error instanceof Error ? error.message : fallback;
}

export function extractList<T>(value: T[] | { data?: T[] } | null | undefined): T[] {
  if (Array.isArray(value)) return value;
  if (value && Array.isArray(value.data)) return value.data;
  return [];
}
