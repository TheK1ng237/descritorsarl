import type { ApiEnvelope } from '@/features/api/types';

export async function submitContactMessage(input: {
  name: string;
  email: string;
  company?: string;
  subject: string;
  message: string;
  locale: string;
}): Promise<{ id: string }> {
  const response = await fetch('/api/backend/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    cache: 'no-store',
    body: JSON.stringify(input),
  });
  const payload = (await response.json().catch(() => null)) as
    | ApiEnvelope<{ id: string }>
    | { error?: string; message?: string }
    | null;
  if (!response.ok || (payload && 'success' in payload && !payload.success)) {
    throw new Error(payload?.error || payload?.message || 'Unable to send your message.');
  }
  return payload && 'data' in payload
    ? payload.data
    : (payload as { id: string });
}
